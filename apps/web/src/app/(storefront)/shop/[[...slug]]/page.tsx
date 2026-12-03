import type { Metadata } from 'next';
import ShopPageContent from './_content';

export function generateStaticParams() {
  return [
    { slug: [] },
    { slug: ['raw-honey'] },
    { slug: ['botanical-teas'] },
    { slug: ['super-snacks'] },
    { slug: ['gift-boxes'] },
  ];
}

const CATEGORY_META: Record<string, { title: string; description: string; path: string }> = {
  'raw-honey':      { title: 'Raw Honey — Single-Origin Wild Honey', description: 'Explore our raw, unprocessed single-origin honeys from Western Ghats, Sundarbans, and Himalayan foothills.',           path: '/shop/raw-honey' },
  'botanical-teas': { title: 'Botanical Flower Teas — 100% Natural', description: 'Single-ingredient botanical flower teas — Hibiscus, Chamomile, Blue Pea. Caffeine-free, no added colours, lab tested.', path: '/shop/botanical-teas' },
  'super-snacks':   { title: 'Super Snacks — High-Protein Edamame',  description: 'High-protein, fibre-rich roasted Edamame beans in three flavours. Launching soon on SUMOSTA.',                          path: '/shop/super-snacks' },
  'gift-boxes':     { title: 'Honey Gift Boxes & Bundles',           description: 'Curated SUMOSTA honey gift boxes and multi-jar bundles.',                                                                path: '/shop/gift-boxes' },
};

export function generateMetadata({ params }: { params: { slug?: string[] } }): Metadata {
  const cat = params.slug?.[0];
  const hit = cat ? CATEGORY_META[cat] : null;
  return {
    title:       hit ? hit.title : 'The Collection — Raw Wild Honey',
    description: hit ? hit.description : 'Browse SUMOSTA\'s full collection of raw, single-origin wild honey and curated gift bundles.',
    alternates:  { canonical: hit?.path ?? '/shop' },
  };
}

export default function ShopPage() {
  return <ShopPageContent />;
}
