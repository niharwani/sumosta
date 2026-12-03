import type { Metadata } from 'next';
import CombosContent from './_content';

export const metadata: Metadata = {
  title: 'Combos — Build Your Own | SUMOSTA',
  description:
    "Good things go better together. Mix honey, botanical flower teas and Edamame super-snacks — build your own combo, or choose one of our signature trios. Use COMBO10 for 10% off.",
  alternates: { canonical: '/combos' },
};

export default function CombosPage() {
  return <CombosContent />;
}
