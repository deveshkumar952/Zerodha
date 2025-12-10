import React from "react";

function Team() {
  return (
    <div className="container">
      {/* Section header */}
      <div className="row p-4 mt-5 mb-3 border-top">
        <div className="col-12">
          <h1 className="text-center display-6 fw-bold">People</h1>
        </div>
      </div>

      {/* Content */}
      <div className="row gy-4 p-4 text-muted" style={{ lineHeight: 1.8 }}>
        {/* Photo / Meta */}
        <div className="col-12 col-md-6 d-flex flex-column align-items-center text-center p-4">
          <img
            src="media/images/nithinKamath.jpg"
            alt="Nithin Kamath"
            className="img-fluid rounded-circle mb-4"
            style={{ maxWidth: 220, objectFit: "cover" }}
          />

          <h4 className="mb-1">Nithin Kamath</h4>
          <h6 className="text-muted mb-3">Founder, CEO</h6>

          
        </div>

        {/* Biography / Text */}
        <div className="col-12 col-md-6 p-4">
          <p>
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced
            during his decade-long stint as a trader. Today, Zerodha has changed the landscape
            of the Indian broking industry.
          </p>

          <p>
            He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market
            Data Advisory Committee (MDAC).
          </p>

          <p>Playing basketball is his zen.</p>

          {/* small tagline */}
          <p >
            Connect on <a href="/" style={{textDecoration:"none"}}>Homepage</a> / <a href="/" style={{textDecoration:"none"}}>TradingQnA</a> / <a href="/" style={{textDecoration:"none"}} >Twitter</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;
