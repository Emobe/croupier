import { describe, test, expect } from 'bun:test';
import { buildDeck } from '../src/Deck';
import { RANKS, SUITS } from '../src/Card';
import { deal, type Zone } from '../src/Zone';

describe('Zone', () => {
  test('Deals cards from a 52 card deck zone to another zone', () => {
    const deck = buildDeck({ ranks: RANKS, suits: SUITS });
    const dealer: Zone = { name: 'dealer', cards: deck };
    const amountToDeal = 2;

    const dealResult = deal(dealer, amountToDeal);

    if (dealResult.ok) {
      const playerHand: Zone = { name: 'hand', cards: dealResult.dealt };

      expect(playerHand.cards).toHaveLength(amountToDeal);
    }
  });
});
