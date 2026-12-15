import type { Move } from './Move';
export type Result<T> = { readonly ok: true; readonly value: T } | { readonly ok: false; readonly error: string };

export interface GameDefinition<TState, TMove extends Move> {
  setup(seed: number, players: readonly string[]): TState;
  activePlayers(state: TState): readonly string[];
  validate(state: TState, move: TMove): Result<null>;
  apply(state: TState, move: TMove): TState;
  legalMoves(state: TState, player: string): readonly TMove[];
  isOver(state: TState): boolean;
}
