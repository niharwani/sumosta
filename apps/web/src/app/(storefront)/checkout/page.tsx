'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Script from 'next/script';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ChevronDown, Tag, LogIn, ShoppingBag, Info, Truck, Lock, CreditCard, Wallet, AlertTriangle, CheckCircle } from 'lucide-react';
import { useCartStore } from '@/stores/cart-store';
import { useAuthStore } from '@/stores/auth-store';
import { formatPrice, isValidIndianPincode } from '@/lib/utils';
import { useProductImages, resolveProductStock } from '@/hooks/useProductImages';
import CouponInput from '@/components/cart/CouponInput';
import { couponsApi, addressesApi, type CheckoutAutofillAddress } from '@/lib/api';
import { tracker } from '@/lib/tracker';
import HoneycombLoader from '@/components/shared/HoneycombLoader';
import { INDIAN_STATES } from '@/lib/constants';
import { MAX_COUPONS_DEFAULT, MAX_COUPONS_WITH_FIRST_ORDER, PREPAID_COUPON_CODE } from '@/stores/cart-store';
import { COD_HANDLING_FEE, type Coupon } from 'shared';
import { CheckoutPhoneGate } from '@/components/checkout/CheckoutPhoneGate';

// Phone-OTP gate is temporarily disabled while Firebase project is being
// upgraded to Blaze (pay-as-you-go) billing — Spark plan rejects every
// sendVerificationCode call with auth/billing-not-enabled.
// Flip this back to `true` to restore the OTP gate at the top of checkout.
const PHONE_OTP_ENABLED = false;

// Razorpay Checkout is loaded via a <Script> tag; declare its global for TS.
declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => {
      open: () => void;
      on: (event: string, cb: (resp: unknown) => void) => void;
    };
    onTurnstileVerify?: (token: string) => void;
    turnstile?: {
      render: (el: HTMLElement | string, opts: Record<string, unknown>) => string;
      reset: (widgetId?: string) => void;
    };
  }
}

// Coerce an API error field (which may be a string, a ZodError object, or missing)
// into a user-facing string.
function errText(err: unknown, fallback: string): string {
  if (typeof err === 'string' && err.trim()) return err;
  if (err && typeof err === 'object') {
    const e = err as { message?: unknown; issues?: Array<{ message?: string; path?: unknown[] }> };
    if (typeof e.message === 'string') return e.message;
    if (Array.isArray(e.issues) && e.issues[0]?.message) {
      const first = e.issues[0];
      const field = Array.isArray(first.path) ? first.path.join('.') : '';
      return field ? `${field}: ${first.message}` : first.message!;
    }
  }
  return fallback;
}

const AVAILABLE_COUPONS: { code: string; label: string }[] = [
  { code: 'PREPAID5',  label: '5% off on prepaid orders' },
  { code: 'WELCOME10', label: '10% off for new customers' },
  { code: 'COMBO10',   label: '10% off on combo purchases' },
];

const inputClass =
  'w-full border border-sand rounded-lg px-3.5 py-3 font-satoshi text-sm text-charcoal bg-cream focus:outline-none focus:border-honey-400 focus:ring-2 focus:ring-honey-400/30 transition-all';
const labelClass =
  'font-satoshi text-[12px] font-semibold text-bark mb-1.5 block uppercase tracking-[0.05em]';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, shipping, total, couponDiscounts, coupons, addCoupon, removeCoupon, clearCart } = useCartStore();
  const { user, isInitialized } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  const [form, setForm] = useState({
    name: '', email: '', phone: '',
    address1: '', address2: '', city: '', state: '', pincode: '',
  });
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState('');
  const [accountExists, setAccountExists] = useState<null | { field: 'email' | 'phone'; msg: string }>(null);
  const [chipLoading, setChipLoading] = useState<string | null>(null);
  const [chipError, setChipError] = useState<{ code: string; msg: string } | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'online' | 'cod'>('online');
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  // "Save this address to my account" — only offered to signed-in shoppers.
  // Guests won't have an account to save it to (accounts auto-created for
  // guests via the checkout flow can still opt in from the order-confirmation
  // side because they're logged in by the time the address save fires).
  const [saveAddressForLater, setSaveAddressForLater] = useState(false);
  // Explicit T&C consent — required before pay per TC-036.
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  // Gate state — the checkout page starts with just a mobile input.
  // 'gate'    → showing CheckoutPhoneGate (OTP)
  // 'form'    → gate resolved (verified OR skipped OR user already signed in)
  // Verified customers see their address auto-filled; skippers see empty
  // fields; signed-in users skip the gate entirely.
  const [gateStage, setGateStage] = useState<'gate' | 'form'>(PHONE_OTP_ENABLED ? 'gate' : 'form');
  const [phoneVerified, setPhoneVerified] = useState(false);

  // Shiprocket serviceability for the entered pincode. `null` = not-yet-checked;
  // once populated we know whether COD is offered to this pincode and can
  // grey out the option (or force-switch to Prepaid).
  const [serviceability, setServiceability] = useState<{
    checked:     boolean;
    checking:    boolean;
    pincode:     string | null;
    serviceable: boolean;
    cod:         boolean;
    prepaid:     boolean;
    etd_days:    number | null;
  }>({ checked: false, checking: false, pincode: null, serviceable: true, cod: true, prepaid: true, etd_days: null });

  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const turnstileMounted = useRef(false);

  // Chip-tap coupon prefetch cache. On mount / when the cart changes we
  // silently validate the three offer chips in the background, so the tap
  // itself is instant instead of eating a Worker cold-start + round-trip.
  // Keyed on `code + subtotal + item signature` so a cart edit invalidates.
  const couponCacheRef = useRef<
    Map<string, { valid: true; coupon: Coupon } | { valid: false; error: string }>
  >(new Map());

  useEffect(() => {
    setMounted(true);
    if (user) {
      // Google OAuth signups + guest auto-created accounts get a synthetic
      // "google:..." / "guest:..." placeholder in users.phone (the column is
      // NOT NULL + UNIQUE). Don't leak that placeholder into the checkout form.
      // Same story for phone-only accounts which store a `phone-XXX@sumosta.local`
      // placeholder email — hide it from the field.
      const rawPhone = (user as any).phone as string | undefined;
      const realPhone = rawPhone && !/^(google|guest):/i.test(rawPhone) ? rawPhone : '';
      const rawEmail = user.email ?? '';
      const realEmail = rawEmail.endsWith('@sumosta.local') ? '' : rawEmail;
      const rawName = user.name ?? '';
      const realName = /^User \d{4}$/.test(rawName) ? '' : rawName;
      setForm((f) => ({
        ...f,
        name:  realName,
        email: realEmail,
        phone: realPhone,
      }));
      // Signed-in users skip the OTP gate entirely.
      setGateStage('form');
    }
  }, [user]);

  const handleGateVerified = (result: {
    user: { id: string; name: string; email: string; phone: string; role: string };
    defaultAddress?: CheckoutAutofillAddress | null;
  }) => {
    setPhoneVerified(true);
    const emailFromUser = result.user.email.endsWith('@sumosta.local') ? '' : result.user.email;
    const nameFromUser  = /^User \d{4}$/.test(result.user.name) ? '' : result.user.name;
    const a = result.defaultAddress;
    setForm({
      name:     a?.name ?? nameFromUser,
      email:    emailFromUser,
      phone:    a?.phone ?? result.user.phone,
      address1: a?.address_line1 ?? '',
      address2: a?.address_line2 ?? '',
      city:     a?.city ?? '',
      state:    a?.state ?? '',
      pincode:  a?.pincode ?? '',
    });
    setGateStage('form');
  };

  const handleGateSkip = () => {
    setGateStage('form');
  };

  // Pincode → city/state autofill (debounced 400ms) using postalpincode.in.
  // Track which pincode last populated city/state so we can drop the autofill
  // when the user changes to a structurally invalid pincode (e.g. 000000).
  const lastAutofilledPincode = useRef<string | null>(null);
  useEffect(() => {
    // Clear any autofill left over from a previously-valid pincode when the
    // input becomes structurally invalid (e.g. shopper backspaces 400001 into
    // 000000). Prevents stale "Mumbai / Maharashtra" from lingering.
    if (!isValidIndianPincode(form.pincode)) {
      if (lastAutofilledPincode.current) {
        setForm((f) => ({ ...f, city: '', state: '' }));
        lastAutofilledPincode.current = null;
      }
      return;
    }
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`https://api.postalpincode.in/pincode/${form.pincode}`, {
          signal: controller.signal,
        });
        const json = await res.json();
        const status = json?.[0]?.Status;
        const office = json?.[0]?.PostOffice?.[0];
        // Only trust a Success response — Error/404 means the pincode is bogus.
        if (status === 'Success' && office?.District && office?.State) {
          setForm((f) => ({ ...f, city: office.District, state: office.State }));
          lastAutofilledPincode.current = form.pincode;
        } else {
          // Valid-shaped but unknown pincode — clear any prior autofill.
          if (lastAutofilledPincode.current) {
            setForm((f) => ({ ...f, city: '', state: '' }));
            lastAutofilledPincode.current = null;
          }
        }
      } catch {
        /* silent — user can fill manually */
      }
    }, 400);
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [form.pincode]);

  // Auto-remove PREPAID5 when switching to COD — it's prepaid-only.
  useEffect(() => {
    if (paymentMethod === 'cod' && coupons.some((c) => c.code === PREPAID_COUPON_CODE)) {
      removeCoupon(PREPAID_COUPON_CODE);
    }
  }, [paymentMethod, coupons, removeCoupon]);

  // Serviceability check — hit our /api/shipping/serviceability whenever the
  // 6-digit pincode changes. Debounced 600ms to avoid spamming the API when
  // the user is still typing.
  useEffect(() => {
    // Reject structurally-invalid pincodes (e.g. 000000, 999999) up front so
    // we don't burn a Shiprocket lookup and don't get a false "serviceable"
    // from the backend's fail-open path.
    if (!isValidIndianPincode(form.pincode)) {
      setServiceability((s) => ({ ...s, checked: false, checking: false, pincode: null }));
      return;
    }
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setServiceability((s) => ({ ...s, checking: true }));
      try {
        const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8787';
        // Rough weight estimate for the request — Shiprocket doesn't need
        // exact figures for serviceability, just enough to bracket the tier.
        const approxWeight = Math.max(0.3, items.reduce((sum, i) => sum + i.quantity * 0.55, 0));
        const res = await fetch(
          `${API_URL}/api/shipping/serviceability?pincode=${form.pincode}&weight=${approxWeight.toFixed(2)}`,
          { signal: controller.signal },
        );
        const json = await res.json();
        if (json?.success && json.data) {
          setServiceability({
            checked:     true,
            checking:    false,
            pincode:     form.pincode,
            serviceable: !!json.data.serviceable,
            cod:         !!json.data.cod_available,
            prepaid:     !!json.data.prepaid_available,
            etd_days:    json.data.etd_days ?? null,
          });
        } else {
          // fail-open: allow both payment modes
          setServiceability({
            checked: true, checking: false, pincode: form.pincode,
            serviceable: true, cod: true, prepaid: true, etd_days: null,
          });
        }
      } catch {
        setServiceability({
          checked: true, checking: false, pincode: form.pincode,
          serviceable: true, cod: true, prepaid: true, etd_days: null,
        });
      }
    }, 600);
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
    // items ref intentionally excluded — cart-driven weight is a stable
    // enough proxy per session; a rare stale weight is fine here.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form.pincode]);

  // If we discover the pincode doesn't support COD and the user has COD
  // selected, force-switch to online. This ensures they can't click "Place
  // Order" only to fail later.
  useEffect(() => {
    if (serviceability.checked && !serviceability.cod && paymentMethod === 'cod') {
      setPaymentMethod('online');
    }
  }, [serviceability.checked, serviceability.cod, paymentMethod]);

  // Prefetch validation for the three visible coupon chips whenever the
  // cart signature changes. Fires in the background and populates
  // `couponCacheRef` — a tap on any chip then reads from cache and
  // applies instantly (see `applyCode` below).
  useEffect(() => {
    if (items.length === 0) return;
    const cartItems = items.map((i) => ({ productId: i.productId, name: i.product.name, quantity: i.quantity }));
    const sig = `${subtotal}:${items
      .map((i) => `${i.productId}x${i.quantity}`)
      .sort()
      .join(',')}`;
    let cancelled = false;
    AVAILABLE_COUPONS.forEach(({ code }) => {
      const key = `${code}:${sig}`;
      if (couponCacheRef.current.has(key)) return;
      couponsApi
        .validate(code, subtotal, cartItems)
        .then((res) => {
          if (cancelled) return;
          if (res.valid && res.coupon) {
            couponCacheRef.current.set(key, { valid: true, coupon: res.coupon as Coupon });
          } else {
            couponCacheRef.current.set(key, {
              valid: false,
              error: res.error ?? 'Cannot apply this coupon.',
            });
          }
        })
        .catch(() => {
          // silent — user tap will re-validate via the normal path
        });
    });
    return () => {
      cancelled = true;
    };
  }, [subtotal, items]);

  // Fire begin_checkout once when the page mounts with items
  const beginCheckoutFired = useRef(false);
  useEffect(() => {
    if (!mounted || beginCheckoutFired.current || items.length === 0) return;
    beginCheckoutFired.current = true;
    tracker?.track('begin_checkout', {
      cartTotal:  total,
      itemCount:  items.reduce((n, i) => n + i.quantity, 0),
      couponCodes: coupons.map((c) => c.code),
    });
  }, [mounted, items, total, coupons]);

  // Cloudflare Turnstile setup: register callback + render when script + container ready
  useEffect(() => {
    if (!turnstileSiteKey) {
      // no-op if the sitekey isn't set — pay button remains usable
      if (typeof window !== 'undefined') {
        // eslint-disable-next-line no-console
        console.warn('[checkout] NEXT_PUBLIC_TURNSTILE_SITE_KEY not set — Turnstile disabled.');
      }
      return;
    }
    if (typeof window === 'undefined') return;

    const tryRender = () => {
      if (turnstileMounted.current) return;
      const el = document.getElementById('cf-turnstile');
      if (el && window.turnstile) {
        try {
          window.turnstile.render(el, {
            sitekey: turnstileSiteKey,
            callback: (token: string) => setTurnstileToken(token),
            'expired-callback': () => setTurnstileToken(null),
            'error-callback': () => setTurnstileToken(null),
            theme: 'light',
          });
          turnstileMounted.current = true;
        } catch {
          /* ignore double-render */
        }
      } else {
        setTimeout(tryRender, 300);
      }
    };
    tryRender();
  }, [turnstileSiteKey]);

  // Live D1 stock overlay — must be called BEFORE any early return so React's
  // hook count stays stable across renders (moving this after the `mounted`
  // gate flipped the hook order between first/second render and triggered
  // React #310). Result is consumed further down in `stockIssues`.
  const dbImages = useProductImages();

  if (!mounted) return <div className="min-h-screen bg-cream" />;

  if (items.length === 0) {
    return (
      <div className="min-h-[calc(100vh-var(--header-height))] flex flex-col items-center justify-center gap-6 text-center px-6 bg-cream py-20">
        <ShoppingBag size={64} strokeWidth={1} className="text-earth-light" aria-hidden />
        <h1 className="font-clash font-bold text-charcoal text-3xl">Your cart is empty</h1>
        <Link
          href="/shop"
          className="inline-flex items-center justify-center bg-honey-500 hover:bg-honey-600 text-cream font-satoshi font-semibold text-sm px-8 py-3 rounded-full transition-colors min-h-[44px]"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  // Guest checkout is allowed. Signed-in users get their profile pre-filled;
  // guests fill in email/phone/address and can optionally sign in for faster future checkouts.

  // Waiting on auth init
  if (!isInitialized) {
    return (
      <div className="min-h-[calc(100vh-var(--header-height))] flex items-center justify-center bg-cream">
        <HoneycombLoader size="lg" />
      </div>
    );
  }

  const set = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  // Shared post-validation step: enforce stacking rules and add. Split out
  // so both the instant-cache path and the network-fallback path use the
  // exact same downstream logic.
  const applyValidatedCoupon = (coupon: Coupon): { ok: true } | { ok: false; msg: string } => {
    const hasFirstOrder = coupons.some((c) => c.isFirstOrderOnly) || coupon.isFirstOrderOnly;
    const max = hasFirstOrder ? MAX_COUPONS_WITH_FIRST_ORDER : MAX_COUPONS_DEFAULT;
    if (coupon.code !== PREPAID_COUPON_CODE && coupons.length >= max) {
      return { ok: false, msg: `Max ${max} coupons allowed.` };
    }
    addCoupon(coupon);
    return { ok: true };
  };

  const applyCode = async (code: string) => {
    if (coupons.some((c) => c.code === code)) return;
    if (code === PREPAID_COUPON_CODE && paymentMethod === 'cod') {
      setChipError({ code, msg: 'PREPAID5 is only valid for prepaid orders. Switch to Pay Online to use it.' });
      return;
    }
    setChipError(null);

    // Fast path — the prefetch effect above has almost certainly warmed the
    // cache for this cart signature. If so, apply instantly with no spinner.
    const sig = `${subtotal}:${items
      .map((i) => `${i.productId}x${i.quantity}`)
      .sort()
      .join(',')}`;
    const cached = couponCacheRef.current.get(`${code}:${sig}`);
    if (cached) {
      if (!cached.valid) {
        setChipError({ code, msg: cached.error });
        return;
      }
      const result = applyValidatedCoupon(cached.coupon);
      if (!result.ok) setChipError({ code, msg: result.msg });
      return;
    }

    // Cache miss — network validate (spinner shown).
    setChipLoading(code);
    try {
      const cartItems = items.map((i) => ({ productId: i.productId, name: i.product.name, quantity: i.quantity }));
      const res = await couponsApi.validate(code, subtotal, cartItems);
      if (!res.valid || !res.coupon) {
        setChipError({ code, msg: res.error ?? 'Cannot apply this coupon.' });
        return;
      }
      const coupon = res.coupon as Coupon;
      // Warm the cache for any subsequent taps on the same cart.
      couponCacheRef.current.set(`${code}:${sig}`, { valid: true, coupon });
      const result = applyValidatedCoupon(coupon);
      if (!result.ok) setChipError({ code, msg: result.msg });
    } catch {
      setChipError({ code, msg: 'Failed to apply. Try manually.' });
    } finally {
      setChipLoading(null);
    }
  };

  // Email delivers the receipt + invoice PDF. It's OPTIONAL when we can
  // reach the buyer by phone — either they just OTP-verified through the
  // gate, or they're signed in with a real phone on their account. Those
  // buyers can pull invoices from /track (phone + order number) or from
  // /account/orders. Everyone else must give us an email or the invoice
  // has nowhere to go.
  const emailFromAccount =
    user?.email && !user.email.endsWith('@sumosta.local') ? user.email : '';
  const rawUserPhone = (user as any)?.phone as string | undefined;
  const userHasRealPhone = !!rawUserPhone && !/^(google|guest):/i.test(rawUserPhone);
  const canBeReachedByPhone = phoneVerified || userHasRealPhone;
  const emailRequired = !canBeReachedByPhone && !emailFromAccount;
  const emailOk = !emailRequired || !!(form.email.trim() || emailFromAccount);
  const isFormValid =
    !!form.name && form.phone.length >= 10 &&
    !!form.address1 && !!form.city && !!form.state && isValidIndianPincode(form.pincode) &&
    emailOk;

  // If Turnstile is configured, require a verified token before enabling pay
  const turnstileOk = !turnstileSiteKey || !!turnstileToken;

  const shippingPayload = () => ({
    name:    form.name,
    phone:   form.phone,
    line1:   form.address1,
    line2:   form.address2 || null,
    city:    form.city,
    state:   form.state,
    pincode: form.pincode,
  });

  // Persist the shipping address to the signed-in user's Account → Addresses
  // list. Fire-and-forget: this runs after the order is successfully created,
  // so a save failure here should never block the buyer from reaching the
  // confirmation page. Skipped when the checkbox is off or when there's no
  // auth token (guests without an auto-created session).
  const persistAddressIfRequested = async () => {
    if (!saveAddressForLater) return;
    const token = useAuthStore.getState().accessToken;
    if (!token) return;
    try {
      await addressesApi.create({
        name:         form.name,
        phone:        form.phone,
        addressLine1: form.address1,
        addressLine2: form.address2 || undefined,
        city:         form.city,
        state:        form.state,
        pincode:      form.pincode,
      });
    } catch {
      /* non-blocking */
    }
  };

  const handleCodPay = async () => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8787';
    const token = typeof window !== 'undefined' ? useAuthStore.getState().accessToken : null;
    const trimmedEmail = form.email.trim();
    const res = await fetch(`${API_URL}/api/checkout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({
        shippingAddress: shippingPayload(),
        couponCodes:     coupons.map((c) => c.code),
        ...(trimmedEmail ? { email: trimmedEmail } : {}),
        paymentMethod:   'cod',
        turnstileToken,
        items: items.map((i) => ({
          productId:   i.productId,
          variantId:   i.variantId ?? null,
          quantity:    i.quantity,
          unitPrice:   i.unitPrice,
          productName: i.product.name,
          // Client-side image URL — server uses only when D1 has no
          // primary image for the product (e.g. static-catalog items).
          productImage:
            i.product.images?.find((img) => img.isPrimary)?.url
            ?? i.product.images?.[0]?.url
            ?? null,
        })),
      }),
    });
    const data = await res.json();
    if (data.success && data.data?.orderId) {
      // If the backend auto-created a passwordless account for this guest,
      // sign them in on the client before navigating so "View Order" works.
      if (data.data.user && data.data.accessToken && data.data.refreshToken) {
        useAuthStore.getState().login(
          data.data.user,
          data.data.accessToken,
          data.data.refreshToken,
        );
      }
      // Persist address AFTER the token is set (whether from an existing
      // login or from the freshly-created guest account) so the POST is
      // authenticated. Awaited so the request leaves the browser before the
      // full-page navigation below.
      await persistAddressIfRequested();
      clearCart();
      const oid = data.data.orderId;
      const emailQs = trimmedEmail ? `&email=${encodeURIComponent(trimmedEmail)}` : '';
      window.location.href = `/order-confirmation/${oid}/?orderId=${encodeURIComponent(oid)}${emailQs}`;
    } else if (data?.code === 'ACCOUNT_EXISTS') {
      setAccountExists({ field: data.field, msg: errText(data.error, 'This account already exists. Please sign in.') });
    } else if (data?.code === 'COUPON_INELIGIBLE' && typeof data.couponCode === 'string') {
      removeCoupon(data.couponCode);
      setPayError(errText(data.error, `${data.couponCode} could not be applied. Please review your total and try again.`));
    } else {
      setPayError(errText(data.error, 'Could not place COD order. Please try again.'));
    }
  };

  const handleRazorpayPay = async () => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8787';
    const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    if (!keyId) {
      setPayError('Payment is not configured. Please contact support.');
      return;
    }
    if (typeof window === 'undefined' || !window.Razorpay) {
      setPayError('Payment library is still loading. Please try again in a moment.');
      return;
    }
    const token = useAuthStore.getState().accessToken;
    const trimmedEmail = form.email.trim();

    const createRes = await fetch(`${API_URL}/api/razorpay/create-order`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({
        shippingAddress: shippingPayload(),
        couponCodes:     coupons.map((c) => c.code),
        ...(trimmedEmail ? { email: trimmedEmail } : {}),
        turnstileToken,
        items: items.map((i) => ({
          productId:   i.productId,
          variantId:   i.variantId ?? null,
          quantity:    i.quantity,
          unitPrice:   i.unitPrice,
          productName: i.product.name,
          productImage:
            i.product.images?.find((img) => img.isPrimary)?.url
            ?? i.product.images?.[0]?.url
            ?? null,
        })),
      }),
    });
    const created = await createRes.json();
    if (!createRes.ok || !created.success) {
      if (created?.code === 'ACCOUNT_EXISTS') {
        setAccountExists({ field: created.field, msg: errText(created.error, 'This account already exists. Please sign in.') });
      } else if (created?.code === 'COUPON_INELIGIBLE' && typeof created.couponCode === 'string') {
        removeCoupon(created.couponCode);
        setPayError(errText(created.error, `${created.couponCode} could not be applied. Please review your total and try again.`));
      } else {
        setPayError(errText(created.error, 'Could not start payment. Please try again.'));
      }
      return;
    }
    const { orderId, razorpayOrderId, amount, currency, keyId: backendKeyId } = created.data as {
      orderId: string; razorpayOrderId: string; amount: number; currency: string; keyId?: string;
    };
    const effectiveKeyId = backendKeyId || keyId;

    await new Promise<void>((resolve) => {
      const rzp = new window.Razorpay({
        key:       effectiveKeyId,
        amount,
        currency,
        name:      'SUMOSTA',
        description: 'Order payment',
        order_id:  razorpayOrderId,
        prefill: {
          name:    form.name,
          ...(trimmedEmail ? { email: trimmedEmail } : {}),
          contact: form.phone,
        },
        // On mobile, Razorpay's default "smart" screen used to pre-select a
        // UPI intent (GPay) based on the prefilled contact and auto-fill a
        // guessed VPA (`<phone>@upi`) — which usually fails with "invalid
        // UPI ID" per TC-068. Explicit `method` + `config` below force the
        // full method selector on the first screen so all options (UPI /
        // Card / Netbanking / Wallet) are visible at once and no VPA is
        // pre-guessed.
        method: {
          upi:        1,
          card:       1,
          netbanking: 1,
          wallet:     1,
          paylater:   0,
          emi:        0,
        },
        config: {
          display: {
            preferences: {
              show_default_blocks: true,
            },
          },
        },
        // Stop Razorpay from remembering the shopper across sessions — this
        // is what drives the auto-VPA guess. Buyers can still save cards
        // via Razorpay's own explicit consent UI.
        remember_customer: false,
        // Let the buyer retry within the same modal instead of getting
        // bounced out on the first UPI failure.
        retry: { enabled: true, max_count: 3 },
        notes: { orderId },
        theme: { color: '#F5A623' },
        modal: {
          ondismiss: () => {
            setPayError('Payment cancelled. Your order is still saved — you can retry.');
            setPaying(false);
            resolve();
          },
        },
        handler: async (response: {
          razorpay_payment_id: string;
          razorpay_order_id:   string;
          razorpay_signature:  string;
        }) => {
          try {
            const verifyRes = await fetch(`${API_URL}/api/razorpay/verify`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                ...(token ? { Authorization: `Bearer ${token}` } : {}),
              },
              body: JSON.stringify({
                orderId,
                razorpay_order_id:   response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature:  response.razorpay_signature,
              }),
            });
            const verified = await verifyRes.json();
            const emailQs = trimmedEmail ? `&email=${encodeURIComponent(trimmedEmail)}` : '';
            if (verifyRes.ok && verified.success) {
              if (verified.data.user && verified.data.accessToken && verified.data.refreshToken) {
                useAuthStore.getState().login(
                  verified.data.user,
                  verified.data.accessToken,
                  verified.data.refreshToken,
                );
              }
              await persistAddressIfRequested();
              clearCart();
              const finalOid = verified.data.orderId ?? orderId;
              window.location.href = `/order-confirmation/${finalOid}/?orderId=${encodeURIComponent(finalOid)}${emailQs}`;
            } else {
              // Money left the wallet but our /verify failed. The webhook will
              // still finalize the order — send the buyer to the confirmation
              // page in "pending" mode where it polls until webhook flips it.
              clearCart();
              const pendingParams = new URLSearchParams({
                orderId,
                pending: '1',
                rzpPaymentId: response.razorpay_payment_id,
              });
              if (trimmedEmail) pendingParams.set('email', trimmedEmail);
              window.location.href = `/order-confirmation/${orderId}/?${pendingParams.toString()}`;
            }
          } catch {
            // Same recovery as above — verify never returned but the payment id
            // is real, webhook will do the rest.
            clearCart();
            const pendingParams = new URLSearchParams({
              orderId,
              pending: '1',
              rzpPaymentId: response.razorpay_payment_id,
            });
            if (trimmedEmail) pendingParams.set('email', trimmedEmail);
            window.location.href = `/order-confirmation/${orderId}/?${pendingParams.toString()}`;
          } finally {
            resolve();
          }
        },
      });

      rzp.on('payment.failed', (resp: unknown) => {
        const r = resp as { error?: { description?: string; code?: string } };
        // Bounce to the dedicated failure page per TC-039. The pending order
        // stays in D1 (no verify call fires) so the buyer can retry from a
        // fresh checkout with the same cart still intact.
        const reason = r.error?.description ?? 'Payment failed. Please try again.';
        const params = new URLSearchParams({ reason });
        if (r.error?.code) params.set('code', r.error.code);
        params.set('orderId', orderId);
        setPaying(false);
        resolve();
        window.location.href = `/payment-failed/?${params.toString()}`;
      });

      rzp.open();
    });
  };

  const handlePay = async () => {
    if (!isFormValid || !turnstileOk) return;
    setPaying(true);
    setPayError('');
    setAccountExists(null);
    try {
      if (paymentMethod === 'cod') {
        await handleCodPay();
      } else {
        await handleRazorpayPay();
      }
    } catch {
      setPayError('Could not reach payment server. Please try again.');
    } finally {
      setPaying(false);
    }
  };

  const COD_FEE = COD_HANDLING_FEE;
  // Threshold applies to the pre-coupon subtotal (order value), matching
  // backend calcShipping. Coupons don't push customers out of the free tier.
  const toFreeShipping = Math.max(0, 499 - subtotal);
  const codHandlingFee = paymentMethod === 'cod' ? COD_FEE : 0;
  const grandTotal = total + codHandlingFee;

  // Stock feedback now lives on the Add-to-Cart button (PDP + shop card).
  // Checkout no longer preflight-blocks — a stale cart edge (admin dropped
  // stock after item was added) still surfaces via the backend
  // `INSUFFICIENT_STOCK` rejection routed through `setPayError`.

  // Block pay if we've confirmed the pincode is not serviceable. If we
  // haven't checked yet, or Shiprocket failed open, we still allow the pay
  // click (fallback: order gets created, admin retries shipment manually).
  const pincodeServiceable =
    !serviceability.checked ||
    serviceability.pincode !== form.pincode ||
    serviceability.serviceable;
  // The gate must be resolved before pay can be enabled — prevents someone
  // from bypassing OTP by directly clicking pay via devtools.
  const canPay = gateStage === 'form' && isFormValid && turnstileOk && pincodeServiceable && agreedToTerms;

  return (
    <div className="bg-cream min-h-screen">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />
      {turnstileSiteKey && (
        <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" />
      )}
      <div className="max-w-[1100px] mx-auto px-6 md:px-8 pt-8 pb-24">
        {/* Back */}
        <Link
          href="/cart"
          className="inline-flex items-center gap-1.5 font-satoshi text-sm text-earth hover:text-honey-500 transition-colors mb-6"
        >
          <ArrowLeft size={14} aria-hidden /> Back to Cart
        </Link>

        <h1 className="font-clash font-bold text-charcoal text-3xl md:text-4xl mb-7">
          Checkout
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_360px] gap-6">
          {/* Left: Gate OR Form */}
          <div className="flex flex-col gap-5">
            {gateStage === 'gate' ? (
              <CheckoutPhoneGate onVerified={handleGateVerified} onSkip={handleGateSkip} />
            ) : (
            <>
            {/* Contact */}
            <section className="bg-cream-warm rounded-2xl border border-sand p-6">
              <h2 className="font-clash font-bold text-charcoal text-base mb-4 pb-3 border-b border-sand flex items-center justify-between gap-2">
                <span>Contact Information</span>
                {phoneVerified && (
                  <span className="font-satoshi text-[11px] font-semibold text-sage bg-sage-light border border-sage/30 rounded-full px-2 py-0.5 inline-flex items-center gap-1">
                    <CheckCircle size={11} aria-hidden /> Phone verified
                  </span>
                )}
              </h2>
              <div className="grid gap-3.5">
                <div>
                  <label htmlFor="co-name" className={labelClass}>Full Name *</label>
                  <input id="co-name" className={inputClass} placeholder="Rahul Sharma" value={form.name} onChange={set('name')} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="co-email" className={labelClass}>
                      Email {emailRequired ? '*' : <span className="text-earth-light font-normal normal-case tracking-normal">(optional)</span>}
                      {emailFromAccount && (
                        <span className="text-earth-light font-normal normal-case tracking-normal ml-1">
                          (using {emailFromAccount})
                        </span>
                      )}
                    </label>
                    <input
                      id="co-email"
                      type="email"
                      required={emailRequired}
                      className={inputClass}
                      placeholder={
                        emailFromAccount
                          ? emailFromAccount
                          : emailRequired
                            ? 'you@example.com — for your receipt and invoice'
                            : 'you@example.com — optional, for a copy of your invoice'
                      }
                      value={form.email}
                      onChange={set('email')}
                    />
                    {emailRequired && !emailOk && (
                      <p className="mt-1 font-satoshi text-xs text-terracotta">Required — this is where we send your receipt and invoice.</p>
                    )}
                    {!emailRequired && !form.email.trim() && !emailFromAccount && (
                      <p className="mt-1 font-satoshi text-[11px] text-earth-light">
                        We&apos;ll text tracking updates to your phone. Add an email if you&apos;d like a copy of the invoice too.
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="co-phone" className={labelClass}>Phone *</label>
                    <input id="co-phone" type="tel" className={inputClass} placeholder="9876543210" maxLength={10} value={form.phone} onChange={set('phone')} />
                  </div>
                </div>
              </div>
            </section>

            {/* Shipping */}
            <section className="bg-cream-warm rounded-2xl border border-sand p-6">
              <h2 className="font-clash font-bold text-charcoal text-base mb-4 pb-3 border-b border-sand">
                Shipping Address
              </h2>
              <div className="grid gap-3.5">
                <div>
                  <label htmlFor="co-addr1" className={labelClass}>Address Line 1 *</label>
                  <input id="co-addr1" className={inputClass} placeholder="Flat / House No., Building, Street" value={form.address1} onChange={set('address1')} />
                </div>
                <div>
                  <label htmlFor="co-addr2" className={labelClass}>Address Line 2</label>
                  <input id="co-addr2" className={inputClass} placeholder="Area, Colony, Landmark (optional)" value={form.address2} onChange={set('address2')} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="co-pincode" className={labelClass}>Pincode *</label>
                    <input
                      id="co-pincode"
                      className={inputClass}
                      placeholder="400001"
                      maxLength={6}
                      value={form.pincode}
                      onChange={set('pincode')}
                      inputMode="numeric"
                      aria-describedby="pincode-hint"
                    />
                    <p
                      id="pincode-hint"
                      className={`font-satoshi text-[11px] mt-1 ${
                        form.pincode.length === 6 && !isValidIndianPincode(form.pincode)
                          ? 'text-terracotta'
                          : 'text-earth'
                      }`}
                    >
                      {form.pincode.length === 6 && !isValidIndianPincode(form.pincode)
                        ? 'Enter a valid 6-digit pincode'
                        : serviceability.checking
                          ? 'Checking deliverability…'
                          : serviceability.checked && serviceability.pincode === form.pincode
                            ? serviceability.serviceable
                              ? serviceability.etd_days
                                ? `Deliverable · Est. ${serviceability.etd_days} day${serviceability.etd_days === 1 ? '' : 's'}${serviceability.cod ? '' : ' · COD unavailable'}`
                                : `Deliverable${serviceability.cod ? '' : ' · COD unavailable'}`
                              : 'Not deliverable to this pincode'
                            : 'City & state auto-fill from pincode'}
                    </p>
                  </div>
                  <div>
                    <label htmlFor="co-city" className={labelClass}>City *</label>
                    <input id="co-city" className={inputClass} placeholder="Mumbai" value={form.city} onChange={set('city')} />
                  </div>
                </div>
                <div>
                  <label htmlFor="co-state" className={labelClass}>State *</label>
                  <div className="relative">
                    <select
                      id="co-state"
                      value={form.state}
                      onChange={set('state')}
                      className={`${inputClass} appearance-none pr-9 cursor-pointer`}
                    >
                      <option value="">Select state…</option>
                      {INDIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-earth pointer-events-none" aria-hidden />
                  </div>
                </div>
                <label className="flex items-center gap-2.5 cursor-pointer select-none mt-1">
                  <input
                    type="checkbox"
                    checked={saveAddressForLater}
                    onChange={(e) => setSaveAddressForLater(e.target.checked)}
                    className="w-4 h-4 rounded border-sand text-honey-500 focus:ring-2 focus:ring-honey-400 accent-honey-500"
                  />
                  <span className="font-satoshi text-sm text-bark">
                    Save this address to my account for later
                  </span>
                </label>
              </div>
            </section>

            {/* Offers & Coupons */}
            <section className="bg-cream-warm rounded-2xl border border-sand p-6">
              <h2 className="font-clash font-bold text-charcoal text-base mb-4 pb-3 border-b border-sand">
                Offers & Coupons
              </h2>

              <div className="flex flex-col gap-2 mb-4">
                {AVAILABLE_COUPONS.map((offer) => {
                  const isApplied = coupons.some((c) => c.code === offer.code);
                  const isLoading = chipLoading === offer.code;
                  const err = chipError?.code === offer.code ? chipError.msg : null;
                  const isPrepaidBlocked = offer.code === PREPAID_COUPON_CODE && paymentMethod === 'cod';
                  const isDisabled = isLoading || isPrepaidBlocked;
                  return (
                    <div key={offer.code}>
                      <button
                        onClick={() => isApplied ? removeCoupon(offer.code) : applyCode(offer.code)}
                        disabled={isDisabled}
                        aria-pressed={isApplied}
                        title={isPrepaidBlocked ? 'Only valid on prepaid orders — switch to Pay Online.' : undefined}
                        className={`w-full flex items-center justify-between text-left rounded-lg px-3.5 py-3 transition-all min-h-[44px] ${
                          isApplied
                            ? 'bg-cream-warm border border-honey-400'
                            : 'bg-cream border border-dashed border-sand hover:border-honey-400'
                        } ${isLoading ? 'opacity-60 cursor-wait' : isPrepaidBlocked ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Tag size={13} className={isApplied ? 'text-honey-600' : 'text-earth-light'} aria-hidden />
                          <div>
                            <p className={`font-satoshi font-bold text-[13px] tracking-[0.04em] m-0 ${
                              isApplied ? 'text-honey-600' : 'text-charcoal'
                            }`}>
                              {offer.code}
                            </p>
                            <p className={`font-satoshi text-[11px] m-0 ${
                              isApplied ? 'text-honey-600' : 'text-earth'
                            }`}>
                              {isPrepaidBlocked ? 'Switch to Pay Online to use this' : offer.label}
                            </p>
                          </div>
                        </div>
                        <span className={`font-satoshi text-xs font-semibold whitespace-nowrap ${
                          isApplied
                            ? 'text-honey-600 bg-cream border border-honey-400 rounded-full px-2.5 py-0.5'
                            : 'text-earth-light'
                        }`}>
                          {isLoading ? '…' : isApplied ? '✓ Applied' : 'Tap to apply'}
                        </span>
                      </button>
                      {err && (
                        <p role="alert" className="font-satoshi text-[11px] text-terracotta mt-1 ml-3.5">
                          {err}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              <CouponInput />
            </section>
            </>
            )}
          </div>

          {/* Right: Order summary + pay */}
          <div>
            <div className="bg-cream-warm rounded-2xl border border-sand p-6 sticky top-[calc(var(--header-height)+1rem)]">
              <h2 className="font-clash font-bold text-charcoal text-lg mb-4">
                Order Summary
              </h2>

              {/* Items */}
              <div className="flex flex-col gap-2.5 mb-4 pb-4 border-b border-sand max-h-[220px] overflow-y-auto">
                {items.map((item) => (
                  <div key={`${item.productId}-${item.variantId ?? 'default'}`} className="flex justify-between gap-2 items-start">
                    <span className="font-satoshi text-[13px] text-bark flex-1 leading-tight">
                      {item.product.name}
                      {item.variant && <span className="text-earth-light"> · {item.variant.name}</span>}
                      <span className="text-earth-light"> × {item.quantity}</span>
                    </span>
                    <span className="font-satoshi text-[13px] font-semibold text-charcoal whitespace-nowrap">
                      {formatPrice(item.lineTotal)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Price breakdown */}
              <div className="flex flex-col gap-2.5 mb-4">
                <div className="flex justify-between font-satoshi text-sm text-bark">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>

                {couponDiscounts.map((cd) => (
                  <div key={cd.code} className="flex justify-between font-satoshi text-sm text-sage font-semibold">
                    <span>Coupon ({cd.code})</span>
                    <span>−{formatPrice(cd.amount)}</span>
                  </div>
                ))}

                <div className="flex justify-between font-satoshi text-sm text-bark">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? 'text-sage font-bold' : ''}>
                    {shipping === 0 ? 'FREE' : formatPrice(shipping)}
                  </span>
                </div>
              </div>

              {/* Free shipping nudge */}
              {toFreeShipping > 0 && (
                <div className="bg-honey-50 border border-honey-200 rounded-lg px-3.5 py-2 mb-3.5 flex items-center gap-2">
                  <Truck size={13} className="text-honey-500 shrink-0" aria-hidden />
                  <p className="font-satoshi text-xs text-honey-600 m-0">
                    Add {formatPrice(toFreeShipping)} more for free shipping.
                  </p>
                </div>
              )}

              {/* COD handling fee line */}
              {paymentMethod === 'cod' && (
                <div className="flex justify-between font-satoshi text-sm text-bark mb-2.5">
                  <span>COD Handling Fee</span>
                  <span className="text-terracotta font-semibold">+{formatPrice(COD_FEE)}</span>
                </div>
              )}

              {/* Total */}
              <div className="border-t border-sand pt-4 mb-5">
                <div className="flex justify-between items-baseline">
                  <span className="font-satoshi font-semibold text-[15px] text-charcoal">Total</span>
                  <span className="font-clash font-bold text-[26px] text-charcoal">{formatPrice(grandTotal)}</span>
                </div>
                <p className="font-satoshi text-[11px] text-earth-light text-right mt-1">
                  Inclusive of all taxes{paymentMethod === 'cod' ? ' · Incl. ₹69 COD fee' : ''}
                </p>
              </div>

              {/* Payment method selector — hidden until the gate is resolved */}
              {gateStage === 'gate' ? (
                <div className="mb-4 bg-honey-50 border border-honey-200 rounded-lg px-3.5 py-3">
                  <p className="font-satoshi text-xs text-honey-700 m-0 inline-flex items-center gap-2">
                    <Lock size={12} aria-hidden />
                    Verify your mobile (left) to choose payment and place the order.
                  </p>
                </div>
              ) : (
              <div className="flex flex-col gap-2 mb-4" role="radiogroup" aria-label="Payment method">
                <p className="font-satoshi text-xs font-bold text-bark m-0 mb-1 uppercase tracking-[0.05em]">
                  Payment Method
                </p>

                {/* Online payment */}
                <label
                  className={`w-full flex items-center gap-2.5 rounded-lg px-3.5 py-3 cursor-pointer transition-all border ${
                    paymentMethod === 'online'
                      ? 'bg-honey-50 border-honey-400'
                      : 'bg-cream border-sand hover:border-earth-light'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="online"
                    checked={paymentMethod === 'online'}
                    onChange={() => setPaymentMethod('online')}
                    className="sr-only"
                  />
                  <span
                    aria-hidden
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                      paymentMethod === 'online' ? 'border-honey-500 bg-honey-500' : 'border-earth-light bg-cream'
                    }`}
                  >
                    {paymentMethod === 'online' && (
                      <span className="w-1.5 h-1.5 bg-cream rounded-full block" />
                    )}
                  </span>
                  <CreditCard size={16} className={paymentMethod === 'online' ? 'text-honey-600' : 'text-earth'} aria-hidden />
                  <div className="flex-1">
                    <p className="font-satoshi font-bold text-[13px] text-charcoal m-0">Pay Online</p>
                    <p className="font-satoshi text-[11px] text-earth m-0">UPI · Cards · Net Banking · Wallets</p>
                  </div>
                  <span className="ml-auto font-satoshi text-[11px] font-bold text-sage bg-sage-light border border-sage/30 rounded-full px-2 py-0.5 whitespace-nowrap">
                    Save with PREPAID5
                  </span>
                </label>

                {/* COD */}
                {(() => {
                  const codUnavailable = serviceability.checked
                    && serviceability.pincode === form.pincode
                    && !serviceability.cod;
                  return (
                    <label
                      className={`w-full flex items-center gap-2.5 rounded-lg px-3.5 py-3 transition-all border ${
                        codUnavailable
                          ? 'bg-cream border-sand opacity-50 cursor-not-allowed'
                          : paymentMethod === 'cod'
                            ? 'bg-honey-50 border-honey-400 cursor-pointer'
                            : 'bg-cream border-sand hover:border-earth-light cursor-pointer'
                      }`}
                      title={codUnavailable ? 'COD is not available for this pincode' : undefined}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cod"
                        checked={paymentMethod === 'cod'}
                        onChange={() => !codUnavailable && setPaymentMethod('cod')}
                        disabled={codUnavailable}
                        className="sr-only"
                      />
                      <span
                        aria-hidden
                        className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          paymentMethod === 'cod' && !codUnavailable ? 'border-honey-500 bg-honey-500' : 'border-earth-light bg-cream'
                        }`}
                      >
                        {paymentMethod === 'cod' && !codUnavailable && (
                          <span className="w-1.5 h-1.5 bg-cream rounded-full block" />
                        )}
                      </span>
                      <Wallet size={16} className={paymentMethod === 'cod' && !codUnavailable ? 'text-honey-600' : 'text-earth'} aria-hidden />
                      <div className="flex-1">
                        <p className="font-satoshi font-bold text-[13px] text-charcoal m-0">Cash on Delivery</p>
                        <p className="font-satoshi text-[11px] text-earth m-0">
                          {codUnavailable
                            ? 'Not available for this pincode'
                            : 'Pay when your order arrives · +₹69 handling fee'}
                        </p>
                      </div>
                      {codUnavailable && (
                        <AlertTriangle size={14} className="text-terracotta shrink-0" aria-hidden />
                      )}
                    </label>
                  );
                })()}

                {/* PREPAID5 nudge when COD is selected */}
                {paymentMethod === 'cod' && (
                  <div className="bg-honey-100 border border-honey-400 rounded-lg px-3.5 py-2.5 flex items-start gap-2.5">
                    <Info size={16} className="text-honey-600 shrink-0 mt-0.5" aria-hidden />
                    <div className="flex-1">
                      <p className="font-satoshi font-bold text-[13px] text-honey-600 m-0 mb-0.5">
                        Save 5% by paying online.
                      </p>
                      <p className="font-satoshi text-xs text-earth m-0">
                        Switch to online payment and use code{' '}
                        <strong className="text-honey-600 tracking-[0.04em]">PREPAID5</strong>{' '}
                        to get 5% off. No COD fee either.
                      </p>
                    </div>
                    <button
                      onClick={() => setPaymentMethod('online')}
                      className="ml-auto shrink-0 font-satoshi text-xs font-bold text-honey-600 bg-cream border border-honey-400 hover:bg-honey-50 rounded-lg px-2.5 py-1.5 transition-colors whitespace-nowrap"
                    >
                      Switch →
                    </button>
                  </div>
                )}
              </div>
              )}

              {/* Turnstile widget */}
              {turnstileSiteKey && (
                <div className="mb-3">
                  <div id="cf-turnstile" />
                </div>
              )}

              {/* Existing-account prompt: block checkout and route to sign-in */}
              {accountExists && (
                <div
                  role="alert"
                  className="bg-honey-50 border border-honey-200 rounded-lg px-4 py-3 mb-3.5"
                >
                  <p className="font-satoshi text-sm text-charcoal font-semibold m-0 mb-1">
                    You&apos;re already registered with us
                  </p>
                  <p className="font-satoshi text-sm text-bark m-0 mb-3">
                    {accountExists.msg} Once you&apos;re signed in, come back to finish this order — your cart will still be here.
                  </p>
                  <a
                    href={`/auth/login/?next=${encodeURIComponent('/checkout/')}`}
                    className="inline-flex items-center gap-2 bg-honey-500 hover:bg-honey-600 text-cream font-satoshi font-semibold text-sm rounded-full px-5 py-2.5 min-h-[40px] transition-colors"
                  >
                    Sign in to continue
                  </a>
                </div>
              )}

              {/* Stock-limit feedback now lives on the Add-to-Cart button
                  (PDP, shop card) — a shopper can never seed a cart past
                  the ceiling. Backend `INSUFFICIENT_STOCK` still catches
                  stale carts (admin dropped stock after the item was
                  added) and surfaces via `payError` below. */}

              {/* Error */}
              {payError && !accountExists && (
                <p role="alert" className="font-satoshi text-sm text-terracotta bg-terracotta-light rounded-lg px-3.5 py-2.5 mb-3.5">
                  {payError}
                </p>
              )}

              {/* T&C consent — required per TC-036 */}
              <label className="flex items-start gap-2.5 cursor-pointer select-none mb-3.5">
                <input
                  type="checkbox"
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  aria-required="true"
                  className="w-4 h-4 mt-0.5 rounded border-sand text-honey-500 focus:ring-2 focus:ring-honey-400 accent-honey-500 shrink-0"
                />
                <span className="font-satoshi text-xs text-bark leading-relaxed">
                  I agree to the{' '}
                  <Link
                    href="/policies/terms"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-honey-600 hover:text-honey-500 underline"
                  >
                    Terms of Service
                  </Link>
                  ,{' '}
                  <Link
                    href="/policies/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-honey-600 hover:text-honey-500 underline"
                  >
                    Privacy Policy
                  </Link>
                  , and{' '}
                  <Link
                    href="/policies/refund"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-honey-600 hover:text-honey-500 underline"
                  >
                    Refund Policy
                  </Link>
                  .
                </span>
              </label>

              {/* Pay button — unified honey styling regardless of method */}
              <button
                onClick={handlePay}
                disabled={!canPay || paying}
                className={`w-full py-3.5 rounded-full font-satoshi font-semibold text-[15px] flex items-center justify-center gap-2 transition-colors mb-2.5 min-h-[44px] ${
                  canPay && !paying
                    ? 'bg-honey-500 hover:bg-honey-600 text-cream shadow-honey'
                    : 'bg-sand text-earth-light cursor-not-allowed'
                } ${paying ? 'opacity-70' : ''}`}
              >
                {paying ? (
                  'Processing…'
                ) : paymentMethod === 'cod' ? (
                  <>
                    <Wallet size={16} aria-hidden />
                    Place Order — Pay {formatPrice(grandTotal)} on Delivery
                  </>
                ) : (
                  <>
                    <Lock size={16} aria-hidden />
                    Pay {formatPrice(grandTotal)} Securely
                  </>
                )}
              </button>

              {!isFormValid && (
                <p className="font-satoshi text-[11px] text-earth-light text-center m-0">
                  Fill in all required fields to continue
                </p>
              )}
              {isFormValid && !pincodeServiceable && (
                <p className="font-satoshi text-[11px] text-terracotta text-center m-0">
                  We don&apos;t currently deliver to this pincode. Please try another address.
                </p>
              )}
              {isFormValid && pincodeServiceable && !turnstileOk && turnstileSiteKey && (
                <p className="font-satoshi text-[11px] text-earth-light text-center m-0">
                  Complete the security check to continue
                </p>
              )}

              <p className="font-satoshi text-[11px] text-earth-light text-center mt-2 inline-flex items-center justify-center gap-1.5 w-full">
                <Lock size={11} aria-hidden />
                {paymentMethod === 'cod'
                  ? 'Secure COD · Pay cash when your order arrives'
                  : 'Secured by Razorpay · UPI · Cards · Net Banking · Wallets'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
