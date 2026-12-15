import { describe, test, expect } from 'bun:test';
import { buildDeck } from '../src/Deck';
import { RANKS, SUITS } from '../src/Card';
import { deal, move, type Zone } from '../src/Zone';

describe('Zone', () => {
  describe('Deal', () =>
    test('Deals cards from a 52 card deck zone to another zone', () => {
      const deck = buildDeck({ ranks: RANKS, suits: SUITS });
      let dealer: Zone = { name: 'dealer', cards: deck };
      const amountToDeal = 2;

      const dealResult = deal(dealer, amountToDeal);

      if (dealResult.ok) {
        const playerHand: Zone = { name: 'hand', cards: dealResult.dealt };
        dealer = dealResult.zone;
        expect(playerHand.cards).toHaveLength(amountToDeal);
      }

      expect(dealer.cards).toHaveLength(50);
    }));

  test('Deal result returns ok false when deal count is higher than zone count', () => {
    const deck = buildDeck({ ranks: RANKS, suits: SUITS });
    const dealer: Zone = { name: 'dealer', cards: deck };
    const dealResult = deal(dealer, 100);
    expect(dealResult.ok).toBeFalse();
  });
  test('0 deal works fine', () => {
    const deck = buildDeck({ ranks: RANKS, suits: SUITS });
    const dealer: Zone = { name: 'dealer', cards: deck };
    const dealResult = deal(dealer, 0);
    expect(dealResult.ok).toBeTrue();
    if (dealResult.ok) expect(dealResult.dealt).toHaveLength(0);
  });
  test('Fails on negative deal amount', () => {
    const deck = buildDeck({ ranks: RANKS, suits: SUITS });
    const dealer: Zone = { name: 'dealer', cards: deck };
    const dealResult = deal(dealer, -100);
    expect(dealResult.ok).toBeFalse();
  });
});
describe('Move', () => {
  test('Can move a card from one zone to another', () => {
    const deck = buildDeck({ ranks: RANKS, suits: SUITS });
    let handOne: Zone = { name: 'Jim', cards: deck };
    let handTwo: Zone = { name: 'John', cards: [] };
    const cardId = 'c10';
    const moveResult = move(handOne, handTwo, cardId);

    expect(moveResult.ok).toBeTrue();

    if (moveResult.ok) {
      handOne = moveResult.zones.source;
      handTwo = moveResult.zones.destination;
      expect(handOne.cards.findIndex((card) => card.id === cardId)).toEqual(-1);
      expect(handTwo.cards.findIndex((card) => card.id === cardId)).toBe(0);
    }
  });
  test("Can't move a card from a zone to itself", () => {
    const deck = buildDeck({ ranks: RANKS, suits: SUITS });
    const handOne: Zone = { name: 'Jim', cards: deck };
    const handTwo: Zone = { name: 'Jim', cards: [] };
    const cardId = 'c10';
    const moveResult = move(handOne, handTwo, cardId);
    expect(moveResult.ok).toBeFalse();
  });
  test("Can't move a card that doesn't exist", () => {
    const deck = buildDeck({ ranks: RANKS, suits: SUITS });
    const handOne: Zone = { name: 'Jim', cards: deck };
    const handTwo: Zone = { name: 'John', cards: [] };
    const cardId = 'c10hf298r39h';
    const moveResult = move(handOne, handTwo, cardId);
    expect(moveResult.ok).toBeFalse();
  });
  test("Move is immutable. Doesn't change original deck", () => {
    const deck = buildDeck({ ranks: RANKS, suits: SUITS });
    const handOne: Zone = { name: 'Jim', cards: deck };
    const handTwo: Zone = { name: 'John', cards: [] };
    const cardId = 'c10';
    const moveResult = move(handOne, handTwo, cardId);
    expect(moveResult.ok).toBeTrue();
    expect(deck).toHaveLength(52);
    expect(handOne.cards).toHaveLength(52);
    expect(handTwo.cards).toHaveLength(0);
  });
  test('Move keeps the original count of cards of both zones', () => {
    const deck = buildDeck({ ranks: RANKS, suits: SUITS });
    const handOne: Zone = { name: 'Jim', cards: deck };
    const handTwo: Zone = { name: 'John', cards: [] };
    const moveResult = move(handOne, handTwo, 'c10');
    expect(moveResult.ok).toBeTrue();
    if (moveResult.ok) {
      const { source, destination } = moveResult.zones;
      expect(source.cards).toHaveLength(51);
      expect(destination.cards).toHaveLength(1);
    }
  });
});
