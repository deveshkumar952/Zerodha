import React from "react";

const WatchList = () => {
  return (
    <div
      className="h-100 shadow-sm overflow-auto position-relative"
      style={{ flexBasis: "32%" }}
    >
      {/* Search */}
      <div className="d-flex align-items-center position-relative">
        <input
          type="text"
          placeholder="Search eg: infy, bse, nifty fut weekly, gold mcx"
          className="form-control border-0 rounded-0"
          style={{
            borderBottom: "0.4px solid rgb(235, 234, 234)",
            color: "rgba(16, 15, 15, 1)",
            padding: "15px 20px",
            fontSize: "0.9rem",
          }}
        />

        <span
          className="position-absolute end-0 me-3 small text-secondary"
        >
          9 / 50
        </span>
      </div>

      {/* List */}
      <ul className="list-unstyled pb-5 mb-0">
        {/* list items go here */}
      </ul>
    </div>
  );
};

export default WatchList;
