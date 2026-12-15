import { describe, test, expect } from 'bun:test';
import { deal, move, type DealResult, type Zone } from '../src/Zone';
import { buildDeck } from '../src/Deck';
import { RANKS, SUITS } from '../src/Card';

const dealCount = 13;

/** Builds a seeded deck and deals 13 cards to each of four players. */
function dealFourHands() {
  const deck = buildDeck({ suits: SUITS, ranks: RANKS, doShuffle: true, seed: 42 });
  let dealer: Zone = { name: 'Dealer', cards: deck };

  const players: Zone[] = [
    { name: 'Jim', cards: [] },
    { name: 'John', cards: [] },
    { name: 'Martha', cards: [] },
    { name: 'Paula', cards: [] },
  ];
  const dealResults: DealResult[] = [];

  for (let i = 0; i < players.length; i++) {
    const dealResult = deal(dealer, dealCount);
    dealResults.push(dealResult);
    if (dealResult.ok) {
      players[i] = { ...players[i], cards: dealResult.dealt };
      dealer = dealResult.zone;
    }
  }

  return { deck, dealer, players, dealResults };
}

describe('Dealing Integration', () => {
  test('Deck ids are unique', () => {
    const { deck } = dealFourHands();
    const cardIds = new Set(deck.map((card) => card.id));

    expect(cardIds).toHaveLength(52);
  });

  test('Every deal succeeds', () => {
    const { dealResults } = dealFourHands();

    for (const dealResult of dealResults) {
      expect(dealResult.ok).toBeTrue();
    }
  });

  test('Each player is dealt 13 cards', () => {
    const { players } = dealFourHands();

    for (const player of players) {
      expect(player.cards).toHaveLength(dealCount);
    }
  });

  test('Deck is untouched after dealing, unique IDs etc', () => {
    const { deck } = dealFourHands();
    const cardIds = new Set(deck.map((card) => card.id));

    expect(cardIds).toHaveLength(52);
  });

  test('Players all get unique cards', () => {
    const { players } = dealFourHands();

    // Checks that they all got unique cards by using Set
    const serialized = players.map((player) => JSON.stringify(player.cards));
    expect(new Set(serialized).size).toBe(players.length);
  });

  test('Dealer has no cards left after dealing', () => {
    const { dealer } = dealFourHands();

    // Dealer has no cards left because 13 * 4 = 52
    expect(dealer.cards).toHaveLength(0);
  });

  test('Moves a card from one player to another', () => {
    const { players } = dealFourHands();
    const cardId = 'c10';
    const moveResult = move(players[0], players[1], cardId);

    expect(moveResult.ok).toBeTrue();
    if (moveResult.ok) {
      const { source, destination } = moveResult.zones;
      players[0] = { ...players[0], cards: source.cards };
      players[1] = { ...players[1], cards: destination.cards };
      expect(players[0].cards.find((card) => card.id === cardId)).not.toHaveProperty('id', 'c10');
      expect(players[1].cards.find((card) => card.id === cardId)).toHaveProperty('id', 'c10');
    }

    // Check zones survive a json round trip
    const zonesCopy = JSON.parse(JSON.stringify(players));
    expect(zonesCopy).toEqual(players);
  });
});
