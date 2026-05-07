import express from "express";
import fs from "fs";
import cors from 'cors'
const app = express();
app.use(cors())
app.use(express.json());

const DB = "./fashion-data.json";

// =========================================
// SAVE SAMPLE
// =========================================
app.post("/fashion", (req, res) => {

  const {
    input,
    label
  } = req.body;

  // validation
  if (!input || label === undefined) {

    return res.status(400).json({

      ok: false,

      error: "Missing input or label"

    });

  }

  let data = [];

  if (fs.existsSync(DB)) {

    data = JSON.parse(
      fs.readFileSync(DB)
    );

  }

  // one hot
  const output =
    Array(10).fill(0);

  output[label] = 1;

  data.push({

    input,

    output,

    label,

    createdAt:
      Date.now(),

  });

  fs.writeFileSync(
    DB,
    JSON.stringify(data, null, 2)
  );

  console.log(
    "Saved sample:",
    label
  );

  res.json({

    ok: true,

    total: data.length

  });

});

// =========================================
// GET DATASET
// =========================================
app.get("/fashion", (req, res) => {

  if (!fs.existsSync(DB)) {

    return res.json([]);

  }

  const data = JSON.parse(
    fs.readFileSync(DB)
  );

  res.json(data);

});

// =========================================
// CLEAR DATASET
// =========================================
app.delete("/fashion", (req, res) => {

  fs.writeFileSync(
    DB,
    JSON.stringify([])
  );

  console.log(
    "Dataset cleared"
  );

  res.json({
    ok: true
  });

});

// =========================================
// SERVER
// =========================================
app.listen(3000, () => {

  console.log(
    "Fashion dataset server running"
  );

});