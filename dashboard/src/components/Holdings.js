import React, { useState, useEffect } from "react";
import axios from "axios";
import VerticalGraph from './VerticalGraph';

const Holdings = () => {
  const [allHoldings, setAllHoldings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHoldings = async () => {
      try {
        const res = await axios.get("http://localhost:3002/allHoldings");
        setAllHoldings(res.data || []);
      } catch (err) {
        console.error("Error fetching holdings", err);
        setError("Failed to load holdings.");
      } finally {
        setLoading(false);
      }
    };

    fetchHoldings();
  }, []);

  const labels = allHoldings.map((stock) => stock.name);

  const data = {
    labels,
    datasets: [
      {
        label: "Stock Price",
        data: allHoldings.map((stock) => Number(stock.price ?? 0)),
        backgroundColor: "rgba(255, 99, 132, 0.5)",
      },
    ],
  };

  if (loading) {
    return <p>Loading holdings...</p>;
  }

  if (error) {
    return <p className="error-text">{error}</p>;
  }

  // Optional: compute totals from data instead of hard-coding
  const totalInvestment = allHoldings.reduce(
    (sum, stock) => sum + Number(stock.avg ?? 0) * Number(stock.qty ?? 0),
    0
  );
  const currentValue = allHoldings.reduce(
    (sum, stock) => sum + Number(stock.price ?? 0) * Number(stock.qty ?? 0),
    0
  );
  const pnl = currentValue - totalInvestment;
  const pnlPercent = totalInvestment
    ? (pnl / totalInvestment) * 100
    : 0;

  return (
    <>
      <h3 className="title">Holdings ({allHoldings.length})</h3>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg. cost</th>
              <th>LTP</th>
              <th>Cur. val</th>
              <th>P&amp;L</th>
              <th>Net chg.</th>
              <th>Day chg.</th>
            </tr>
          </thead>
          <tbody>
            {allHoldings.map((stock) => {
              const qty = Number(stock.qty ?? 0);
              const avg = Number(stock.avg ?? 0);
              const price = Number(stock.price ?? 0);
              const curValue = price * qty;
              const profitValue = curValue - avg * qty;
              const isProfit = profitValue >= 0;
              const profClass = isProfit ? "profit" : "loss";
              const dayClass = stock.isLoss ? "loss" : "profit";

              return (
                <tr key={stock.id || stock.name}>
                  <td>{stock.name}</td>
                  <td>{qty}</td>
                  <td>{avg.toFixed(2)}</td>
                  <td>{price.toFixed(2)}</td>
                  <td>{curValue.toFixed(2)}</td>
                  <td className={profClass}>{profitValue.toFixed(2)}</td>
                  <td className={profClass}>{stock.net}</td>
                  <td className={dayClass}>{stock.day}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="row">
        <div className="col">
          <h5>
            {totalInvestment.toFixed(2)}
          </h5>
          <p>Total investment</p>
        </div>
        <div className="col">
          <h5>
            {currentValue.toFixed(2)}
          </h5>
          <p>Current value</p>
        </div>
        <div className="col">
          <h5>
            {pnl.toFixed(2)} ({pnlPercent.toFixed(2)}%)
          </h5>
          <p>P&amp;L</p>
        </div>
      </div>
      <VerticalGraph data={data} />
    </>
  );
};

export default Holdings;
