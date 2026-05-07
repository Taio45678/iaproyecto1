// src/fashion/fashionApi.js

const API =
  'http://localhost:3000/fashion';

export async function saveFashionSample(
  pixels,
  label
) {

  const res = await fetch(API, {

    method: 'POST',

    headers: {
      'Content-Type':
        'application/json'
    },

    body: JSON.stringify({

      input: pixels,

      label,

    }),

  });

  return await res.json();

}

export async function clearFashionDataset() {

  const res = await fetch(API, {

    method: 'DELETE',

  });

  return await res.json();

}

export async function loadFashionDataset() {

  const res = await fetch(API);

  return await res.json();

}