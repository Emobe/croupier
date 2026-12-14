import { expect, test } from 'bun:test';
import { nextRandom } from '../src/RNG';

test('Mullberry RNG produces golden number', () => {
  let rng = nextRandom(42);
  const expected = 0.6011037519201636;
  expect(rng.value).toEqual(expected);
  rng = nextRandom(rng.state);
  expect(rng.value).toEqual(0.44829055899754167);
  rng = nextRandom(rng.state);
  expect(rng.value).toEqual(0.8524657934904099);
  expect(rng.state).toEqual(1199730185);
});
