import { describe, test, expect } from 'bun:test';
import { buildDeck, shuffle, deal, SUITS, RANKS, type Zone } from 'croupier';
import type { GameDefinition } from '../src/GameDefinition';
import type { Move } from '../src/Move';
import { applyMove, createGame, replay, type Game } from '../src/Game';

// ---- A toy game: players take turns drawing one card until the stock is empty ----

interface DrawState {
  readonly players: readonly string[];
  readonly turn: number;
  readonly stock: Zone;
  readonly hands: Readonly<Record<string, Zone>>;
  readonly rng: number;
}

type DrawMove = Move<'draw', null>;

const drawGame: GameDefinition<DrawState, DrawMove> = {
  setup(seed, players) {
    const { cards, seed: rng } = shuffle(buildDeck({ suits: SUITS, ranks: RANKS }), seed);
    const hands = Object.fromEntries(players.map((p) => [p, { name: p, cards: [] }]));
    return { players, turn: 0, stock: { name: 'stock', cards }, hands, rng };
  },

  activePlayers(state) {
    return [state.players[state.turn]];
  },

  validate(state, move) {
    if (move.player !== state.players[state.turn]) {
      return { ok: false, error: `it's not ${move.player}'s turn` };
    }
    if (state.stock.cards.length === 0) {
      return { ok: false, error: 'the stock is empty' };
    }
    return { ok: true, value: null };
  },

  legalMoves(state, player) {
    if (player !== state.players[state.turn] || state.stock.cards.length === 0) {
      return [];
    }
    return [{ type: 'draw', player, payload: null }];
  },

  apply(state, move) {
    const result = deal(state.stock, 1);
    if (!result.ok) return state;
    const hand = state.hands[move.player];
    return {
      ...state,
      turn: (state.turn + 1) % state.players.length,
      stock: result.zone,
      hands: { ...state.hands, [move.player]: { ...hand, cards: [...hand.cards, ...result.dealt] } },
    };
  },

  isOver(state) {
    return state.stock.cards.length === 0;
  },
};

// ---- Helpers ----

const draw = (player: string): DrawMove => ({ type: 'draw', player, payload: null });

/** Plays the whole game: whoever's turn it is draws, until the stock is empty. */
function playToEnd(seed: number) {
  let game = createGame(drawGame, seed, ['jim', 'john']);
  while (!drawGame.isOver(game.state)) {
    const result = applyMove(drawGame, game, draw(game.state.players[game.state.turn]));
    if (!result.ok) throw new Error(result.error);
    game = result.game;
  }
  return game;
}

const allIds = (game: Game<DrawState, DrawMove>) =>
  Object.values(game.state.hands).flatMap((hand) => hand.cards.map((card) => card.id));

// ---- Tests ----

describe('draw game', () => {
  test('setup gives a full stock and empty hands', () => {
    const game = createGame(drawGame, 42, ['jim', 'john']);
    expect(game.state.stock.cards).toHaveLength(52);
    expect(game.state.hands.jim.cards).toHaveLength(0);
    expect(game.state.hands.john.cards).toHaveLength(0);
    expect(game.log).toHaveLength(0);
  });

  test('a legal move is applied and logged', () => {
    const game = createGame(drawGame, 42, ['jim', 'john']);
    const result = applyMove(drawGame, game, draw('jim'));

    expect(result.ok).toBeTrue();
    if (result.ok) {
      expect(result.game.state.hands.jim.cards).toHaveLength(1);
      expect(result.game.state.stock.cards).toHaveLength(51);
      expect(result.game.state.turn).toBe(1);
      expect(result.game.log).toEqual([draw('jim')]);
    }
  });

  test('a move out of turn is rejected and nothing changes', () => {
    const game = createGame(drawGame, 42, ['jim', 'john']);
    const result = applyMove(drawGame, game, draw('john'));

    expect(result.ok).toBeFalse();
    expect(game.state.stock.cards).toHaveLength(52);
    expect(game.log).toHaveLength(0);
  });

  test('no moves are accepted once the game is over', () => {
    const game = playToEnd(42);
    const result = applyMove(drawGame, game, draw(game.state.players[game.state.turn]));
    expect(result.ok).toBeFalse();
  });

  test('playing to the end deals every card exactly once', () => {
    const game = playToEnd(42);
    expect(game.state.hands.jim.cards).toHaveLength(26);
    expect(game.state.hands.john.cards).toHaveLength(26);
    expect(new Set(allIds(game)).size).toBe(52);
    expect(game.log).toHaveLength(52);
  });

  test('the same seed plays out the same game', () => {
    expect(playToEnd(42)).toEqual(playToEnd(42));
  });

  test('a different seed gives different hands', () => {
    expect(playToEnd(1).state.hands).not.toEqual(playToEnd(2).state.hands);
  });

  test('replaying the log rebuilds the same final state', () => {
    const original = playToEnd(42);
    const result = replay(drawGame, original.seed, original.players, original.log);

    expect(result.ok).toBeTrue();
    if (result.ok) expect(result.game).toEqual(original);
  });

  test('the whole game survives a JSON round trip', () => {
    const game = playToEnd(42);
    expect(JSON.parse(JSON.stringify(game))).toEqual(game);
  });
});
