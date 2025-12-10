import React from "react";
import { Link } from "react-router-dom";
function Footer() {
  return (
    <footer style={{ backgroundColor: "rgb(250,250,250)" }}>
      <div className="container py-5 border-top">
        <div className="row gy-4">
          {/* Logo / Brand */}
          <div className="col-12 col-md-3">
            <Link to="/">
              {" "}
              <img
                src="media/images/logo.svg"
                alt="Zerodha logo"
                className="img-fluid mb-3"
                style={{ maxWidth: "140px" }}
              />
            </Link>
            <p className="text-muted small mb-0">
              © 2025 Zerodha Clone. All rights reserved.
            </p>
          </div>

          {/* Company */}
          <div className="col-6 col-md-3">
            <h6 className="fw-bold mb-3">Company</h6>
            <ul className="list-unstyled mb-0">
              <li>
                <Link
                  className="text-decoration-none text-muted small"
                  to="/about"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  className="text-decoration-none text-muted small"
                  to="/product"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  className="text-decoration-none text-muted small"
                  to="/pricing"
                >
                  Pricing
                </Link>
              </li>
              <li>
                <Link className="text-decoration-none text-muted small" to="/">
                  Referral programme
                </Link>
              </li>
              <li>
                <Link className="text-decoration-none text-muted small" to="/">
                  Careers
                </Link>
              </li>
              <li>
                <Link className="text-decoration-none text-muted small" to="/">
                  Zerodha.tech
                </Link>
              </li>
              <li>
                <Link className="text-decoration-none text-muted small" to="/">
                  Press & media
                </Link>
              </li>
              <li>
                <Link className="text-decoration-none text-muted small" to="/">
                  Zerodha Cares (CSR)
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="col-6 col-md-3">
            <h6 className="fw-bold mb-3">Support</h6>
            <ul className="list-unstyled mb-0">
              <li>
                <Link className="text-decoration-none text-muted small" to="/">
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  className="text-decoration-none text-muted small"
                  to="/support"
                >
                  Support portal
                </Link>
              </li>
              <li>
                <Link className="text-decoration-none text-muted small" to="/">
                  Z-Connect blog
                </Link>
              </li>
              <li>
                <Link className="text-decoration-none text-muted small" to="/">
                  List of charges
                </Link>
              </li>
              <li>
                <Link className="text-decoration-none text-muted small" to="/">
                  Downloads & resources
                </Link>
              </li>
              <li>
                <Link className="text-decoration-none text-muted small" to="/">
                  Zerodha.tech
                </Link>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div className="col-6 col-md-3">
            <h6 className="fw-bold mb-3">Account</h6>
            <ul className="list-unstyled mb-0">
              <li>
                <Link className="text-decoration-none text-muted small" to="/">
                  Open an account
                </Link>
              </li>
              <li>
                <Link className="text-decoration-none text-muted small" to="/">
                  Fund transfer
                </Link>
              </li>
              <li>
                <Link className="text-decoration-none text-muted small" to="/">
                  60 day challenge
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Regulatory / legal text */}
        <div className="row mt-4">
          <div className="col-12">
            <div
              className="p-3 text-muted small"
              style={{
                lineHeight: 1.45,
                maxHeight: 360,
                overflowY: "auto",
                whiteSpace: "pre-wrap",
              }}
              aria-live="polite"
            >
              {/* long legal/regulatory copy preserved exactly (wrapped for readability) */}
              Zerodha Broking Ltd.: Member of NSE, BSE & MCX – SEBI Registration
              no.: INZ000031633. CDSL/NSDL: Depository services through Zerodha
              Broking Ltd. – SEBI Registration no.: IN-DP-431-2019. Registered
              Address: Zerodha Broking Ltd., #153/154, 4th Cross, Dollars
              Colony, Opp. Clarence Public School, J.P. Nagar 4th Phase,
              Bengaluru - 560078, Karnataka, India. For any complaints
              pertaining to securities broking please write to
              complaints@zerodha.com, for DP related to dp@zerodha.com. Please
              ensure you carefully read the Risk Disclosure Document as
              prescribed by SEBI | ICF. Procedure to file Link complaint on SEBI
              SCORES: Register on SCORES portal. Mandatory details for filing
              complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail
              ID. Benefits: Effective Communication, Speedy redressal of the
              grievances. Smart Online Dispute Resolution | Grievances Redressal
              Mechanism. Investments in securities market are subject to market
              risks; read all the related documents carefully before investing.
              Attention investors: 1) Stock brokers can accept securities as
              margins from clients only by way of pledge in the depository
              system w.e.f September 01, 2020. 2) Update your e-mail and phone
              number with your stock broker / depository participant and receive
              OTP directly from depository on your e-mail and/or mobile number
              to create pledge. 3) Check your securities / MF / bonds in the
              consolidated account statement issued by NSDL/CDSL every month.
              India's largest broker based on networth as per NSE. NSE broker
              factsheet. "Prevent unauthorised transactions in your account.
              Update your mobile numbers/email IDs with your stock brokers.
              Receive information of your transactions directly from Exchange on
              your mobile/email at the end of the day. Issued in the interest of
              investors. KYC is one time exercise while dealing in securities
              markets - once KYC is done through Link SEBI registered
              intermediary (broker, DP, Mutual Fund etc.), you need not undergo
              the same process again when you approach another intermediary."
              Dear Investor, if you are subscribing to an IPO, there is no need
              to issue Link cheque. Please write the Bank account number and
              sign the IPO application form to authorize your bank to make
              payment in case of allotment. In case of non allotment the funds
              will remain in your bank account. As Link business we don't give
              stock tips, and have not authorized anyone to trade on behalf of
              others. If you find anyone claiming to be part of Zerodha and
              offering such services, please create Link ticket here. *Customers
              availing insurance advisory services offered by Ditto (Tacterial
              Consulting Private Limited | IRDAI Registered Corporate Agent
              (Composite) License No CA0738) will not have access to the
              exchange investor grievance redressal forum, SEBI SCORES/ODR, or
              arbitration mechanism for such products.
            </div>
          </div>
        </div>

        {/* bottom links (compact row) */}
        <div className="row mt-3">
          <div className="col-12">
            <div className="d-flex flex-wrap justify-content-center gap-3 small text-muted">
              <Link className="text-decoration-none text-muted" to="/">
                NSE
              </Link>
              <Link className="text-decoration-none text-muted" to="/">
                BSE
              </Link>
              <Link className="text-decoration-none text-muted" to="/">
                MCX
              </Link>
              <Link className="text-decoration-none text-muted" to="/">
                Terms & conditions
              </Link>
              <Link className="text-decoration-none text-muted" to="/">
                Policies & procedures
              </Link>
              <Link className="text-decoration-none text-muted" to="/">
                Privacy policy
              </Link>
              <Link className="text-decoration-none text-muted" to="/">
                Disclosure
              </Link>
              <Link className="text-decoration-none text-muted" to="/">
                For investors
              </Link>
              <Link className="text-decoration-none text-muted" to="/">
                Attention
              </Link>
              <Link className="text-decoration-none text-muted" to="/">
                Investor charter
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
