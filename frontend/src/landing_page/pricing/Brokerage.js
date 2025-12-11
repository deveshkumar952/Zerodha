import React from "react";

function Brokerage() {
  return (
    <div className="container py-4">
      <div className="row gy-4 border-top pt-4">
        {/* Left column: calculator + details */}
        <div className="col-12 col-md-8">
          <a href="/" className="text-decoration-none">
            <h3 className="fs-5">Brokerage calculator</h3>
          </a>

          <ul className="text-muted small lh-lg mt-3" style={{ textAlign: "left" }}>
            <li>
              Call &amp; Trade and RMS auto-squareoff: Additional charges of
              ₹50 + GST per order.
            </li>
            <li>Digital contract notes will be sent via e-mail.</li>
            <li>Physical contract notes: courier charges apply.</li>
            <li>
              For NRI account (non-PIS): 0.5% or ₹100 per executed order for
              equity (whichever is lower).
            </li>
            <li>
              For NRI account (PIS): 0.5% or ₹200 per executed order for equity
              (whichever is lower).
            </li>
            <li>
              If the account is in debit balance, any order placed will be
              charged ₹40 per executed order instead of ₹20.
            </li>
          </ul>
        </div>

        {/* Right column: list of charges link */}
        <div className="col-12 col-md-4">
          <a href="/" className="text-decoration-none">
            <h3 className="fs-5">List of charges</h3>
          </a>

          {/* optional short description or CTA */}
          <p className="text-muted small mt-2">
            View the full schedule of brokerage, transaction charges and other
            fees on our Charges page.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Brokerage;
