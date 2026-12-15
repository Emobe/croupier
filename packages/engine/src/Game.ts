import type { GameDefinition } from './GameDefinition';
import type { Move } from './Move';

export interface Game<TState, TMove extends Move> {
  readonly seed: number;
  readonly players: readonly string[];
  readonly state: TState;
  readonly log: readonly TMove[];
}

export type ApplyResult<TState, TMove extends Move> =
  { readonly ok: true; readonly game: Game<TState, TMove> } | { readonly ok: false; readonly error: string };

export function createGame<TState, TMove extends Move>(
  definition: GameDefinition<TState, TMove>,
  seed: number,
  players: readonly string[],
): Game<TState, TMove> {
  return { seed, players, state: definition.setup(seed, players), log: [] };
}

export function applyMove<TState, TMove extends Move>(
  definition: GameDefinition<TState, TMove>,
  game: Game<TState, TMove>,
  move: TMove,
): ApplyResult<TState, TMove> {
  if (definition.isOver(game.state)) {
    return { ok: false, error: 'Game over' };
  }
  const validation = definition.validate(game.state, move);
  if (!validation.ok) {
    return { ok: false, error: validation.error };
  }
  return {
    ok: true,
    game: { ...game, state: definition.apply(game.state, move), log: [...game.log, move] },
  };
}

export function replay<TState, TMove extends Move>(
  definition: GameDefinition<TState, TMove>,
  seed: number,
  players: readonly string[],
  log: readonly TMove[],
): ApplyResult<TState, TMove> {
  let game = createGame(definition, seed, players);
  for (const move of log) {
    const result = applyMove(definition, game, move);
    if (!result.ok) return result;
    game = result.game;
  }
  return { ok: true, game };
}
