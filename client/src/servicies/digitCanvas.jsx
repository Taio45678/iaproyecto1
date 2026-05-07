import React, {
  useEffect,
  useRef,
  useState
} from 'react';

import { preprocessCanvas } from '../mnist/preprocess';

export default function DigitCanvas({
  onPredict
}) {

  const canvasRef = useRef(null);

  const [drawing, setDrawing] =
    useState(false);

  // =========================
  // INIT CANVAS
  // =========================
  useEffect(() => {

    const canvas =
      canvasRef.current;

    const ctx =
      canvas.getContext(
        '2d',
        {
          willReadFrequently: true
        }
      );

    // BLACK BACKGROUND
    ctx.fillStyle = 'black';

    ctx.fillRect(
      0,
      0,
      canvas.width,
      canvas.height
    );

    // WHITE DRAWING
    ctx.strokeStyle = 'white';

    // IMPORTANT
    ctx.lineWidth = 24;

    ctx.lineCap = 'round';

    ctx.lineJoin = 'round';

  }, []);

  // =========================
  // GET POSITION
  // =========================
  const getPos = (e) => {

    const rect =
      canvasRef.current.getBoundingClientRect();

    return {

      x:
        e.clientX - rect.left,

      y:
        e.clientY - rect.top

    };

  };

  // =========================
  // START DRAW
  // =========================
  const startDrawing = (e) => {

    const ctx =
      canvasRef.current.getContext(
        '2d'
      );

    const pos = getPos(e);

    ctx.beginPath();

    ctx.moveTo(
      pos.x,
      pos.y
    );

    setDrawing(true);

  };

  // =========================
  // DRAW
  // =========================
  const draw = (e) => {

    if (!drawing) return;

    const ctx =
      canvasRef.current.getContext(
        '2d'
      );

    const pos = getPos(e);

    ctx.lineTo(
      pos.x,
      pos.y
    );

    ctx.stroke();

  };

  // =========================
  // END DRAW
  // =========================
  const stopDrawing = () => {

    if (!drawing) return;

    setDrawing(false);

    const ctx =
      canvasRef.current.getContext(
        '2d',
        {
          willReadFrequently: true
        }
      );

    // PREPROCESS
    const pixels =
      preprocessCanvas(ctx);

    // PREDICT
    onPredict(pixels);

  };

  // =========================
  // CLEAR
  // =========================
  const clearCanvas = () => {

    const canvas =
      canvasRef.current;

    const ctx =
      canvas.getContext('2d');

    ctx.clearRect(
      0,
      0,
      canvas.width,
      canvas.height
    );

    // BLACK AGAIN
    ctx.fillStyle = 'black';

    ctx.fillRect(
      0,
      0,
      canvas.width,
      canvas.height
    );

  };

  return (

    <div className="flex flex-col items-center gap-4">

      <canvas
        ref={canvasRef}
        width={280}
        height={280}
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
        className="
          border-4
          border-zinc-700
          rounded-2xl
          bg-black
          cursor-crosshair
          shadow-2xl
        "
      />

      <button
        onClick={clearCanvas}
        className="
          px-6
          py-3
          rounded-2xl
          bg-red-700
          hover:bg-red-600
          transition-colors
          font-bold
        "
      >
        Clear Canvas
      </button>

    </div>

  );

}