import React, { useState } from "react";
import { Link } from "react-router-dom";

function Menu() {
  const [selectedMenu, setSelectedMenu] = useState(0);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const handleMenuClick = (index) => {
    setSelectedMenu(index);
  };
  const handleProfileClick = (index) => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };
  const menuClass = "mb-0 small fw-normal text-secondary";
  const activeMenuClass = "mb-0 small fw-normal text-warning";
  return (
    <div className="d-flex align-items-center justify-content-between px-3">
      <img src="logo.png" alt="logo" style={{ width: "50px" }} />
      <div className="d-flex align-items-center gap-4">
        <ul className="d-flex align-items-center list-unstyled mb-0">
          <li className="me-4">
            <Link
              style={{ textDecoration: "none" }}
              to="/"
              onClick={() => handleMenuClick(0)}
            >
              <p className={selectedMenu === 0 ? activeMenuClass : menuClass}>
                Dashboard
              </p>
            </Link>
          </li>
          <li className="me-4">
            <Link
              style={{ textDecoration: "none" }}
              to="/orders"
              onClick={() => handleMenuClick(1)}
            >
              <p className={selectedMenu === 1 ? activeMenuClass : menuClass}>
                Orders
              </p>
            </Link>
          </li>
          <li className="me-4">
            <Link
              style={{ textDecoration: "none" }}
              to="/holdings"
              onClick={() => handleMenuClick(2)}
            >
              <p className={selectedMenu === 2 ? activeMenuClass : menuClass}>
                Holdings
              </p>
            </Link>
          </li>
          <li className="me-4">
            <Link
              style={{ textDecoration: "none" }}
              to="/positions"
              onClick={() => handleMenuClick(3)}
            >
              <p className={selectedMenu === 3 ? activeMenuClass : menuClass}>
                Positions
              </p>
            </Link>
          </li>
          <li className="me-4">
            <Link
              style={{ textDecoration: "none" }}
              to="/funds"
              onClick={() => handleMenuClick(4)}
            >
              <p className={selectedMenu === 4 ? activeMenuClass : menuClass}>
                Funds
              </p>
            </Link>
          </li>
          <li className="me-4">
            <Link
              style={{ textDecoration: "none" }}
              to="/apps"
              onClick={() => handleMenuClick(5)}
            >
              <p className={selectedMenu === 5 ? activeMenuClass : menuClass}>
                Apps
              </p>
            </Link>
          </li>
        </ul>
        <div className="vr" style={{ height: "30px" }}></div>
        <div
          className="d-flex align-items-center ms-3"
          role="button"
          onClick={handleProfileClick}
        >
          <div
            className="rounded-circle d-flex align-items-center justify-content-center me-2"
            style={{
              width: "30px",
              height: "30px",
              fontSize: "0.7rem",
              color: "rgb(221, 139, 221)",
              backgroundColor: "rgb(252, 229, 252)",
            }}
          >
            ZU
          </div>
          <p className="mb-0 small fw-light text-secondary">USERID</p>
        </div>
      </div>
    </div>
  );
}

export default Menu;
