export function preprocessCanvas(ctx) {

  // =========================
  // ORIGINAL CANVAS
  // =========================
  const original =
    ctx.canvas;

  // =========================
  // TEMP CANVAS 28x28
  // =========================
  const tempCanvas =
    document.createElement(
      'canvas'
    );

  tempCanvas.width = 28;

  tempCanvas.height = 28;

  const tempCtx =
    tempCanvas.getContext(
      '2d',
      {
        willReadFrequently: true
      }
    );

  // BLACK BACKGROUND
  tempCtx.fillStyle = 'black';

  tempCtx.fillRect(
    0,
    0,
    28,
    28
  );

  // DRAW SCALED IMAGE
  tempCtx.drawImage(
    original,
    0,
    0,
    28,
    28
  );

  // IMAGE DATA
  const imageData =
    tempCtx.getImageData(
      0,
      0,
      28,
      28
    );

  const data =
    imageData.data;

  const pixels = [];

  // =========================
  // RGBA -> GRAYSCALE
  // =========================
  for (
    let i = 0;
    i < data.length;
    i += 4
  ) {

    const r = data[i] || 0;

    const g = data[i + 1] || 0;

    const b = data[i + 2] || 0;

    // AVERAGE
    const avg =
      (r + g + b) / 3;

    // NORMALIZE
    const normalized =
      avg / 255;

    pixels.push(normalized);

  }

  // SAFETY
  const cleanPixels =
    pixels.map(p =>
      isNaN(p) ? 0 : p
    );

  console.log(
    "PIXELS:",
    cleanPixels.slice(0, 20)
  );

  return cleanPixels;

}