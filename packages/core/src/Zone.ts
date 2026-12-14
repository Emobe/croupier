import type { Card } from './Card';

export interface Zone {
  readonly name: string;
  readonly cards: readonly Card[];
}

export type DealResult =
  { readonly ok: true; readonly dealt: Card[]; readonly zone: Zone } | { readonly ok: false; readonly error: string };

export function deal(zone: Zone, count: number): DealResult {
  if (count > zone.cards.length) {
    return { ok: false, error: `cannot deal ${count} from "${zone.name}. It has ${zone.cards.length}"` };
  }

  const cardsToKeep = zone.cards.length - count;
  return {
    ok: true,
    dealt: zone.cards.slice(cardsToKeep).reverse(),
    zone: { ...zone, cards: zone.cards.slice(0, cardsToKeep) },
  };
}
