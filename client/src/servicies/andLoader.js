import * as tf from '@tensorflow/tfjs';

export async function loadANDModel() {
  return await tf.loadLayersModel(
    '/models/and/and-model.json'
  );
}