# Loan EMI Calculator

A responsive loan EMI calculator built with React, JavaScript and CSS.

## Features
- Enter loan amount, annual interest rate and tenure in years.
- Calculates monthly EMI, total interest and total payment.
- Validates empty, zero, negative and out-of-range inputs.
- Supports 0% interest.
- Responsive layout for desktop and mobile.
- All calculations run in the browser; no data is stored.

## Tech stack
- React 18
- Vite
- JavaScript
- CSS

## Run locally
1. Install [Node.js](https://nodejs.org/).
2. Download or clone this repository.
3. Open the project folder in a terminal.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL shown by Vite (usually `http://localhost:5173`).

## Production build
Run `npm run build`. The production-ready website is generated in the `dist` folder.

## EMI formula
For a monthly interest rate `r` and number of monthly payments `n`:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

Where `P` is the principal loan amount. For a 0% interest rate, EMI is `P / n`.

## Note
The calculator provides an estimate for learning and planning purposes. Actual lender calculations may vary due to fees, rounding and loan-specific terms.
