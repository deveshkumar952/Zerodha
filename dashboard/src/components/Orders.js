import React from "react";
import { Link } from "react-router-dom";

const Orders = () => {
  return (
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
  );
};

export default Orders;
