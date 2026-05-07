import * as tf from '@tensorflow/tfjs';

export function predictAND(model, a, b) {

  return tf.tidy(() => {

    const input = tf.tensor2d([[a, b]]);

    const output = model.predict(input);

    return output.dataSync()[0];

  });

}