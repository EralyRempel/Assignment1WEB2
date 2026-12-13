const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// Parse data submitted by HTML forms.
app.use(express.urlencoded({ extended: true }));

// Display the BMI calculator form.
app.get("/", (req, res) => {
  res.send(renderPage());
});

// Validate the submitted values, calculate BMI, and display the result.
app.post("/calculate-bmi", (req, res) => {
  const rawWeight = req.body.weight;
  const rawHeight = req.body.height;

  const isValidWeightInput =
    typeof rawWeight === "string" && rawWeight.trim() !== "";
  const isValidHeightInput =
    typeof rawHeight === "string" && rawHeight.trim() !== "";

  const weight = isValidWeightInput ? Number(rawWeight) : NaN;
  const height = isValidHeightInput ? Number(rawHeight) : NaN;

  const safeWeight = typeof rawWeight === "string" ? rawWeight : "";
  const safeHeight = typeof rawHeight === "string" ? rawHeight : "";

  if (
    !isValidWeightInput ||
    !isValidHeightInput ||
    !Number.isFinite(weight) ||
    !Number.isFinite(height) ||
    weight <= 0 ||
    height <= 0
  ) {
    return res.status(400).send(
      renderPage({
        error:
          "Please enter a valid weight and height. Both values must be numbers greater than zero.",
        weight: safeWeight,
        height: safeHeight
      })
    );
  }

  const bmi = weight / (height * height);
  const roundedBmi = bmi.toFixed(1);

  let category;
  let resultClass;

  if (bmi < 18.5) {
    category = "Underweight";
    resultClass = "underweight";
  } else if (bmi < 24.9) {
    category = "Normal weight";
    resultClass = "normal";
  } else if (bmi < 29.9) {
    category = "Overweight";
    resultClass = "overweight";
  } else {
    category = "Obese";
    resultClass = "obese";
  }

  res.send(
    renderPage({
      result: { bmi: roundedBmi, category, resultClass },
      weight: safeWeight,
      height: safeHeight
    })
  );
});

// Builds the HTML page. Values are escaped before being inserted into HTML.
function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };
    return entities[character];
  });
}

function renderPage({ result, error, weight = "", height = "" } = {}) {
  let feedback = "";

  if (error) {
    feedback = `<div class="message error" role="alert">${escapeHtml(error)}</div>`;
  } else if (result) {
    feedback = `
      <section class="message result ${result.resultClass}" aria-live="polite">
        <p class="result-label">Your BMI result</p>
        <p class="bmi-value">${result.bmi}</p>
        <p class="category">${result.category}</p>
        <p class="note">This result is an estimate, not a medical diagnosis.</p>
      </section>
    `;
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>BMI Calculator</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      padding: 24px;
      font-family: Arial, Helvetica, sans-serif;
      color: #172033;
      background: linear-gradient(135deg, #e8f0ff, #f7f8fc);
    }
    .card {
      width: 100%;
      max-width: 460px;
      padding: 34px;
      border-radius: 22px;
      background: #fff;
      box-shadow: 0 18px 55px rgba(28, 45, 85, .12);
    }
    .eyebrow {
      margin: 0 0 8px;
      color: #5268d8;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 1.5px;
      text-transform: uppercase;
    }
    h1 { margin: 0 0 10px; font-size: 30px; }
    .intro { margin: 0 0 26px; color: #687187; line-height: 1.5; }
    label { display: block; margin: 17px 0 8px; font-weight: 700; }
    input {
      width: 100%;
      padding: 14px 15px;
      border: 1px solid #dce1ed;
      border-radius: 11px;
      font-size: 16px;
      outline: none;
    }
    input:focus { border-color: #5268d8; box-shadow: 0 0 0 3px #5268d822; }
    button {
      width: 100%;
      margin-top: 23px;
      padding: 15px;
      border: 0;
      border-radius: 11px;
      color: white;
      background: #5268d8;
      font-size: 16px;
      font-weight: 700;
      cursor: pointer;
    }
    button:hover { background: #4055c1; }
    .message { margin-top: 22px; padding: 17px; border-radius: 12px; }
    .error { color: #9d2525; background: #fff0f0; border: 1px solid #ffd4d4; line-height: 1.45; }
    .result { text-align: center; }
    .underweight { color: #76520a; background: #fff7df; }
    .normal { color: #17633d; background: #e8f8ef; }
    .overweight { color: #80530a; background: #fff2d8; }
    .obese { color: #9d2525; background: #ffebeb; }
    .result-label { margin: 0; font-size: 13px; opacity: .8; }
    .bmi-value { margin: 5px 0; font-size: 42px; font-weight: 800; }
    .category { margin: 0; font-size: 18px; font-weight: 700; }
    .note { margin: 12px 0 0; font-size: 12px; opacity: .75; }
    footer { margin-top: 22px; color: #9299aa; font-size: 12px; text-align: center; }
    @media (max-width: 480px) {
      .card { padding: 25px 21px; }
      h1 { font-size: 26px; }
    }
  </style>
</head>
<body>
  <main class="card">
    <p class="eyebrow">Health tools</p>
    <h1>BMI Calculator</h1>
    <p class="intro">Enter your weight in kilograms and height in meters to calculate your Body Mass Index.</p>

    <form action="/calculate-bmi" method="POST">
      <label for="weight">Weight (kg)</label>
      <input id="weight" name="weight" type="number" min="0.01" step="any"
             placeholder="e.g. 68" value="${escapeHtml(weight)}" required>

      <label for="height">Height (m)</label>
      <input id="height" name="height" type="number" min="0.01" step="any"
             placeholder="e.g. 1.75" value="${escapeHtml(height)}" required>

      <button type="submit">Calculate BMI</button>
    </form>

    ${feedback}

    <footer> BMI Calculator · Node.js + Express </footer>
  </main>
</body>
</html>`;
}

app.listen(PORT, () => {
  console.log(`BMI Calculator is running at http://localhost:${PORT}`);
});