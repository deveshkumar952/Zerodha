import React from "react";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-md navbar-light bg-white border-bottom sticky-top">
      <div className="container p-2">
        
        {/* Brand / logo */}
        <a className="navbar-brand d-flex align-items-center" href="#">
          <img
            src="media/images/logo.svg"
            alt="Zerodha logo"
            className="img-fluid"
            style={{ maxWidth: 140 }}
          />
        </a>

        {/* Toggler */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#siteNavbar"
          aria-controls="siteNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        {/* Collapsible Content */}
        <div className="collapse navbar-collapse" id="siteNavbar">
          
          {/* LEFT SIDE NAV ITEMS + SIGNUP */}
          <ul className="navbar-nav ms-auto mb-2 mb-md-0 align-items-center">

            <li className="nav-item">
              <a className="nav-link" href="#">Signup</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">About</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">Product</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">Pricing</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">Support</a>
            </li>

          </ul>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
