import * as tf from '@tensorflow/tfjs';

export async function trainAndDownloadAND() {

  // DATASET AND
  const xs = tf.tensor2d([
    [0,0],
    [0,1],
    [1,0],
    [1,1]
  ]);

  const ys = tf.tensor2d([
    [0],
    [0],
    [0],
    [1]
  ]);

  // MODELO
  const model = tf.sequential();

  model.add(tf.layers.dense({
    inputShape: [2],
    units: 1,
    activation: 'sigmoid'
  }));

  // COMPILE
  model.compile({
    optimizer: tf.train.adam(0.1),
    loss: 'binaryCrossentropy',
    metrics: ['accuracy']
  });

  // TRAIN
  await model.fit(xs, ys, {
    epochs: 300,
    shuffle: true,
    callbacks: {
      onEpochEnd: async (epoch, logs) => {
        console.log(
          `Epoch ${epoch}: loss=${logs.loss}`
        );
      }
    }
  });

  // SAVE
  await model.save('downloads://and-model');

  console.log('AND model downloaded');
}