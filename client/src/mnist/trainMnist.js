import * as tf from '@tensorflow/tfjs';
import mnist from 'mnist';

export async function trainMNIST() {

  // =========================
  // LOAD DATA
  // =========================
  const set = mnist.set(20000, 5000);

  const trainingData = set.training;

  // =========================
  // INPUTS
  // =========================
  const xs = tf.tensor2d(
    trainingData.map(d => d.input)
  );

  // =========================
  // LABELS
  // =========================
  const ys = tf.tensor2d(
    trainingData.map(d => d.output)
  );

  // =========================
  // MODEL
  // =========================
  const model = tf.sequential();

  model.add(tf.layers.dense({
  inputShape: [784],
  units: 256,
  activation: 'relu'
}));

model.add(tf.layers.dropout({
  rate: 0.2
}));

model.add(tf.layers.dense({
  units: 128,
  activation: 'relu'
}));

model.add(tf.layers.dropout({
  rate: 0.2
}));

model.add(tf.layers.dense({
  units: 64,
  activation: 'relu'
}));

  model.add(tf.layers.dense({
    units: 10,
    activation: 'softmax'
  }));

  // =========================
  // COMPILE
  // =========================
  model.compile({

    optimizer: tf.train.adam(0.001),

    loss: 'categoricalCrossentropy',

    metrics: ['accuracy']

  });

  console.log("Training MNIST...");

  // =========================
  // TRAIN
  // =========================
  await model.fit(xs, ys, {

    epochs: 70,

    batchSize: 32,

    shuffle: true,

    callbacks: {

      onEpochEnd: async (
        epoch,
        logs
      ) => {

        console.log(
          `Epoch ${epoch + 1}`,
          logs
        );

      }

    }

  });

  console.log("Training complete");

  // =========================
  // SAVE
  // =========================
  await model.save(
    'downloads://mnist-model'
  );

}