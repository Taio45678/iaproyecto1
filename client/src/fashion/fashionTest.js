import { predictFashion } from './fashionPredict';

export async function testFashion(
  model,
  samples
) {

  const results = [];

  for (const sample of samples) {

    const prediction = await predictFashion(
      model,
      sample.input
    );

    results.push({
      expected: sample.label,
      predicted: prediction.classIndex,
      confidence: prediction.confidence
    });

  }

  return results;

}