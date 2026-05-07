import * as tf from '@tensorflow/tfjs';

export async function predictFashion(
  model,
  pixels
) {

  // YA están normalizados
  const tensor = tf.tensor(pixels)
    .reshape([1, 28, 28, 1]);

  const prediction =
    model.predict(tensor);

  const values =
    await prediction.data();

  const classIndex =
    values.indexOf(
      Math.max(...values)
    );

  tensor.dispose();
  prediction.dispose();

  return {

    class: classIndex,

    confidence:
      values[classIndex]

  };

}