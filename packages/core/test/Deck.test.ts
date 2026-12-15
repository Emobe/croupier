import { mockDeck } from './Deck.mocks';
import { SUITS, RANKS, type Card } from '../src/Card';
import { buildDeck, shuffle } from '../src/Deck';
import { expect, test, describe } from 'bun:test';

test('Full deck in order', () => {
  const result = buildDeck({ suits: SUITS, ranks: RANKS, copies: 1 });
  const expected = mockDeck;
  expect(result).toEqual(expected);
});

test('buildDeck 1 copy has 52 cards', () => {
  const expected = 52;
  const result = buildDeck({ suits: SUITS, ranks: RANKS });
  expect(result).toHaveLength(expected);
});

test('buildDeck has 52 unique IDs', () => {
  const expected = 52;
  const deck = buildDeck({ suits: SUITS, ranks: RANKS });
  const result = new Set(deck.map((card) => card.id));
  expect(result).toHaveLength(expected);
});

test('buildDeck has every suit in SUITS', () => {
  const deck = buildDeck({ suits: SUITS, ranks: RANKS });
  const result = deck.every((card) => SUITS.includes(card.suit));
  expect(result).toBeTrue();
});

test('buildDeck has every rank in SUITS', () => {
  const deck = buildDeck({ suits: SUITS, ranks: RANKS });
  const result = deck.every((card) => RANKS.includes(card.rank));
  expect(result).toBeTrue();
});

test('buildDeck unshuffled is in correct order', () => {
  const deck = buildDeck({ suits: SUITS, ranks: RANKS });
  expect(deck[0].rank).toEqual(RANKS[0]);
  expect(deck[deck.length - 1].rank).toEqual(RANKS[RANKS.length - 1]);
});

test('buildDeck with 2 copies makes 104 cards', () => {
  const deck = buildDeck({ suits: SUITS, ranks: RANKS, copies: 2 });
  const expected = 104;
  expect(deck).toHaveLength(expected);
});

test('buildDeck with 2 copies has the first card at 53', () => {
  const deck = buildDeck({ suits: SUITS, ranks: RANKS, copies: 2 });
  expect(deck[0].rank).toEqual(deck[52].rank);
  expect(deck[0].suit).toEqual(deck[52].suit);
});

describe('Shuffled decks', () => {
  test('Same seed produces same deck', () => {
    const deckOne = buildDeck({ suits: SUITS, ranks: RANKS, doShuffle: true, seed: 42 });
    const deckTwo = buildDeck({ suits: SUITS, ranks: RANKS, doShuffle: true, seed: 42 });
    const result = Bun.deepEquals(deckOne, deckTwo);
    expect(result).toBeTrue();
  });

  test('Deck contains the same cards after shuffling', () => {
    const deck = buildDeck({ suits: SUITS, ranks: RANKS });
    const shuffledDeck = shuffle(deck, 42);
    const ids = (cards: Card[]) => cards.map((card) => card.id);
    expect(ids(shuffledDeck.cards).sort()).toEqual(ids(deck).sort());
  });
});
