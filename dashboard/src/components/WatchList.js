import React, { useState, useContext } from "react";

import GeneralContext from "./GeneralContext";

import { Tooltip, Grow } from "@mui/material";

import {
  BarChartOutlined,
  KeyboardArrowDown,
  KeyboardArrowUp,
  MoreHoriz,
} from "@mui/icons-material";

import { watchlist } from "../data/data";
import { DoughnutChart } from "./DoughnoutChart";

const labels = watchlist.map((subArray) => subArray["name"]);


const WatchList = () => {
  const data = {
    labels,
    datasets: [
      {
        label: "Price",
        data: watchlist.map((stock) => stock.price),
        backgroundColor: [
          "rgba(255, 99, 132, 0.5)",
          "rgba(54, 162, 235, 0.5)",
          "rgba(255, 206, 86, 0.5)",
          "rgba(75, 192, 192, 0.5)",
          "rgba(153, 102, 255, 0.5)",
          "rgba(255, 159, 64, 0.5)",
        ],
        borderColor: [
          "rgba(255, 99, 132, 1)",
          "rgba(54, 162, 235, 1)",
          "rgba(255, 206, 86, 1)",
          "rgba(75, 192, 192, 1)",
          "rgba(153, 102, 255, 1)",
          "rgba(255, 159, 64, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };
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
            padding: "15px 20px",
            fontSize: "0.9rem",
          }}
        />

        <span className="position-absolute end-0 me-3 small text-secondary">
          {watchlist.length} / 50
        </span>
      </div>

      {/* Watchlist */}
      <ul className="list-unstyled mb-0 pb-5">
        {watchlist.map((stock, index) => (
          <WatchListItem stock={stock} key={index} />
        ))}
      </ul>
      <DoughnutChart data={data} />
    </div>
  );
};

export default WatchList;

/* ---------------- WatchList Item ---------------- */

const WatchListItem = ({ stock }) => {
  const [showWatchlistActions, setShowWatchlistActions] = useState(false);

  return (
    <li
      className="px-3 py-2 border-bottom"
      onMouseEnter={() => setShowWatchlistActions(true)}
      onMouseLeave={() => setShowWatchlistActions(false)}
    >
      <div className="d-flex justify-content-between align-items-center">
        <p
          className={`mb-0 fw-medium ${
            stock.isDown ? "text-danger" : "text-success"
          }`}
        >
          {stock.name}
        </p>

        <div className="d-flex align-items-center gap-2">
          <span className="small">{stock.percent}</span>

          {stock.isDown ? (
            <KeyboardArrowDown className="text-danger" />
          ) : (
            <KeyboardArrowUp className="text-success" />
          )}

          <span className="fw-medium">{stock.price}</span>
        </div>
      </div>

      {showWatchlistActions && <WatchListActions uid={stock.name} />}
    </li>
  );
};

/* ---------------- WatchList Actions ---------------- */

const WatchListActions = ({ uid }) => {
  const generalContext = useContext(GeneralContext);

  const handleBuyClick = () => {
    generalContext.openBuyWindow(uid);
  };
  return (
    <div className="mt-2 d-flex gap-2">
      <Tooltip
        title="Buy (B)"
        placement="top"
        arrow
        TransitionComponent={Grow}
        onClick={handleBuyClick}
      >
        <button className="btn btn-sm btn-success">Buy</button>
      </Tooltip>

      <Tooltip
        title="Sell (S)"
        placement="top"
        arrow
        TransitionComponent={Grow}
      >
        <button className="btn btn-sm btn-danger">Sell</button>
      </Tooltip>

      <Tooltip
        title="Analytics (A)"
        placement="top"
        arrow
        TransitionComponent={Grow}
      >
        <button className="btn btn-sm btn-light">
          <BarChartOutlined fontSize="small" />
        </button>
      </Tooltip>

      <Tooltip title="More" placement="top" arrow TransitionComponent={Grow}>
        <button className="btn btn-sm btn-light">
          <MoreHoriz fontSize="small" />
        </button>
      </Tooltip>
    </div>
  );
};
