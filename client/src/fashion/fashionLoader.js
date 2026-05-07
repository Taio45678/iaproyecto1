import * as tf from '@tensorflow/tfjs';

export async function loadFashionModel() {

  try {

    // intenta cargar el entrenado
    return await tf.loadLayersModel(
      'indexeddb://fashion-model'
    );

  } catch (err) {

    console.log(
      'No indexedDB model found'
    );

    // fallback al modelo base
    return await tf.loadLayersModel(
      '/models/fashion/fashion-model.json'
    );

  }

}