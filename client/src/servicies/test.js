import { predictXOR } from './predict';

export function testAllXOR(model) {
  const inputs = [
    [0,0],
    [0,1],
    [1,0],
    [1,1]
  ];

  return inputs.map(([a, b]) => {
    const value = predictXOR(model, a, b);

    return {
      input: `${a},${b}`,
      value,
      expected: a ^ b
    };
  });
}