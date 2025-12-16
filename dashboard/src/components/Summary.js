import React from "react";

const Summary = () => {
  return (
    <>
      {/* Username */}
      <div className="mb-4">
        <h6
          className="fw-normal text-secondary"
          style={{ fontSize: "1.5rem" }}
        >
          Hi, User!
        </h6>

        <hr
          className="border-0"
          style={{
            height: "1px",
            backgroundColor: "#d1d1d1",
            marginBottom: "5%",
          }}
        />
      </div>

      {/* Equity Section */}
      <div className="pb-3">
        <div className="d-flex align-items-center mb-3">
          <p
            className="mb-0 fw-light"
            style={{ fontSize: "1.2rem" }}
          >
            Equity
          </p>
        </div>

        <div
          className="d-flex align-items-center justify-content-evenly"
          style={{ width: "50%" }}
        >
          {/* First */}
          <div>
            <h3
              className="fw-light text-dark"
              style={{ fontSize: "2.5rem" }}
            >
              3.74k
            </h3>
            <p className="small text-muted mb-0">
              Margin available
            </p>
          </div>

          {/* Divider */}
          <div
            className="vr"
            style={{ height: "70px" }}
          />

          {/* Second */}
          <div>
            <p className="small text-muted mb-2 text-nowrap">
              Margins used
              <span className="ms-2 text-secondary">0</span>
            </p>
            <p className="small text-muted mb-0 text-nowrap">
              Opening balance
              <span className="ms-2 text-secondary">3.74k</span>
            </p>
          </div>
        </div>

        <hr
          className="border-0 mt-4"
          style={{
            height: "1px",
            backgroundColor: "#d1d1d1",
          }}
        />
      </div>

      {/* Holdings Section */}
      <div className="pb-3">
        <div className="d-flex align-items-center mb-3">
          <p
            className="mb-0 fw-light"
            style={{ fontSize: "1.2rem" }}
          >
            Holdings (13)
          </p>
        </div>

        <div
          className="d-flex align-items-center justify-content-evenly"
          style={{ width: "50%" }}
        >
          {/* First */}
          <div>
            <h3
              className="fw-light text-success"
              style={{ fontSize: "2.5rem" }}
            >
              1.55k{" "}
              <small
                className="fw-light"
                style={{ fontSize: "0.8rem" }}
              >
                +5.20%
              </small>
            </h3>
            <p className="small text-muted mb-0">
              P&amp;L
            </p>
          </div>

          {/* Divider */}
          <div
            className="vr"
            style={{ height: "70px" }}
          />

          {/* Second */}
          <div>
            <p className="small text-muted mb-2 text-nowrap">
              Current Value
              <span className="ms-2 text-secondary">31.43k</span>
            </p>
            <p className="small text-muted mb-0 text-nowrap">
              Investment
              <span className="ms-2 text-secondary">29.88k</span>
            </p>
          </div>
        </div>

        <hr
          className="border-0 mt-4"
          style={{
            height: "1px",
            backgroundColor: "#d1d1d1",
          }}
        />
      </div>
    </>
  );
};

export default Summary;
