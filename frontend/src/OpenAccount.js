import React from 'react';

function OpenAccount() {
  return (
    <div className="container py-5 my-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 text-center">

          {/* Title */}
          <h1 className="display-5 fs-2 fw-bold mb-3">
            Open a Zerodha account
          </h1>

          {/* Subtitle */}
          <p className="lead fs-5 mb-4 text-muted">
            Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&O trades.
          </p>

          {/* CTA Button */}
          <button className="btn btn-primary btn-lg px-5 py-2">
            Sign up now
          </button>
          
        </div>
      </div>
    </div>
  );
}

export default OpenAccount;
