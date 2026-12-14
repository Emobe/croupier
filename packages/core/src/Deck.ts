import type { Card, Suit, Rank } from './Card';
import { nextRandom } from './RNG';

export interface DeckOptions {
  readonly suits: readonly Suit[];
  readonly ranks: readonly Rank[];
  readonly copies?: number;
  readonly doShuffle?: boolean;
  readonly seed?: number;
}

export function buildDeck({ suits, ranks, copies = 1, doShuffle = false, seed = 1 }: DeckOptions): Card[] {
  const cards: Card[] = [];
  for (let copy = 0; copy < copies; copy++) {
    for (const suit of suits) {
      for (const rank of ranks) {
        cards.push({ id: `c${cards.length}`, suit, rank });
      }
    }
  }
  return doShuffle ? shuffle(cards, seed).cards : cards;
}

export function shuffle(cards: readonly Card[], seed: number): { cards: Card[]; seed: number } {
  const result = [...cards];

  let state = seed;
  for (let i = result.length - 1; i > 0; i--) {
    const step = nextRandom(state);
    state = step.state;
    const j = Math.floor(step.value * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return { cards: result, seed: state };
}
