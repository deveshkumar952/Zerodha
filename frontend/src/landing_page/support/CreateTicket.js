import React from "react";

const categories = [
  {
    title: "Account Opening",
    links: [
      "Online Account Opening",
      "Offline Account Opening",
      "Company, Partnership and HUF Account",
      "NRI Account Opening",
      "Charges at Zerodha",
      "Zerodha IDFC FIRST Bank 3-in-1 Account",
      "Getting Started",
    ],
  },
  {
    title: "Your Zerodha Account",
    links: [
      "Login Credentials",
      "Account Modification and Segment Addition",
      "DP ID and bank details",
      "Your Profile",
      "Transfer and Conversion of shares",
    ],
  },
  {
    title: "Trading & Platforms",
    links: [
      "Margin/leverage, Product and Order types",
      "Kite Web and Mobile",
      "Trading FAQs",
      "Corporate Actions",
      "Sentinel",
      "Kite API",
      "Pi and other platform",
      "Stockreports+",
      "GTT",
    ],
  },
  {
    title: "Funds",
    links: ["Adding Funds", "Fund Withdrawal", "eMandates", "Adding Bank Accounts"],
  },
  {
    title: "Console",
    links: ["Reports", "Ledger", "Portfolio", "60 Day Challenge", "IPO", "Referral Program"],
  },
  {
    title: "Coin",
    links: [
      "Understanding Mutual Funds",
      "About Coin",
      "Buying and Selling the Coin",
      "Starting an SIP",
      "Managing your Portfolio",
      "Coin App",
    ],
  },
];

function CreateTicket() {
  return (
    <div className="container py-5">
      {/* Header */}
      <h1 className="fs-4 mb-4">To create a ticket, select a relevant topic</h1>

      {/* Categories */}
      <div className="row g-4">
        {categories.map((cat, i) => (
          <div key={i} className="col-12 col-sm-6 col-md-4">
            <div className="p-2">
              <h5 className="mb-3 d-flex align-items-center gap-2">
                <i className="fa fa-plus-circle" aria-hidden="true" />
                {cat.title}
              </h5>

              <ul className="list-unstyled mb-0">
                {cat.links.map((link, j) => (
                  <li key={j} className="mb-2">
                    <a
                      href="/"
                      className="text-primary"
                      style={{ lineHeight: 1.8, textDecoration: "none" }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CreateTicket;
