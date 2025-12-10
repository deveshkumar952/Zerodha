import React from "react";
import {Link} from "react-router-dom"
function Education() {
return (
    <div className="container py-5">
    <div className="row align-items-center gy-4">
        {/* Image column */}
        <div className="col-12 col-md-6 text-center text-md-start">
        <img
            src="media/images/education.svg"
            alt="Education illustration"
            className="img-fluid"
            style={{ maxWidth: "80%" }}
        />
        </div>

        {/* Text column */}
        <div className="col-12 col-md-6">
        <h2 className="display-6 mb-3">Free and open market education</h2>

        <p className="mb-3 text-muted">
            Varsity — the largest online stock market education resource in the
            world — covers everything from the basics to advanced trading.
        </p>

        <p className="mb-4">
            <Link
            to="/"
            className="btn btn-outline-primary btn-sm me-2"
            style={{ textDecoration: "none" }}
            aria-label="Open Varsity"
            >
            Varsity{" "}
            <i className="fa fa-long-arrow-right ms-2" aria-hidden="true" />
            </Link>
        </p>

        <p className="mb-1 text-muted">
            TradingQ&Link — the most active trading and investment community in
            India for all your market-related queries.
        </p>

        <div className="mt-4">
            <Link
            to="/"
            className="btn btn-link btn-sm"
            style={{ textDecoration: "none" }}
            aria-label="Open Trading Q and Link"
            >
            TradingQ&Link{" "}
            <i className="fa fa-long-arrow-right ms-1" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Education;
