# BMI Calculator — Node.js and Express

## Student information
- **Name:** Eraly Rempel
- **Group:** SE-2512

## 1. Objective
The objective of this project is to practise server-side programming with Node.js and Express. The application accepts a user's weight and height, validates the submitted values, calculates BMI, and displays the result and category on a web page.

## 2. Technologies
- Node.js
- Express
- HTML
- CSS

## 3. Project structure

```text
bmi-calculator-nodejs/
├── screenshots/
    ├──screen1.png
    ├──screen2.png
    ├──screen3.png
    ├──screen4.png
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

## 4. Implementation steps

### Step 1 — Initialize the Node.js project
The project uses `npm` and declares Express as a dependency in `package.json`.

### Step 2 — Create the Express server
`server.js` imports Express, creates an application, and starts listening on port 3000 (or the port provided by the environment).

### Step 3 — Configure middleware
`express.urlencoded({ extended: true })` parses URL-encoded form submissions and makes the submitted values available through `req.body`.

### Step 4 — Create routes
- `GET /` displays the BMI form.
- `POST /calculate-bmi` receives the submitted weight and height, validates them, and calculates BMI.

### Step 5 — Validate and calculate
The server checks that both fields are present, contain finite numbers, and are greater than zero. The calculation is:

`BMI = weight (kg) / height (m)²`

The result is assigned to one of four categories:
- Underweight: BMI < 18.5
- Normal weight: 18.5 ≤ BMI < 24.9
- Overweight: 24.9 ≤ BMI < 29.9
- Obese: BMI ≥ 29.9

### Step 6 — Display and style the result
The result is displayed on the same page. Different CSS classes provide color-coded feedback for each category. Invalid input produces an error message.

## 5. How to run the project

1. Install Node.js.
2. Open a terminal in the project folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the server:

   ```bash
   npm start
   ```

5. Open `http://localhost:3000` in your browser.
## 6.Screenshots

# 1 Interface 

![BMI calculator form](screenshots/screen1.png)

# 2 1st Case
![BMI calculator form](screenshots/screen2.png)

# 3 2nd Case
![BMI calculator form](screenshots/screen3.png)

# 4 3rd Case
![BMI calculator form](screenshots/screen4.png)

## 7. Summary

During this assignment, I built a BMI calculator web application using Node.js and Express. I configured request body parsing with `express.urlencoded`, implemented `GET /` and `POST /calculate-bmi` routes, added server-side validation and HTML escaping, and styled the interface with responsive CSS and color-coded result categories. Working on this project helped me understand HTTP request/response handling, form data processing, and server-side input validation in Express.

## 8. AI use 
I used Google Gemini to get layout for the project(The HTML of it), understand problems and solve some of them with advices of this AI.


