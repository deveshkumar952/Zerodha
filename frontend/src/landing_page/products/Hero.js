import React from "react";

export default function Hero() {
  return (
    <section className="container py-5 border-bottom mb-5">
      <div className="text-center py-5">
        <h1 className="fw-bold mb-2">Zerodha Products</h1>
        <h2 className="h5 text-muted mb-3">Sleek, modern, and intuitive trading platforms</h2>

        <p className="mt-3 mb-0">
          Check out our{" "}
          <a
            href="/"
            className="text-decoration-none fw-semibold"
            title="View investment offerings"
            aria-label="View investment offerings"
          >
            investment offerings
            <i className="fa fa-long-arrow-right ms-2" aria-hidden="true" />
          </a>
        </p>
      </div>
    </section>
  );
}
