import * as tf from '@tensorflow/tfjs';

export async function trainAndDownload() {
  const xs = tf.tensor2d([
    [0,0],
    [0,1],
    [1,0],
    [1,1]
  ]);

  const ys = tf.tensor2d([
    [0],
    [1],
    [1],
    [0]
  ]);

  const model = tf.sequential();

  model.add(tf.layers.dense({
    units: 8,
    inputShape: [2],
    activation: 'relu'
  }));

  model.add(tf.layers.dense({
    units: 4,
    activation: 'relu'
  }));

  model.add(tf.layers.dense({
    units: 1,
    activation: 'sigmoid'
  }));

 model.compile({
  optimizer: tf.train.adam(0.01), // learning rate explícito
  loss: 'binaryCrossentropy',
  metrics: ['accuracy']
});

await model.fit(xs, ys, {
  epochs: 2000,
  shuffle: true,
  verbose: 1
});
  await model.save('downloads://xor-model');
}