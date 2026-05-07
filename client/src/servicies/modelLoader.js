import * as tf from '@tensorflow/tfjs';

export async function loadXORModel() {
  const model = await tf.loadLayersModel('/models/xor/xor-model.json');
  return model;
}

export function predictXOR(model, a, b) {
  return tf.tidy(() => {
    const input = tf.tensor2d([[a, b]]);
    const pred = model.predict(input);
    return pred.dataSync()[0];
  });
}