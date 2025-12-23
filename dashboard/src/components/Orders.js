import React, { useState, useEffect } from "react";
import axios, { all } from "axios";
import { Link } from "react-router-dom";



const Orders = () => {
  const [allOrders, setAllOrders] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3002/allOrders").then((res) => {
      // console.log(res.data);
      setAllOrders(res.data);
    });
  }, []);
  return (
    <>
    <h3 className="title">Orders ({allOrders.length})</h3>
  
        <div className="order-table">
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Quantity</th>
          <th>Price</th>
          <th>Mode</th>
        </tr>
      </thead>
  
      <tbody>
        {allOrders.map((stock, index) => {
            const dayClass = "BUY" ? "profit" : "loss";
  
          return (
            <tr key={index} >
                <td>{stock.name}</td>
                <td>{stock.qty}</td>
                <td>{stock.price.toFixed(2)}</td>
                <td className={dayClass}>{stock.mode}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  </div>
    
    <div
      className="w-100 d-flex align-items-center justify-content-center"
      style={{ height: "90vh" }}
    >
      <div className="d-flex flex-column align-items-center justify-content-center">
        <p
          className="text-muted fw-light"
          style={{
            marginTop: "6%",
            fontSize: "1rem",
          }}
        >
          You haven't placed any orders today
        </p>

        <Link
          to="/"
          className="text-decoration-none text-white"
          style={{
            background: "rgb(77, 77, 248)",
            padding: "10px 20px",
            borderRadius: "2px",
            marginTop: "2%",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = "rgb(110, 110, 253)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background = "rgb(77, 77, 248)")
          }
        >
          Get started
        </Link>
      </div>
    </div>
    </>
  );
};

export default Orders;
