'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingCart, Search, User, ChevronDown } from 'lucide-react';
import { useCartStore } from '@/stores/cart-store';
import { useAuthStore } from '@/stores/auth-store';
import { useUIStore } from '@/stores/ui-store';
import { NAV_LINKS, SHOP_SUBNAV } from '@/lib/constants';

export default function Navbar() {
  const pathname = usePathname();
  const { itemCount, openCart } = useCartStore();
  const { user } = useAuthStore();
  const { openMobileMenu, heroTone } = useUIStore();
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [heroFullBleed, setHeroFullBleed] = useState(false);
  const isHome = pathname === '/';

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // The hero only sits behind the header (full-bleed) at ≥1600px — see
  // .sum-hero-section in _content.tsx. Below that, the header renders on
  // its own cream background, so slide-tone colors must not apply.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1600px)');
    const sync = () => setHeroFullBleed(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const frosted = !isHome || scrolled;
  // On the homepage at <1600px the hero sits below the header (not full-
  // bleed), so the transparent-over-hero look no longer applies — render a
  // solid white bar instead.
  const solidHome = isHome && !heroFullBleed;
  // Transparent-over-hero: hero slide dictates text tone ONLY when the hero
  // is actually behind the header. Otherwise (frosted, or narrow viewport)
  // the dark palette wins.
  const onDark = !frosted && heroTone === 'dark' && heroFullBleed;

  const logoText = onDark ? 'text-cream' : 'text-charcoal';
  const navLinkIdle = onDark ? 'text-cream/85 hover:text-cream' : 'text-bark hover:text-honey-500';
  const navLinkActive = onDark ? 'text-cream' : 'text-charcoal';
  const iconText = onDark ? 'text-cream hover:text-honey-300 hover:bg-white/10' : 'text-bark hover:text-honey-500 hover:bg-honey-500/10';
  const signInText = onDark ? 'text-cream hover:text-honey-300' : 'text-bark hover:text-honey-500';
  const hamburgerBar = onDark ? 'bg-cream group-hover:bg-honey-300' : 'bg-bark group-hover:bg-honey-500';

  return (
    <div
      className={
        'transition-[background,box-shadow] duration-300 ' +
        (solidHome
          ? 'bg-white shadow-sm'
          : frosted
            ? 'bg-cream/95 backdrop-blur-md shadow-sm'
            : 'bg-transparent shadow-none')
      }
    >
      <div className="max-w-content mx-auto px-5 flex items-center justify-between gap-6 h-16">
        {/* Logo */}
        <Link
          href="/"
          className="flex flex-col shrink-0 no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey-400 focus-visible:ring-offset-2 focus-visible:ring-offset-cream rounded-sm"
          aria-label="SUMOSTA — Home"
        >
          <span className={`font-clash font-bold ${logoText} text-[20px] leading-none tracking-[0.02em] transition-colors duration-300`}>
            SUMOSTA
          </span>
          <span className={`font-bespoke italic ${logoText} text-[10px] font-bold leading-none tracking-[0.06em] mt-[2px] transition-colors duration-300`}>
            indulgence that cares
          </span>
        </Link>

        {/* Desktop nav */}
        <nav
          aria-label="Primary"
          className="sum-desktop-nav hidden lg:flex gap-7 items-center flex-1 justify-center"
        >
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.href ||
              (link.href !== '/' && pathname.startsWith(link.href));
            const linkClasses =
              'font-satoshi text-[14px] whitespace-nowrap transition-colors duration-200 ' +
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey-400 rounded-sm px-1 py-0.5 ' +
              (active ? `${navLinkActive} font-semibold` : `${navLinkIdle} font-medium`);

            // Shop → category-led dropdown. Hovering the wrapper reveals the
            // panel; clicking "Shop" itself still routes to /shop (All).
            if (link.label === 'Shop') {
              return (
                <div key={link.href} className="sum-shop-trigger relative">
                  <Link
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    aria-haspopup="menu"
                    className={linkClasses + ' inline-flex items-center gap-1'}
                  >
                    {link.label}
                    <ChevronDown size={14} strokeWidth={2} aria-hidden className="sum-shop-caret opacity-70 transition-transform duration-200" />
                  </Link>

                  {/* Dropdown panel — purely CSS hover reveal (see styles below) */}
                  <div
                    role="menu"
                    aria-label="Shop categories"
                    className="sum-shop-panel absolute left-1/2 top-full -translate-x-1/2 mt-2 min-w-[220px] bg-cream border border-sand rounded-xl shadow-lg py-2 opacity-0 pointer-events-none translate-y-1 transition-all duration-200 z-50"
                  >
                    {SHOP_SUBNAV.map((sub) => {
                      const subActive = pathname === sub.href;
                      return (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          role="menuitem"
                          aria-current={subActive ? 'page' : undefined}
                          className={
                            'block px-4 py-2 font-satoshi text-[14px] no-underline transition-colors ' +
                            (subActive
                              ? 'text-honey-600 font-semibold bg-honey-100/60'
                              : 'text-bark hover:text-honey-600 hover:bg-honey-100/40')
                          }
                        >
                          {sub.label}
                        </Link>
                      );
                    })}
                    <div className="border-t border-sand my-1" />
                    <Link
                      href="/shop"
                      role="menuitem"
                      className="block px-4 py-2 font-satoshi text-[13px] text-earth hover:text-honey-600 hover:bg-honey-100/40 no-underline transition-colors"
                    >
                      View all products →
                    </Link>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={linkClasses}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <style>{`
          /* Invisible bridge across the gap between "Shop" and the dropdown.
             Without this, the 8px mt-2 gap isn't hoverable — the cursor loses
             the :hover state while crossing it and the panel snaps shut. */
          .sum-shop-trigger::after {
            content: "";
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            height: 14px;
            background: transparent;
            pointer-events: auto;
          }
          .sum-shop-trigger:hover > .sum-shop-panel,
          .sum-shop-trigger:focus-within > .sum-shop-panel {
            opacity: 1;
            pointer-events: auto;
            transform: translate(-50%, 0);
          }
          .sum-shop-trigger:hover .sum-shop-caret,
          .sum-shop-trigger:focus-within .sum-shop-caret {
            transform: rotate(180deg);
          }
        `}</style>

        {/* Right: search + account + cart + hamburger */}
        <div className="flex items-center gap-1 shrink-0">
          {/* Search icon */}
          <Link
            href="/search"
            aria-label="Search products"
            className={`p-1.5 rounded-md ${iconText} transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey-400 flex items-center justify-center`}
          >
            <Search size={20} strokeWidth={1.8} />
          </Link>

          {/* Account — desktop only, reserve space to avoid layout shift */}
          <div className="hidden lg:flex items-center justify-center min-w-[40px] h-[34px]">
            {mounted ? (
              user ? (
                <Link
                  href="/account/orders"
                  aria-label={`My Account — ${user.name ?? 'Signed in'}`}
                  title={user.name ?? 'My Account'}
                  className={
                    'flex items-center justify-center w-[34px] h-[34px] rounded-full transition-colors font-clash font-bold text-[14px] no-underline shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey-400 ' +
                    (onDark
                      ? 'bg-white/15 text-cream hover:bg-white/25'
                      : 'bg-honey-500/10 text-honey-500 hover:bg-honey-500/20')
                  }
                >
                  {user.name?.charAt(0).toUpperCase() ?? 'U'}
                </Link>
              ) : (
                <Link
                  href="/auth/login"
                  aria-label="Sign in to your account"
                  className={`inline-flex items-center gap-1.5 font-satoshi text-[13px] ${signInText} transition-colors font-medium whitespace-nowrap no-underline px-2 py-1 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey-400`}
                >
                  <User size={16} strokeWidth={1.8} />
                  Sign In
                </Link>
              )
            ) : null}
          </div>

          {/* Cart */}
          <button
            type="button"
            onClick={openCart}
            aria-label={mounted && itemCount > 0 ? `Open cart, ${itemCount} item${itemCount === 1 ? '' : 's'}` : 'Open cart'}
            className={`relative p-1.5 rounded-md ${iconText} transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey-400 flex items-center justify-center`}
          >
            <ShoppingCart size={20} strokeWidth={1.8} />
            {mounted && itemCount > 0 && (
              <span
                aria-hidden="true"
                className="absolute top-0 right-0 bg-honey-500 text-cream text-[9px] font-bold min-w-[16px] h-4 rounded-full flex items-center justify-center leading-none px-[2px]"
              >
                {itemCount > 9 ? '9+' : itemCount}
              </span>
            )}
          </button>

          {/* Hamburger — mobile only */}
          <button
            type="button"
            onClick={openMobileMenu}
            aria-label="Open navigation menu"
            aria-haspopup="dialog"
            className="sum-hamburger flex lg:hidden flex-col justify-center items-start gap-[5px] py-[7px] px-[5px] rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-honey-400 group"
          >
            <span className={`block w-[22px] h-[2px] rounded ${hamburgerBar} transition-colors`} />
            <span className={`block w-[22px] h-[2px] rounded ${hamburgerBar} transition-colors`} />
            <span className={`block w-[14px] h-[2px] rounded ${hamburgerBar} transition-colors`} />
          </button>
        </div>
      </div>
    </div>
  );
}
