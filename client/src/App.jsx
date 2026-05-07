import React, { useEffect, useState } from 'react';

// =========================
// XOR
// =========================
import { loadXORModel } from './servicies/modelLoader';
import { predictXOR } from './servicies/predict';
import { testAllXOR } from './servicies/test';
import { trainAndDownload } from '../training/trainXor';

// =========================
// AND
// =========================
import { loadANDModel } from './servicies/andLoader';
import { predictAND } from './servicies/predictAND';
import { testAllAND } from './servicies/testAND';
import { trainAndDownloadAND } from '../training/trainAnd';

// =========================
// MNIST
// =========================
import DigitCanvas from './servicies/digitCanvas';
import { trainMNIST } from './mnist/trainMnist';
import { loadMNISTModel } from './mnist/mnistLoader';
import { predictDigit } from './mnist/mnistPredict';

// =========================
// FASHION MNIST
// =========================
import { loadFashionModel } from './fashion/fashionLoader';
import { predictFashion } from './fashion/fashionPredict';
import { trainFashion } from './fashion/trainFashion';
import FashionCanvas from './fashion/fashionUpload';
import {
  saveFashionSample,
  clearFashionDataset
} from '../api/fashionApi';
export default function App() {

  // =========================================
  // MODELS
  // =========================================
  const [xorModel, setXorModel] = useState(null);

  const [andModel, setAndModel] = useState(null);

  const [mnistModel, setMnistModel] = useState(null);

  const [fashionModel, setFashionModel] = useState(null);

  // =========================================
  // INPUTS
  // =========================================
  const [a, setA] = useState(0);

  const [b, setB] = useState(0);

  // =========================================
  // XOR
  // =========================================
  const [xorResult, setXorResult] = useState(null);

  const [xorResults, setXorResults] = useState([]);

  // =========================================
  // AND
  // =========================================
  const [andResult, setAndResult] = useState(null);

  const [andResults, setAndResults] = useState([]);

  // =========================================
  // MNIST
  // =========================================
  const [digit, setDigit] = useState(null);

  const [confidence, setConfidence] = useState(null);

  // =========================================
  // FASHION
  // =========================================
  const [fashionClass, setFashionClass] = useState(null);
  const [fashionConfidence, setFashionConfidence] = useState(null);
const [selectedLabel, setSelectedLabel] = useState(0);
  // =========================================
  // FASHION LABELS
  // =========================================
  const fashionLabels = [
    'T-Shirt',
    'Trouser',
    'Pullover',
    'Dress',
    'Coat',
    'Sandal',
    'Shirt',
    'Sneaker',
    'Bag',
    'Ankle Boot'
  ];

  // =========================================
  // LOAD XOR MODEL
  // =========================================
  useEffect(() => {

    const init = async () => {

      try {

        const model = await loadXORModel();

        setXorModel(model);

        console.log('XOR loaded');

      } catch (err) {

        console.error(err);

      }

    };

    init();

  }, []);

  // =========================================
  // LOAD AND MODEL
  // =========================================
  useEffect(() => {

    const init = async () => {

      try {

        const model = await loadANDModel();

        setAndModel(model);

        console.log('AND loaded');

      } catch (err) {

        console.error(err);

      }

    };

    init();

  }, []);

  // =========================================
  // LOAD MNIST MODEL
  // =========================================
  useEffect(() => {

    const init = async () => {

      try {

        const model = await loadMNISTModel();

        setMnistModel(model);

        console.log('MNIST loaded');

      } catch (err) {

        console.error(err);

      }

    };

    init();

  }, []);

  // =========================================
  // LOAD FASHION MODEL
  // =========================================
  useEffect(() => {

    const init = async () => {

      try {

        const model = await loadFashionModel();

        setFashionModel(model);

        console.log('Fashion MNIST loaded');

      } catch (err) {

        console.error(err);

      }

    };

    init();

  }, []);

  // =========================================
  // XOR PREDICT
  // =========================================
  const handlePredictXOR = () => {

    if (!xorModel) return;

    const value = predictXOR(
      xorModel,
      a,
      b
    );

    setXorResult(value);

    console.log(value);

  };

  // =========================================
  // XOR TEST
  // =========================================
  const handleTestXOR = () => {

    if (!xorModel) return;

    const results = testAllXOR(
      xorModel
    );

    setXorResults(results);

  };

  // =========================================
  // AND PREDICT
  // =========================================
  const handlePredictAND = () => {

    if (!andModel) return;

    const value = predictAND(
      andModel,
      a,
      b
    );

    setAndResult(value);

  };

  // =========================================
  // AND TEST
  // =========================================
  const handleTestAND = () => {

    if (!andModel) return;

    const results = testAllAND(
      andModel
    );

    setAndResults(results);

  };

  // =========================================
  // MNIST PREDICT
  // =========================================
  const handleDigitPredict = async (
    pixels
  ) => {

    if (!mnistModel) return;

    try {

      const result =
        await predictDigit(
          mnistModel,
          pixels
        );

      setDigit(result.digit);

      setConfidence(
        result.confidence
      );

      console.log(result);

    } catch (err) {

      console.error(err);

    }

  };

  // =========================================
  // FASHION PREDICT
  // =========================================
  const handleFashionPredict =
    async (pixels) => {

      if (!fashionModel) return;

      try {

        const result =
          await predictFashion(
            fashionModel,
            pixels
          );

        setFashionClass(
          fashionLabels[result.class]
        );

        setFashionConfidence(
          result.confidence
        );

        console.log(result);

      } catch (err) {

        console.error(err);

      }

    };

  return (

    <div className="min-h-screen bg-zinc-950 text-white p-6">

      <div className="max-w-7xl mx-auto flex flex-col gap-8">

        {/* ========================================= */}
        {/* HEADER */}
        {/* ========================================= */}
        <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8 shadow-2xl">

          <h1 className="text-5xl font-black">
            AI Neural Network Lab
          </h1>

          <p className="text-zinc-400 mt-3">
            XOR • AND • MNIST • Fashion MNIST
          </p>

        </div>

        {/* ========================================= */}
        {/* LOGIC GATES */}
        {/* ========================================= */}
        <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8">

          <h2 className="text-3xl font-black mb-8">
            Logic Gates
          </h2>

          {/* INPUTS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

            <div>

              <label className="text-zinc-400 text-sm block mb-2">
                Input A
              </label>

              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={a}
                onChange={(e) =>
                  setA(Number(e.target.value))
                }
                className="w-full"
              />

              <div className="mt-2 text-xl font-bold">
                {a.toFixed(2)}
              </div>

            </div>

            <div>

              <label className="text-zinc-400 text-sm block mb-2">
                Input B
              </label>

              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={b}
                onChange={(e) =>
                  setB(Number(e.target.value))
                }
                className="w-full"
              />

              <div className="mt-2 text-xl font-bold">
                {b.toFixed(2)}
              </div>

            </div>

          </div>

          {/* BUTTONS */}
          <div className="flex flex-wrap gap-3 mb-8">

            <button
              onClick={handlePredictXOR}
              className="px-5 py-3 rounded-2xl bg-white text-black font-bold"
            >
              Predict XOR
            </button>

            <button
              onClick={handleTestXOR}
              className="px-5 py-3 rounded-2xl bg-zinc-800"
            >
              Test XOR
            </button>

            <button
              onClick={trainAndDownload}
              className="px-5 py-3 rounded-2xl bg-zinc-800"
            >
              Retrain XOR
            </button>

            <button
              onClick={handlePredictAND}
              className="px-5 py-3 rounded-2xl bg-green-700"
            >
              Predict AND
            </button>

            <button
              onClick={handleTestAND}
              className="px-5 py-3 rounded-2xl bg-green-900"
            >
              Test AND
            </button>

            <button
              onClick={trainAndDownloadAND}
              className="px-5 py-3 rounded-2xl bg-green-950"
            >
              Retrain AND
            </button>

          </div>

          {/* RESULTS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {/* XOR */}
            <div className="rounded-2xl bg-zinc-800 p-6">

              <p className="text-zinc-400 text-sm">
                XOR Prediction
              </p>

              <p className="text-4xl font-black mt-2">
                {xorResult !== null
                  ? xorResult > 0.5
                    ? 'TRUE'
                    : 'FALSE'
                  : '---'}
              </p>

              <p className="mt-3 text-zinc-400">
                Confidence:
                {' '}
                {xorResult !== null
                  ? xorResult.toFixed(3)
                  : '---'}
              </p>

            </div>

            {/* AND */}
            <div className="rounded-2xl bg-green-950 p-6">

              <p className="text-green-300 text-sm">
                AND Prediction
              </p>

              <p className="text-4xl font-black mt-2">
                {andResult !== null
                  ? andResult > 0.5
                    ? 'TRUE'
                    : 'FALSE'
                  : '---'}
              </p>

              <p className="mt-3 text-green-300">
                Confidence:
                {' '}
                {andResult !== null
                  ? andResult.toFixed(3)
                  : '---'}
              </p>

            </div>

          </div>

        </div>

        {/* ========================================= */}
        {/* MNIST */}
        {/* ========================================= */}
        <div className="rounded-3xl border border-purple-900 bg-zinc-900 p-8">

          <h2 className="text-3xl font-black mb-8">
            MNIST Digit Recognition
          </h2>

          <div className="flex flex-col items-center gap-6">

            <DigitCanvas
              onPredict={
                handleDigitPredict
              }
            />

            <button
              onClick={trainMNIST}
              className="px-6 py-3 rounded-2xl bg-purple-700"
            >
              Train MNIST
            </button>

            <div className="text-center">

              <p className="text-zinc-400">
                Predicted Digit
              </p>

              <p className="text-7xl font-black">
                {digit !== null
                  ? digit
                  : '-'}
              </p>

              <p className="text-zinc-400 mt-3">
                Confidence:
                {' '}
                {confidence !== null &&
                confidence !== undefined
                  ? confidence.toFixed(3)
                  : '---'}
              </p>

            </div>

          </div>

        </div>

        {/* ========================================= */}
        {/* FASHION MNIST */}
        {/* ========================================= */}
        <div className="rounded-3xl border border-pink-900 bg-zinc-900 p-8">

          <h2 className="text-3xl font-black mb-8">
            Fashion MNIST
          </h2>

          <div className="flex flex-col items-center gap-6">

            <FashionCanvas
              onPredict={
                handleFashionPredict
              }
            />
<div className="flex flex-wrap gap-4 items-center justify-center">

  <select

    value={selectedLabel}

    onChange={(e) =>
      setSelectedLabel(
        Number(e.target.value)
      )
    }

    className="
      px-4
      py-2
      rounded-xl
      bg-zinc-800
      text-white
    "

  >

    {fashionLabels.map(
      (label, index) => (

        <option
          key={index}
          value={index}
        >

          {label}

        </option>

      )
    )}

  </select>

  <button

    onClick={async () => {

      const pixels =
        window.latestFashionPixels;

      if (!pixels) {

        alert(
          'Draw something first'
        );

        return;

      }

      await saveFashionSample(

        pixels,

        selectedLabel

      );

      alert(
        'Training sample saved'
      );

    }}

    className="
      px-5
      py-3
      rounded-2xl
      bg-pink-900
    "

  >

    Save Sample

  </button>

  <button

    onClick={async () => {

      await clearFashionDataset();

      alert(
        'Dataset cleared'
      );

    }}

    className="
      px-5
      py-3
      rounded-2xl
      bg-red-800
    "

  >

    Clear Dataset

  </button>

</div>
            <button
             onClick={async () => {

  await trainFashion();

  const newModel =
    await loadFashionModel();

  setFashionModel(newModel);

  console.log(
    "New model loaded"
  );

}}
            >
              Train Fashion Model
            </button>

            <div className="text-center">

              <p className="text-zinc-400">
                Predicted Clothing
              </p>

              <p className="text-5xl font-black">
                {fashionClass || '-'}
              </p>

              <p className="text-zinc-400 mt-3">
                Confidence:
                {' '}
                {fashionConfidence !== null &&
                fashionConfidence !== undefined
                  ? fashionConfidence.toFixed(3)
                  : '---'}
              </p>

            </div>

          </div>

        </div>

        {/* ========================================= */}
        {/* ANALYSIS */}
        {/* ========================================= */}
        <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8">

          <h2 className="text-3xl font-black mb-6">
            Neural Network Analysis
          </h2>

          <div className="space-y-4 text-zinc-400">

            <p>
              • AND is linearly separable.
            </p>

            <p>
              • XOR requires hidden layers.
            </p>

            <p>
              • MNIST uses 784-pixel inputs.
            </p>

            <p>
              • Fashion MNIST classifies clothing categories.
            </p>

            <p>
              • Fashion MNIST is more difficult than digit classification.
            </p>

          </div>

        </div>

      </div>

    </div>

  );

}