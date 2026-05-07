import * as tf from '@tensorflow/tfjs';

export async function predictDigit(model, pixels) {

  // CREATE TENSOR
  const input = tf.tensor2d([pixels], [1, 784]);

  // PREDICT
  const prediction = model.predict(input);

  // GET VALUES
  const data = await prediction.data();

  console.log("RAW PREDICTIONS:", data);

  // FIND BEST MATCH
  const digit = data.indexOf(
    Math.max(...data)
  );

  const confidence = data[digit];

  return {
    digit,
    confidence
  };

}