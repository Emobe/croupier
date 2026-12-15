import type { Card } from './Card';

export interface Zone {
  readonly name: string;
  readonly cards: readonly Card[];
}

export type DealResult =
  { readonly ok: true; readonly dealt: Card[]; readonly zone: Zone } | { readonly ok: false; readonly error: string };

export type MoveResult =
  | { readonly ok: true; readonly moved: Card; readonly zones: { source: Zone; destination: Zone } }
  | { readonly ok: false; readonly error: string };

export function deal(zone: Zone, count: number): DealResult {
  if (count < 0) {
    return { ok: false, error: `cannot deal a negative amount` };
  }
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

export function move(source: Zone, destination: Zone, cardId: string): MoveResult {
  const index = source.cards.findIndex((card) => card.id === cardId);

  if (index === -1) {
    return { ok: false, error: `card ${cardId} does not exist in source zone` };
  }

  if (source.name === destination.name) {
    return { ok: false, error: `cannot move a card to the zone it's already in` };
  }

  const newSourceCards = source.cards.filter((_, i) => i !== index);
  const newDestinationCards = [...destination.cards, source.cards[index]];

  return {
    ok: true,
    moved: source.cards[index],
    zones: {
      source: {
        ...source,
        cards: newSourceCards,
      },
      destination: {
        ...destination,
        cards: newDestinationCards,
      },
    },
  };
}
