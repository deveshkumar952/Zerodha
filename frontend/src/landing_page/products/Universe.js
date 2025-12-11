import React from "react";

function Universe() {
  const items = [
    {
      img: "media/images/smallcaseLogo.png",
      alt: "Smallcase",
      text:
        "Our asset-management venture creating simple, transparent index funds to help you save for your goals.",
    },
    {
      img: "media/images/sensibullLogo.svg",
      alt: "sensibullLogo.svg",
      text:
        "Options trading platform to create strategies, analyse positions and examine data points like open interest, FII/DII and more.",
    },
    {
      img: "media/images/zerodhaFundhouse.png",
      alt: "zerodhaFundhouse.png",
      text:
        "Platform that allows you to create and backtest strategies without writing code.",
    },
    {
      img: "media/images/streakLogo.png",
      alt: "Streak",
      text:
        "Systematic trading platform that allows you to create and backtest strategies without coding.",
    },
    {
      img: "media/images/goldenpiLogo.png",
      alt: "goldenpiLogo.png",
      text:
        "Investment research platform offering detailed insights on stocks, sectors, supply chains and more.",
    },
    {
      img: "media/images/dittoLogo.png",
      alt: "Ditto",
      text:
        "Personalised advice on life and health insurance. No spam, no mis-selling.",
    },
  ];

  return (
    <div className="container my-5">
      {/* Section Header */}
      <div className="row text-center mb-4">
        <div className="col-12">
          <h2 className="display-6 fw-bold">The Zerodha Universe</h2>
          <p className="text-muted">
            Extend your trading and investment experience even further with our
            partner platforms.
          </p>
        </div>
      </div>

      {/* Cards */}
      <div className="row gy-4">
        {items.map((it, idx) => (
          <div key={idx} className="col-12 col-md-6 col-lg-4 d-flex">
            <div className="d-flex flex-column align-items-center text-center p-4 w-100">
              <img
                src={it.img}
                alt={it.alt}
                className="img-fluid mb-3"
                style={{
                  maxWidth: 140,
                  height: "auto",
                  objectFit: "contain",
                }}
              />
              <p className="text-muted small mb-0">{it.text}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Button */}
      <div className="row mt-4">
        <div className="col-12">
          <div className="d-grid gap-2 d-md-flex justify-content-md-center">
            <button className="btn btn-primary btn-lg px-4">Signup</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Universe;
