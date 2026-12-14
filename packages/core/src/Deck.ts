import type { Card, Suit, Rank } from './Card';

export interface DeckOptions {
  readonly suits: readonly Suit[];
  readonly ranks: readonly Rank[];
  readonly copies?: number;
}

export function buildDeck({ suits, ranks, copies = 1 }: DeckOptions): Card[] {
  const cards: Card[] = [];
  for (let copy = 0; copy < copies; copy++) {
    for (const suit of suits) {
      for (const rank of ranks) {
        cards.push({ id: `c${cards.length}`, suit, rank });
      }
    }
  }
  return cards;
}
