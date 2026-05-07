// =========================================
// trainFashion.js
// =========================================

import * as tf from "@tensorflow/tfjs";

import fashionMnist from "fashion-mnist";

import {
  loadFashionDataset
} from "../../api/fashionApi";

// =========================================
// AUGMENTATION
// =========================================
function augmentImage(input) {

  const tensor = tf.tensor(input)
    .reshape([28, 28, 1]);

  // ruido leve
  const noise = tf.randomNormal(
    [28, 28, 1],
    0,
    0.05
  );

  // brillo aleatorio
  const brightness =
    Math.random() * 0.2 - 0.1;

  // aplicar cambios
  const augmented = tensor
    .add(noise)
    .add(brightness)
    .clipByValue(0, 1);

  const result = augmented
    .reshape([784])
    .arraySync();

  tensor.dispose();
  noise.dispose();
  augmented.dispose();

  return result;

}

export async function trainFashion() {

  console.log(
    "Cargando Fashion-MNIST..."
  );

  // =========================================
  // FASHION MNIST
  // =========================================
  const data = fashionMnist.set(
    20000,
    5000
  );

  const fashionTraining =
    data.training;

  // =========================================
  // CUSTOM DATASET
  // =========================================
  const customTraining =
    await loadFashionDataset();

  console.log(
    "Samples personalizados:",
    customTraining.length
  );

  // =========================================
  // DATA AUGMENTATION
  // =========================================
  const augmentedCustom = [];

  for (const sample of customTraining) {

    // original
    augmentedCustom.push(sample);

    // copias automáticas
    for (let i = 0; i < 5; i++) {

      augmentedCustom.push({

        input: augmentImage(
          sample.input
        ),

        output: sample.output,

      });

    }

  }

  // =========================================
  // MERGE
  // =========================================
  const combinedTraining = [

    ...fashionTraining,

    ...augmentedCustom,

  ];

  console.log(
    "Total samples:",
    combinedTraining.length
  );

  // =========================================
  // PREPARE X
  // =========================================
  const xTrain =
    combinedTraining.map(
      (d) => d.input
    );

  const xs = tf.tensor2d(xTrain)
    .reshape([
      xTrain.length,
      28,
      28,
      1
    ]);

  // =========================================
  // PREPARE Y
  // =========================================
  const yTrain =
    combinedTraining.map(
      (d) => d.output
    );

  const ys =
    tf.tensor2d(yTrain);

  // =========================================
  // MODEL
  // =========================================
  const model = tf.sequential();

  // =========================================
  // BLOCK 1
  // =========================================
  model.add(tf.layers.conv2d({

    inputShape: [28, 28, 1],

    filters: 32,

    kernelSize: 3,

    activation: "relu",

    padding: "same",

  }));

  model.add(
    tf.layers.batchNormalization()
  );

  model.add(tf.layers.conv2d({

    filters: 32,

    kernelSize: 3,

    activation: "relu",

    padding: "same",

  }));

  model.add(tf.layers.maxPooling2d({

    poolSize: [2, 2],

  }));

  model.add(tf.layers.dropout({

    rate: 0.25,

  }));

  // =========================================
  // BLOCK 2
  // =========================================
  model.add(tf.layers.conv2d({

    filters: 64,

    kernelSize: 3,

    activation: "relu",

    padding: "same",

  }));

  model.add(
    tf.layers.batchNormalization()
  );

  model.add(tf.layers.conv2d({

    filters: 64,

    kernelSize: 3,

    activation: "relu",

    padding: "same",

  }));

  model.add(tf.layers.maxPooling2d({

    poolSize: [2, 2],

  }));

  model.add(tf.layers.dropout({

    rate: 0.30,

  }));

  // =========================================
  // BLOCK 3
  // =========================================
  model.add(tf.layers.conv2d({

    filters: 128,

    kernelSize: 3,

    activation: "relu",

    padding: "same",

  }));

  model.add(
    tf.layers.batchNormalization()
  );

  model.add(tf.layers.conv2d({

    filters: 128,

    kernelSize: 3,

    activation: "relu",

    padding: "same",

  }));

  model.add(tf.layers.maxPooling2d({

    poolSize: [2, 2],

  }));

  model.add(tf.layers.dropout({

    rate: 0.35,

  }));

  // =========================================
  // CLASSIFIER
  // =========================================
  model.add(tf.layers.flatten());

  model.add(tf.layers.dense({

    units: 256,

    activation: "relu",

  }));

  model.add(tf.layers.dropout({

    rate: 0.5,

  }));

  // =========================================
  // OUTPUT
  // =========================================
  model.add(tf.layers.dense({

    units: 10,

    activation: "softmax",

  }));

  // =========================================
  // COMPILE
  // =========================================
  model.compile({

    optimizer:
      tf.train.adam(0.0005),

    loss:
      "categoricalCrossentropy",

    metrics: ["accuracy"],

  });

  model.summary();

  console.log(
    "Entrenando modelo..."
  );

  // =========================================
  // TRAIN
  // =========================================
  await model.fit(xs, ys, {

    epochs: 25,

    batchSize: 64,

    shuffle: true,

    validationSplit: 0.1,

    callbacks: {

      onEpochEnd: async (
        epoch,
        logs
      ) => {

        console.log(`

Epoch ${epoch + 1}

loss=${logs.loss?.toFixed(4)}

accuracy=${logs.accuracy?.toFixed(4)}

val_loss=${logs.val_loss?.toFixed(4)}

val_accuracy=${logs.val_accuracy?.toFixed(4)}

`);

      },

    },

  });

  // =========================================
  // SAVE INDEXEDDB
  // =========================================
  await model.save(
    "indexeddb://fashion-model"
  );

  xs.dispose();

  ys.dispose();

  console.log(
    "Modelo guardado en IndexedDB"
  );

}