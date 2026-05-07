import * as tf from '@tensorflow/tfjs';

export async function loadMNISTModel() {

  return await tf.loadLayersModel(
    '/models/mnist/mnist-model.json'
  );

}