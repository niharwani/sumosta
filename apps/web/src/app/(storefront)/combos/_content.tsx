'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Package, ShoppingBag, Sparkles, Tag } from 'lucide-react';
import { STATIC_PRODUCTS } from '@/lib/content';
import { COMBOS } from '@/lib/gifting-combos';
import ComboCard from '@/components/product/ComboCard';
import { useProductImages, resolveProductImage, resolveProductStock } from '@/hooks/useProductImages';
import { useCartStore } from '@/stores/cart-store';
import { formatPrice } from '@/lib/utils';
import { HONEY_EASE_OUT } from '@/lib/animations';

// On this page we only surface the 2 purpose-built trios. The 5-Elements
// Collection is a separate gifting experience accessible from the hero + shop.
const FEATURED_COMBO_IDS = new Set(['trio-botanical-teas', 'trio-edamame']);

// Plug-and-play groups shown below the hero + featured combos. These are the
// building blocks people use to mix their own combo at checkout — individual
// honey SKUs with variant toggles, individual tea pouches, individual
// Edamame flavours (coming soon).
const GROUPS: { id: string; title: string; subtitle: string; categoryId: string }[] = [
  { id: 'raw-honey',     title: 'Raw Forest Honey',   subtitle: '250g or 500g glass jars', categoryId: 'cat_raw_honey' },
  { id: 'botanical',     title: 'Botanical Teas',     subtitle: '100g single-ingredient flower pouches', categoryId: 'cat_botanical_teas' },
  { id: 'super-snacks',  title: 'Super Snacks',       subtitle: 'Edamame — 100g protein-rich pouches', categoryId: 'cat_super_snacks' },
];

export default function CombosContent() {
  const dbImages = useProductImages();
  const addItem = useCartStore((s) => s.addItem);
  const reduce = useReducedMotion();
  const [addedId, setAddedId] = useState<string | null>(null);
  const [limitById, setLimitById] = useState<Record<string, string>>({});

  const featuredCombos = useMemo(
    () => COMBOS.filter((c) => FEATURED_COMBO_IDS.has(c.id)),
    [],
  );

  // Pre-group the SKUs by category once, in the order defined above.
  const grouped = useMemo(() => {
    return GROUPS.map((g) => ({
      ...g,
      products: STATIC_PRODUCTS.filter(
        (p) => p.isActive && p.categoryId === g.categoryId && p.slug !== '5-elements-collection',
      ),
    })).filter((g) => g.products.length > 0);
  }, []);

  const handleQuickAdd = (p: (typeof STATIC_PRODUCTS)[number], effectiveStock: number | null) => {
    if ((p as any).comingSoon) return;
    if (effectiveStock === 0) return;
    const variant = p.variants?.[0] ?? null;
    const result = addItem(
      p.id,
      variant?.id ?? null,
      1,
      { id: p.id, name: p.name, slug: p.slug, price: p.price, images: p.images ?? [], stock: effectiveStock ?? p.stock ?? 99 },
      variant,
    );
    if (result.blocked || result.clamped) {
      const msg = result.stock === 0 ? 'Out of stock' : `Only ${result.stock ?? '0'} available`;
      setLimitById((prev) => ({ ...prev, [p.id]: msg }));
      setTimeout(() => {
        setLimitById((prev) => {
          const next = { ...prev };
          delete next[p.id];
          return next;
        });
      }, 2200);
      return;
    }
    setAddedId(p.id);
    setTimeout(() => setAddedId((prev) => (prev === p.id ? null : prev)), 1600);
  };

  return (
    <div className="bg-cream text-charcoal min-h-screen">
      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden bg-midnight text-cream">
        {/* Subtle honeycomb watermark */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='100' viewBox='0 0 56 100'%3E%3Cpath d='M28 66L0 50V16L28 0l28 16v34L28 66zM28 100L0 84V66l28 16 28-16v18L28 100z' fill='none' stroke='%23F5A623' stroke-width='1'/%3E%3C/svg%3E\")",
            backgroundSize: '56px 100px',
          }}
        />

        <div className="max-w-content mx-auto px-5 md:px-8 py-14 md:py-24 relative">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-1.5 font-satoshi text-xs text-earth-light">
              <li><Link href="/" className="hover:text-honey-300 transition-colors">Home</Link></li>
              <li aria-hidden>/</li>
              <li className="text-honey-300">Combos</li>
            </ol>
          </nav>

          <p className="font-satoshi uppercase tracking-[0.2em] text-honey-300 font-bold text-[11px] md:text-[13px] mb-3 md:mb-4">
            Mix. Match. Indulge.
          </p>
          <h1 className="font-clash font-extrabold text-cream leading-[1.05] m-0 mb-3 md:mb-4" style={{ fontSize: 'clamp(2rem,6vw,4.25rem)' }}>
            Build Your Own Combo
          </h1>
          <p className="font-bespoke italic text-honey-200 m-0 mb-5 md:mb-7" style={{ fontSize: 'clamp(1rem,2vw,1.5rem)' }}>
            Good things go better together.
          </p>
          <p className="font-satoshi text-earth-light text-[14px] md:text-[16px] leading-[1.7] max-w-[680px] m-0">
            Honey for your mornings, botanical blooms for your little pauses, Edamame for those 5 PM cravings. Mix your
            favorites, make your own pairings, and create a combo that&apos;s so you.
          </p>

          <div className="mt-6 md:mt-8 inline-flex items-center gap-2 bg-honey-500/15 border border-honey-400/40 rounded-full px-4 py-2">
            <Tag size={14} className="text-honey-300" aria-hidden />
            <span className="font-satoshi text-[12.5px] md:text-[13px] text-cream">
              Use code <span className="font-bold text-honey-300 tracking-[0.06em]">COMBO10</span> for an extra 10% off any multi-item combo.
            </span>
          </div>
        </div>
      </section>

      {/* ===== OUR SIGNATURE TRIOS ===== */}
      <section className="max-w-content mx-auto px-5 md:px-8 pt-12 md:pt-20 pb-6 md:pb-10">
        <div className="mb-8 md:mb-10">
          <p className="font-satoshi uppercase tracking-[0.18em] text-honey-500 font-bold text-[11px] mb-2">
            Our Signature Trios
          </p>
          <h2 className="font-clash font-extrabold text-charcoal m-0 leading-[1.15]" style={{ fontSize: 'clamp(1.5rem,3.5vw,2.75rem)' }}>
            Two combos we&apos;d make for ourselves.
          </h2>
          <p className="font-bespoke italic text-earth m-0 mt-2" style={{ fontSize: 'clamp(0.95rem,1.6vw,1.2rem)' }}>
            Hand-picked trios of the things we love most.
          </p>
        </div>

        <div className="flex flex-col gap-6 md:gap-8">
          {featuredCombos.map((combo, idx) => (
            <motion.div
              key={combo.id}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.05, ease: HONEY_EASE_OUT }}
            >
              <ComboCard combo={combo} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== MIX YOUR OWN — plug and play SKU listing ===== */}
      <section className="max-w-content mx-auto px-5 md:px-8 pt-12 md:pt-20 pb-20 md:pb-28">
        <div className="mb-8 md:mb-10">
          <p className="font-satoshi uppercase tracking-[0.18em] text-honey-500 font-bold text-[11px] mb-2">
            Mix Your Own
          </p>
          <h2 className="font-clash font-extrabold text-charcoal m-0 leading-[1.15]" style={{ fontSize: 'clamp(1.5rem,3.5vw,2.75rem)' }}>
            Add any two or more. Save with <span className="text-honey-500">COMBO10</span>.
          </h2>
          <p className="font-bespoke italic text-earth m-0 mt-2 max-w-[720px]" style={{ fontSize: 'clamp(0.95rem,1.6vw,1.2rem)' }}>
            Pick your honey size, add a tea, finish with a super-snack. The 10% off applies automatically at checkout when you have
            two or more items in your cart.
          </p>
        </div>

        <div className="flex flex-col gap-14 md:gap-20">
          {grouped.map((group) => (
            <section key={group.id} aria-labelledby={`group-${group.id}`}>
              <div className="flex items-end justify-between gap-4 flex-wrap mb-5 md:mb-6">
                <div>
                  <h3 id={`group-${group.id}`} className="font-clash font-extrabold text-charcoal m-0 text-xl md:text-2xl leading-tight">
                    {group.title}
                  </h3>
                  <p className="font-satoshi text-earth text-[13px] md:text-[14px] m-0 mt-1">{group.subtitle}</p>
                </div>
                <Link
                  href={`/shop/${group.id === 'raw-honey' ? 'raw-honey' : group.id === 'botanical' ? 'botanical-teas' : 'super-snacks'}`}
                  className="font-satoshi text-[13px] font-semibold text-honey-600 hover:text-honey-500 transition-colors no-underline inline-flex items-center gap-1"
                >
                  View all →
                </Link>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-6">
                {group.products.map((p, idx) => {
                  const added = addedId === p.id;
                  const v0 = p.variants?.[0];
                  const sp = v0 ? p.price + v0.priceAdjust : p.price;
                  const mrp = v0 && (v0 as any).compareAtPriceAdjust != null
                    ? (p.compareAtPrice ?? 0) + (v0 as any).compareAtPriceAdjust
                    : p.compareAtPrice;
                  const src = resolveProductImage(dbImages, p.id, p.images?.[0]?.url);
                  const effectiveStock = resolveProductStock(dbImages, p.id, p.stock);
                  const isComingSoon = Boolean((p as any).comingSoon);
                  const isOOS = !isComingSoon && effectiveStock === 0;
                  const CardWrapper: any = isComingSoon ? 'div' : Link;
                  const wrapperProps = isComingSoon
                    ? { className: 'block group cursor-default', 'aria-label': `${p.name} — launching soon` }
                    : { href: `/product/${p.slug}`, className: 'block group' };
                  const limitMsg = limitById[p.id];

                  return (
                    <motion.div
                      key={p.id}
                      initial={reduce ? false : { opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.24), ease: HONEY_EASE_OUT }}
                    >
                      <CardWrapper {...wrapperProps}>
                        <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-cream-warm border border-sand mb-3 transition-shadow duration-500 group-hover:shadow-honey">
                          {isComingSoon && (
                            <span className="absolute top-2.5 right-2.5 z-10 bg-honey-500 text-cream font-satoshi text-[10px] font-bold px-2 py-0.5 rounded tracking-[0.06em] uppercase">
                              Launching Soon
                            </span>
                          )}
                          {!isComingSoon && p.compareAtPrice && !isOOS && (
                            <span className="absolute top-2.5 right-2.5 z-10 bg-terracotta text-terracotta-light font-satoshi text-[10px] font-bold px-2 py-0.5 rounded">
                              SALE
                            </span>
                          )}

                          {src ? (
                            <Image
                              src={src}
                              alt={p.images?.[0]?.altText || p.name}
                              fill
                              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                              className={`object-cover transition-transform duration-500 ease-out ${isComingSoon ? 'opacity-60' : 'group-hover:scale-[1.04]'}`}
                            />
                          ) : (
                            <div className="absolute inset-0 flex items-center justify-center text-earth-light">
                              <Package size={40} strokeWidth={1.25} aria-hidden />
                            </div>
                          )}

                          {isComingSoon && (
                            <div className="absolute inset-0 z-10 bg-cream/60 backdrop-blur-[1px] flex items-end justify-center pb-5">
                              <span className="font-satoshi text-charcoal text-[11px] font-semibold uppercase tracking-[0.16em] bg-cream/95 px-3 py-1.5 rounded-full border border-sand">
                                Launching Soon
                              </span>
                            </div>
                          )}
                          {isOOS && (
                            <div className="absolute inset-0 z-10 bg-cream/75 backdrop-blur-[1px] flex items-center justify-center">
                              <span className="font-satoshi text-earth text-xs font-semibold uppercase tracking-[0.14em]">
                                Out of Stock
                              </span>
                            </div>
                          )}

                          {!isComingSoon && !isOOS && (
                            <button
                              type="button"
                              onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleQuickAdd(p, effectiveStock); }}
                              aria-label={limitMsg ? `${p.name}: ${limitMsg}` : added ? `${p.name} added` : `Add ${p.name} to combo`}
                              className={`absolute inset-x-0 bottom-0 font-satoshi text-xs font-bold py-3 flex items-center justify-center gap-2 transition-transform duration-300 ease-out min-h-[44px] translate-y-full group-hover:translate-y-0 ${
                                limitMsg ? 'bg-terracotta text-cream cursor-not-allowed' : 'bg-honey-500 hover:bg-honey-600 text-cream'
                              }`}
                            >
                              {limitMsg ? <span>{limitMsg}</span>
                                : added ? (<><Check size={13} aria-hidden /><span>Added</span></>)
                                : (<><ShoppingBag size={13} aria-hidden /><span>Add to Combo</span></>)}
                            </button>
                          )}
                        </div>

                        <h4 className="font-satoshi text-[14px] font-semibold text-charcoal mb-1 group-hover:text-honey-600 transition-colors">
                          {p.name}
                        </h4>
                        <div className="flex items-baseline gap-2 flex-wrap">
                          {isComingSoon ? (
                            <span className="font-satoshi text-earth text-[12px] font-semibold italic">Coming soon</span>
                          ) : (
                            <>
                              {mrp && mrp > sp && (
                                <span className="font-satoshi text-xs text-earth-light line-through">{formatPrice(mrp)}</span>
                              )}
                              <span className="font-clash font-medium text-honey-500 text-[15px]">
                                {formatPrice(sp)}
                                {p.variants && p.variants.length > 1 && (
                                  <span className="font-satoshi text-earth text-[11px] font-normal ml-0.5">onwards</span>
                                )}
                              </span>
                            </>
                          )}
                        </div>
                      </CardWrapper>
                    </motion.div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        {/* Reminder strip */}
        <div className="mt-14 md:mt-20 rounded-2xl bg-cream-warm border border-sand px-6 md:px-10 py-6 md:py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-start md:items-center gap-3 md:gap-4">
            <span className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-honey-100 text-honey-600 inline-flex items-center justify-center shrink-0">
              <Sparkles size={18} strokeWidth={2} aria-hidden />
            </span>
            <div>
              <p className="font-clash font-extrabold text-charcoal text-base md:text-lg m-0">One code. Any combo. Easy savings.</p>
              <p className="font-satoshi text-bark text-[13px] md:text-sm m-0 mt-0.5">
                Use <span className="font-bold text-honey-600 tracking-[0.06em]">COMBO10</span> at checkout to take 10% off any cart with two or more items.
              </p>
            </div>
          </div>
          <Link
            href="/cart"
            className="btn-honey inline-flex items-center justify-center gap-2 whitespace-nowrap self-start md:self-auto"
          >
            Review Cart →
          </Link>
        </div>
      </section>
    </div>
  );
}
