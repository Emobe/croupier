export interface RngStep {
  readonly value: number;
  readonly state: number;
}

// Mullberry32 generation idk
export function nextRandom(state: number): RngStep {
  const nextState = (state + 0x6d2b79f5) | 0;
  let mixed = Math.imul(nextState ^ (nextState >>> 15), 1 | nextState);
  mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
  return {
    value: ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296,
    state: nextState >>> 0,
  };
}
