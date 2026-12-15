import { describe, test, expect } from 'bun:test';
import { buildDeck } from '../src/Deck';
import { RANKS, SUITS } from '../src/Card';
import { deal, type Zone } from '../src/Zone';

describe('Zone', () => {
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
  });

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
});
