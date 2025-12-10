import React from 'react';
import {Link} from "react-router-dom"

function Stats() {
  return (
    <div className="container py-5">
      <div className="row py-5">
        
        {/* Left Column */}
        <div className="col-12 col-md-6 p-3">
          <h1 className="fs-2 mb-5">Trust with confidence</h1>

          <h2 className="fs-4">Customer-first always</h2>
          <p className="text-muted">
            That’s why 1.3+ crore customers trust Zerodha with ₹3.5+ lakh crore 
            worth of equity investments.
          </p>

          <h2 className="fs-4">No spam or gimmicks</h2>
          <p className="text-muted">
            No gimmicks, spam, “gamification”, or annoying push notifications. 
            High-quality apps that you use at your pace, the way you like.
          </p>

          <h2 className="fs-4">The Zerodha universe</h2>
          <p className="text-muted">
            Not just an app, but Link whole ecosystem. Our investments in 30+ fintech 
            startups offer you tailored services specific to your needs.
          </p>

          <h2 className="fs-4">Do better with money</h2>
          <p className="text-muted">
            With initiatives like Nudge and Kill Switch, we don't just facilitate 
            transactions, but actively help you do better with your money.
          </p>
        </div>

        {/* Right Column */}
        <div className="col-12 col-md-6 p-3 text-center">
          <img 
            src="media/images/ecosystem.png" 
            alt="Zerodha Ecosystem" 
            className="img-fluid mb-4"
            style={{ maxWidth: "90%" }}
          />

          <div className="text-center mt-3">
            <Link className="mx-3" to="product" style={{ textDecoration: "none" }}>
              Explore our products <i className="fa fa-long-arrow-right"></i>
            </Link>

            <Link to="/" style={{ textDecoration: "none" }}>
              Try Kite demo <i className="fa fa-long-arrow-right"></i>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Stats;
