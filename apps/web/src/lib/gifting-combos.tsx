import { Leaf, Star, Gift, Sparkles, Heart, Coffee } from 'lucide-react';
import { STATIC_PRODUCTS } from './content';

const bySlug = (slug: string) => STATIC_PRODUCTS.find((p) => p.slug === slug)!;

// Raw honey SKUs used by the 5-Elements collection (hero slide 2 link).
const FIVE  = bySlug('5-elements-collection');

// Botanical tea SKUs (100g pouches).
const HIB   = bySlug('hibiscus-flower-tea');
const CHA   = bySlug('chamomile-flower-tea');
const BPF   = bySlug('blue-pea-flower-tea');

// Super-snack Edamame SKUs (100g pouches). Marked comingSoon on the product
// level; the Edamame Triple combo inherits that state.
const EDM_CH = bySlug('edamame-cheese');
const EDM_SP = bySlug('edamame-salt-pepper');
const EDM_MM = bySlug('edamame-masala-magic');

// Per-variant price/mrp resolved against the D1-seeded variant priceAdjust
// (variant[0] = 250g, variant[1] = 500g). variantIdx === -1 → no variant.
export function priceForVariant(p: typeof FIVE, variantIdx: number): number {
  if (variantIdx < 0) return p.price;
  const v = p.variants?.[variantIdx];
  return v ? p.price + v.priceAdjust : p.price;
}
export function mrpForVariant(p: typeof FIVE, variantIdx: number): number {
  if (variantIdx < 0) return p.compareAtPrice ?? p.price;
  const v = p.variants?.[variantIdx] as any;
  if (!v) return p.compareAtPrice ?? priceForVariant(p, variantIdx);
  return v.compareAtPriceAdjust != null
    ? (p.compareAtPrice ?? 0) + v.compareAtPriceAdjust
    : p.compareAtPrice ?? priceForVariant(p, variantIdx);
}

export interface ComboItem {
  product: typeof FIVE;
  label: string;
  origin: string;
  flavor: string;
}

export type ComboSizeKey = '250g' | '500g' | '5x70g';

export interface ComboSize {
  key: ComboSizeKey;
  variantIdx: number;    // idx into product.variants; -1 for single-SKU combos
  label: string;         // e.g. "3 × 250g" — used in headers & summaries
  perItemLabel: string;  // e.g. "250g" — used on the size toggle button
}

export interface Combo {
  id: string;
  tier: 'Duo' | 'Trio' | 'Quartet' | '5 Pack';
  name: string;
  tagline: string;
  items: ComboItem[];
  benefits: { icon: React.ReactNode; text: string }[];
  accent: string;
  accentDark: string;
  giftNote: string;
  sizes: ComboSize[];
  defaultSizeIdx: number;
  // Optional cover-image override. Used when the combo has a single ComboItem
  // that would otherwise render as one placeholder tile (e.g. the 5-Elements
  // set, where showing all five honey jars is more representative than the
  // single product's fallback image). `objectPosition` shifts the focal point
  // for images where the jars sit in the lower half.
  coverImages?: { url: string; alt: string; objectPosition?: string }[];
  // Launching-soon combos render with an overlay + disabled add-to-cart.
  comingSoon?: boolean;
}

// Sum item prices/MRPs at the chosen size — reflects live D1 pricing per variant.
export function comboPriceAt(c: Combo, sizeIdx: number): number {
  const size = c.sizes[sizeIdx] ?? c.sizes[c.defaultSizeIdx];
  return c.items.reduce((sum, ci) => sum + priceForVariant(ci.product, size.variantIdx), 0);
}
export function comboMrpAt(c: Combo, sizeIdx: number): number {
  const size = c.sizes[sizeIdx] ?? c.sizes[c.defaultSizeIdx];
  return c.items.reduce((sum, ci) => sum + mrpForVariant(ci.product, size.variantIdx), 0);
}
export function defaultComboPrice(c: Combo): number {
  return comboPriceAt(c, c.defaultSizeIdx);
}
export function defaultComboMrp(c: Combo): number {
  return comboMrpAt(c, c.defaultSizeIdx);
}

// Fixed-size single-SKU-per-slot combos (1 unit of each item). Used for the
// botanical tea + edamame triples where every slot is a different 100g pouch.
const singleSize = (label: string): { sizes: ComboSize[]; defaultSizeIdx: number } => ({
  sizes: [{ key: '5x70g' /* reuse key — not shown to user */, variantIdx: -1, label, perItemLabel: label }],
  defaultSizeIdx: 0,
});

export const COMBOS: Combo[] = [
  // ── 5 Pack — kept because the hero slide 2 CTA links to /gifting/fivepack-elements.
  //           Not surfaced on the /combos landing (that page curates the two new
  //           trios); still visible via the shop gift-boxes category + hero. ──
  {
    id: 'fivepack-elements',
    tier: '5 Pack',
    name: 'The 5 Elements Collection',
    tagline: 'Five 70g tasting jars — all 5 honeys in one extraordinary gift box.',
    giftNote: 'The perfect introduction to India\'s rarest forest honeys.',
    accent: '#B45309',
    accentDark: '#92400E',
    sizes: [{ key: '5x70g', variantIdx: -1, label: '5 × 70g', perItemLabel: '5×70g' }],
    defaultSizeIdx: 0,
    items: [
      { product: FIVE, label: '5 Honeys in 70g Tasting Jars', origin: 'Pan-India Forests', flavor: 'All 5 Varieties' },
    ],
    coverImages: [
      {
        url: 'https://api.sumosta.com/api/media/products/1786381859416-2.png',
        alt: 'The 5 Elements Collection Gift Box',
        objectPosition: 'center 85%',
      },
    ],
    benefits: [
      { icon: <Gift size={13}/>,  text: 'Beautiful gift-ready packaging included' },
      { icon: <Star size={13}/>,  text: 'All 5 single-origin wild forest honeys' },
      { icon: <Leaf size={13}/>,  text: 'NABL tested · NPOP Organic certified' },
    ],
  },

  // ── Botanical Tea Triple — Hibiscus + Chamomile + Blue Pea (100g each) ──
  {
    id: 'trio-botanical-teas',
    tier: 'Trio',
    name: 'The Botanical Flower Tea Trio',
    tagline: 'Hibiscus. Chamomile. Blue Pea. Three single-ingredient botanical brews — one calming collection.',
    giftNote: 'A thoughtful gift for the mindful tea drinker.',
    accent: '#C4573A',
    accentDark: '#8E3A24',
    ...singleSize('3 × 100g'),
    items: [
      { product: HIB, label: 'Hibiscus Flower Tea',   origin: '100% Roselle Hibiscus',   flavor: 'Tart · Ruby Red' },
      { product: CHA, label: 'Chamomile Flower Tea',  origin: '100% Whole Chamomile',    flavor: 'Floral · Calming' },
      { product: BPF, label: 'Blue Pea Flower Tea',   origin: '100% Butterfly Pea',      flavor: 'Earthy · Indigo' },
    ],
    benefits: [
      { icon: <Sparkles size={13}/>, text: 'No added colors, no preservatives, caffeine-free' },
      { icon: <Coffee size={13}/>,   text: 'Hot brew or iced — one tin, dozens of rituals' },
      { icon: <Gift size={13}/>,     text: 'COMBO10 for an extra 10% off at checkout' },
    ],
  },

  // ── Edamame Triple — Cheese + Salt & Pepper + Masala Magic (100g each) ──
  //    Flagged `comingSoon` because the component Edamame SKUs are themselves
  //    launching soon (stock: 0 on each). The combo card renders with a
  //    "Launching Soon" overlay and the add-to-cart button is disabled.
  {
    id: 'trio-edamame',
    tier: 'Trio',
    name: 'The Edamame Super-Snack Trio',
    tagline: 'Cheese. Salt & Pepper. Masala Magic. Three high-protein Edamame flavours — one 5 PM ritual.',
    giftNote: 'For the hungry desk warrior.',
    accent: '#7C9A6E',
    accentDark: '#4F6B44',
    ...singleSize('3 × 100g'),
    comingSoon: true,
    items: [
      { product: EDM_CH, label: 'Edamame — Cheese',         origin: 'Roasted Edamame',  flavor: 'Mellow · Cheesy' },
      { product: EDM_SP, label: 'Edamame — Salt & Pepper',  origin: 'Roasted Edamame',  flavor: 'Clean · Peppery' },
      { product: EDM_MM, label: 'Edamame — Masala Magic',   origin: 'Roasted Edamame',  flavor: 'Bold · Desi' },
    ],
    benefits: [
      { icon: <Heart size={13}/>,    text: 'High protein, fibre-rich, no palm oil' },
      { icon: <Sparkles size={13}/>, text: 'Thoughtfully roasted (not fried) for real crunch' },
      { icon: <Gift size={13}/>,     text: 'Launching soon — notify me via newsletter' },
    ],
  },
];

export const TIER_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  'Duo':     { bg: '#FFF0D6', text: '#A66A10', border: '#F5A623' },
  'Trio':    { bg: '#F0FAF0', text: '#2E6B2E', border: '#4A8F4A' },
  'Quartet': { bg: '#F5F3FF', text: '#5B21B6', border: '#A78BFA' },
  '5 Pack':  { bg: '#EEF2FF', text: '#4338CA', border: '#818CF8' },
};
