import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function calculateEmi(principal, annualRate, years) {
  const months = years * 12;
  const monthlyRate = annualRate / 12 / 100;

  if (monthlyRate === 0) {
    const emi = principal / months;
    return { emi, totalPayment: principal, totalInterest: 0 };
  }

  const factor = Math.pow(1 + monthlyRate, months);
  const emi = (principal * monthlyRate * factor) / (factor - 1);
  const totalPayment = emi * months;

  return { emi, totalPayment, totalInterest: totalPayment - principal };
}

function App() {
  const [amount, setAmount] = useState("500000");
  const [rate, setRate] = useState("10");
  const [tenure, setTenure] = useState("5");
  const [errors, setErrors] = useState({});

  const values = useMemo(() => {
    const p = Number(amount);
    const r = Number(rate);
    const y = Number(tenure);
    if (!amount || !rate || !tenure || p <= 0 || r < 0 || y <= 0 || !Number.isFinite(p + r + y)) return null;
    return calculateEmi(p, r, y);
  }, [amount, rate, tenure]);

  function validateAndCalculate(event) {
    event.preventDefault();
    const next = {};
    const p = Number(amount);
    const r = Number(rate);
    const y = Number(tenure);

    if (!amount.trim() || !Number.isFinite(p) || p <= 0) next.amount = "Enter a loan amount greater than 0.";
    if (!rate.trim() || !Number.isFinite(r) || r < 0 || r > 100) next.rate = "Enter an interest rate between 0 and 100.";
    if (!tenure.trim() || !Number.isFinite(y) || y <= 0 || y > 30) next.tenure = "Enter a tenure between 1 month and 30 years (in years).";

    setErrors(next);
  }

  function update(setter, key, value) {
    setter(value);
    if (errors[key]) setErrors((current) => ({ ...current, [key]: "" }));
  }

  const valid = values && Object.keys(errors).every((key) => !errors[key]);

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="EMIwise home">
          <span className="brand-mark">₹</span>
          <span>EMI<span className="brand-light">wise</span></span>
        </a>
        <span className="top-note">Simple. Clear. Confident.</span>
      </header>

      <section className="hero">
        <div className="eyebrow"><span className="eyebrow-dot" /> SMART LOAN PLANNING</div>
        <h1>Plan your loan.<br /><span>Know your EMI.</span></h1>
        <p className="hero-copy">Get a clear picture of your monthly payments before you make a borrowing decision.</p>
      </section>

      <section className="calculator-card" aria-label="Loan EMI calculator">
        <div className="form-panel">
          <div className="section-heading">
            <div>
              <p className="overline">EMI CALCULATOR</p>
              <h2>Enter loan details</h2>
            </div>
            <span className="step-badge">01 / 02</span>
          </div>

          <form onSubmit={validateAndCalculate} noValidate>
            <div className="field">
              <label htmlFor="amount">Loan amount</label>
              <div className={`input-wrap ${errors.amount ? "has-error" : ""}`}>
                <span className="prefix">₹</span>
                <input id="amount" type="number" min="1" step="1000" value={amount}
                  onChange={(e) => update(setAmount, "amount", e.target.value)} placeholder="e.g. 500000" />
              </div>
              {errors.amount && <small className="error">{errors.amount}</small>}
              <div className="field-hint"><span>Minimum ₹1</span><span>Enter amount in INR</span></div>
            </div>

            <div className="field">
              <label htmlFor="rate">Annual interest rate</label>
              <div className={`input-wrap ${errors.rate ? "has-error" : ""}`}>
                <input id="rate" type="number" min="0" max="100" step="0.1" value={rate}
                  onChange={(e) => update(setRate, "rate", e.target.value)} placeholder="e.g. 10" />
                <span className="suffix">%</span>
              </div>
              {errors.rate && <small className="error">{errors.rate}</small>}
              <div className="field-hint"><span>0% to 100%</span><span>Per year</span></div>
            </div>

            <div className="field">
              <label htmlFor="tenure">Loan tenure</label>
              <div className={`input-wrap ${errors.tenure ? "has-error" : ""}`}>
                <input id="tenure" type="number" min="1" max="30" step="1" value={tenure}
                  onChange={(e) => update(setTenure, "tenure", e.target.value)} placeholder="e.g. 5" />
                <span className="suffix">Years</span>
              </div>
              {errors.tenure && <small className="error">{errors.tenure}</small>}
              <div className="field-hint"><span>1 month to 30 years</span><span>Tenure in years</span></div>
            </div>

            <button className="calculate-btn" type="submit">Calculate my EMI <span>→</span></button>
          </form>
          <p className="secure-note"><span>✓</span> Your details stay in your browser. No data is stored.</p>
        </div>

        <div className="result-panel">
          <div className="result-top">
            <div>
              <p className="overline light">YOUR ESTIMATED PAYMENT</p>
              <h2>Here’s your<br />loan snapshot.</h2>
            </div>
            <div className="result-icon">↗</div>
          </div>

          <div className="emi-highlight">
            <span>Monthly EMI</span>
            <strong>{valid ? currency.format(values.emi) : "—"}</strong>
            <small>{valid ? `For ${Number(tenure) * 12} monthly payments` : "Enter valid details to calculate"}</small>
          </div>

          <div className="breakdown">
            <div className="breakdown-row"><span>Principal amount</span><strong>{valid ? currency.format(Number(amount)) : "—"}</strong></div>
            <div className="breakdown-row"><span>Total interest</span><strong>{valid ? currency.format(values.totalInterest) : "—"}</strong></div>
            <div className="breakdown-row total"><span>Total payment</span><strong>{valid ? currency.format(values.totalPayment) : "—"}</strong></div>
          </div>

          <div className="disclaimer">
            <span className="info-icon">i</span>
            <p>This is an estimate for planning purposes. Your lender may calculate the final EMI differently based on its terms and fees.</p>
          </div>
        </div>
      </section>

      <section className="how-section">
        <div>
          <p className="overline">HOW IT WORKS</p>
          <h2>Three details. One clear answer.</h2>
        </div>
        <div className="steps">
          <div className="step"><span>1</span><div><strong>Enter your loan amount</strong><p>How much do you plan to borrow?</p></div></div>
          <div className="step"><span>2</span><div><strong>Add rate and tenure</strong><p>Use the annual interest rate and loan duration.</p></div></div>
          <div className="step"><span>3</span><div><strong>Review your EMI</strong><p>See your monthly EMI and total repayment.</p></div></div>
        </div>
      </section>

      <footer><span>EMIwise</span><span>Loan planning made a little simpler.</span><span>© 2026</span></footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<React.StrictMode><App /></React.StrictMode>);