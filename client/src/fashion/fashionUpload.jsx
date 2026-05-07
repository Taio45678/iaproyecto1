import React, {
  useState
} from 'react';

export default function ImageUpload({
  handleFashionPredict
}) {

  const [preview, setPreview] =
    useState(null);

  const handleImageUpload = (
    e
  ) => {

    const file =
      e.target.files[0];

    if (!file) return;

    const imageUrl =
      URL.createObjectURL(file);

    setPreview(imageUrl);

    const img = new Image();

    img.src = imageUrl;

    img.onload = async () => {

      const canvas =
        document.createElement(
          'canvas'
        );

      canvas.width = 28;

      canvas.height = 28;

      const ctx =
        canvas.getContext('2d');

      ctx.fillStyle = 'black';

      ctx.fillRect(
        0,
        0,
        28,
        28
      );

      ctx.drawImage(
        img,
        0,
        0,
        28,
        28
      );

      const imageData =
        ctx.getImageData(
          0,
          0,
          28,
          28
        );

      const pixels = [];

      for (
        let i = 0;
        i < imageData.data.length;
        i += 4
      ) {

        const r =
          imageData.data[i];

        pixels.push(r / 255);

      }

      await handleFashionPredict(
        pixels
      );

    };

  };

  return (

    <div className="flex flex-col gap-4">

      <input
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
      />

      {
        preview && (

          <img
            src={preview}
            alt="preview"
            className="
              w-48
              rounded-2xl
              border
              border-zinc-700
            "
          />

        )
      }

    </div>

  );

}