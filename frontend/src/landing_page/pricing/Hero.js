import React from "react";

function Hero() {
  const cards = [
    {
      img: "media/images/pricingEquity.svg",
      alt: "Free equity delivery",
      title: "Free equity delivery",
      text:
        "All equity delivery investments (NSE, BSE) are absolutely free — ₹0 brokerage.",
    },
    {
      img: "media/images/intradayTrades.svg",
      alt: "Intraday and F&O trades",
      title: "Intraday and F&O trades",
      text:
        "Flat ₹20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity. Flat ₹20 on all option trades.",
    },
    {
      img: "media/images/pricingEquity.svg",
      alt: "Free direct mutual funds",
      title: "Free direct MF",
      text:
        "All direct mutual fund investments are absolutely free — ₹0 commissions & DP charges.",
    },
  ];

  return (
    <section className="container py-5">
      {/* Header */}
      <header className="row border-bottom pb-4 mb-4 text-center">
        <div className="col-12">
          <h1 className="display-6 fw-bold">Pricing</h1>
          <p className="lead text-muted mb-0">
            Free equity investments and flat ₹20 intraday and F&O trades
          </p>
        </div>
      </header>

      {/* Cards */}
      <div className="row gy-4">
        {cards.map((c, i) => (
          <article
            key={i}
            className="col-12 col-md-6 col-lg-4 d-flex align-items-stretch"
          >
            <div className="card border-0 h-100 text-center p-4">
              <img
                src={c.img}
                alt={c.alt}
                className="img-fluid mb-3 mx-auto"
                style={{ maxWidth: 160, height: "auto", objectFit: "contain" }}
              />

              <h2 className="h5 fw-semibold mb-2">{c.title}</h2>

              <p className="text-muted small mb-0">{c.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Hero;
