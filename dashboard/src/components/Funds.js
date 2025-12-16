import React from "react";
import { Link } from "react-router-dom";

const Funds = () => {
  return (
    <>
      {/* Top action bar */}
      <div className="d-flex align-items-center justify-content-end w-100 mb-4">
        <p className="small text-muted mb-0 me-2">
          Instant, zero-cost fund transfers with UPI
        </p>

        <Link
          className="text-decoration-none text-white me-1"
          style={{
            background: "#4caf50",
            padding: "10px 20px",
            borderRadius: "2px",
          }}
        >
          Add funds
        </Link>

        <Link
          className="text-decoration-none text-white ms-1"
          style={{
            background: "#4184f3",
            padding: "10px 20px",
            borderRadius: "2px",
          }}
        >
          Withdraw
        </Link>
      </div>

      {/* Main row */}
      <div
        className="d-flex align-items-start justify-content-evenly w-100"
        style={{ marginTop: "5%" }}
      >
        {/* Equity column */}
        <div style={{ flexBasis: "48%" }}>
          <div className="d-flex align-items-center mb-3">
            <p
              className="mb-0 fw-light"
              style={{ fontSize: "1.2rem" }}
            >
              Equity
            </p>
          </div>

          <div
            className="border"
            style={{ padding: "5% 8%" }}
          >
            {/* Data rows */}
            {[
              ["Available margin", "4,043.10", true],
              ["Used margin", "3,757.30"],
              ["Available cash", "4,043.10"],
            ].map(([label, value, highlight], idx) => (
              <div
                key={idx}
                className="d-flex justify-content-between mb-3"
              >
                <p className="mb-0 text-muted">{label}</p>
                <p
                  className={`mb-0 ${
                    highlight ? "text-primary" : ""
                  }`}
                  style={{ fontSize: "1.5rem", color: "#313131" }}
                >
                  {value}
                </p>
              </div>
            ))}

            <hr
              style={{
                border: "none",
                height: "0.5px",
                background: "#d1d1d1",
                marginBottom: "5%",
              }}
            />

            {[
              ["Opening Balance", "4,043.10"],
              ["Opening Balance", "3736.40"],
              ["Payin", "4064.00"],
              ["SPAN", "0.00"],
              ["Delivery margin", "0.00"],
              ["Exposure", "0.00"],
              ["Options premium", "0.00"],
            ].map(([label, value], idx) => (
              <div
                key={idx}
                className="d-flex justify-content-between mb-3"
              >
                <p className="mb-0 text-muted">{label}</p>
                <p className="mb-0">{value}</p>
              </div>
            ))}

            <hr
              style={{
                border: "none",
                height: "0.5px",
                background: "#d1d1d1",
                marginBottom: "5%",
              }}
            />

            {[
              ["Collateral (Liquid funds)", "0.00"],
              ["Collateral (Equity)", "0.00"],
              ["Total Collateral", "0.00"],
            ].map(([label, value], idx) => (
              <div
                key={idx}
                className="d-flex justify-content-between mb-3"
              >
                <p className="mb-0 text-muted">{label}</p>
                <p className="mb-0">{value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Commodity column */}
        <div style={{ flexBasis: "48%" }}>
          <div
            className="text-center"
            style={{ padding: "2% 8%" }}
          >
            <p className="text-muted mb-4">
              You don't have a commodity account
            </p>

            <Link
              className="text-decoration-none text-white"
              style={{
                background: "#4184f3",
                padding: "10px 20px",
                borderRadius: "2px",
              }}
            >
              Open Account
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Funds;
