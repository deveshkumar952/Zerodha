import React from "react";
import { Route, Routes } from "react-router-dom";

import Apps from "./Apps";
import Funds from "./Funds";
import Holdings from "./Holdings";

import Orders from "./Orders";
import Positions from "./Positions";
import Summary from "./Summary";
import WatchList from "./WatchList";
import { GeneralContextProvider } from "./GeneralContext";


const Dashboard = () => {
  return (
    <div
      className="container-fluid d-flex align-items-center"
      style={{ height: "90vh" }}
    >
      <GeneralContextProvider>
        <WatchList />
      </GeneralContextProvider>

      <div
        className="h-100 overflow-auto"
        style={{
          flexBasis: "68%",
          padding: "3% 2%",
        }}
      >
        <Routes>
          <Route path="/" element={<Summary />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/holdings" element={<Holdings />} />
          <Route path="/positions" element={<Positions />} />
          <Route path="/funds" element={<Funds />} />
          <Route path="/apps" element={<Apps />} />
        </Routes>
      </div>
    </div>
  );
};

export default Dashboard;
