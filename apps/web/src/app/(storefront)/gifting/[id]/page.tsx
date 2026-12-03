import { COMBOS } from '@/lib/gifting-combos';
import ComboDetailContent from './_content';

export function generateStaticParams() {
  // Build gifting detail routes from the live COMBOS list so adding/removing a
  // combo keeps routes in sync automatically. Coming-soon combos don't get a
  // detail page until they go live.
  return COMBOS
    .filter((c) => !c.comingSoon)
    .map((c) => ({ id: c.id }));
}

export default function Page({ params }: { params: { id: string } }) {
  return <ComboDetailContent id={params.id} />;
}
