import { predictAND } from './predictAND';

export function testAllAND(model) {

  const inputs = [
    [0,0],
    [0,1],
    [1,0],
    [1,1]
  ];

  return inputs.map(([a,b]) => {

    const value = predictAND(model, a, b);

    return {
      input: `${a},${b}`,
      expected: a && b ? 1 : 0,
      value
    };

  });

}