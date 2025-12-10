import React from "react";

function Footer() {
    return (
        <footer style={{ backgroundColor: "rgb(250,250,250)" }}>
            <div className="container py-5 border-top">
                <div className="row gy-4">

                    {/* Logo / Brand */}
                    <div className="col-12 col-md-3">
                        <img
                            src="media/images/logo.svg"
                            alt="Zerodha logo"
                            className="img-fluid mb-3"
                            style={{ maxWidth: "140px" }}
                        />
                        <p className="text-muted small mb-0">
                            © 2025 Zerodha Clone. All rights reserved.
                        </p>
                    </div>

                    {/* Company */}
                    <div className="col-6 col-md-3">
                        <h6 className="fw-bold mb-3">Company</h6>
                        <ul className="list-unstyled mb-0">
                            <li><a className="text-decoration-none text-muted small" href="#">About</a></li>
                            <li><a className="text-decoration-none text-muted small" href="#">Products</a></li>
                            <li><a className="text-decoration-none text-muted small" href="#">Pricing</a></li>
                            <li><a className="text-decoration-none text-muted small" href="#">Referral programme</a></li>
                            <li><a className="text-decoration-none text-muted small" href="#">Careers</a></li>
                            <li><a className="text-decoration-none text-muted small" href="#">Zerodha.tech</a></li>
                            <li><a className="text-decoration-none text-muted small" href="#">Press & media</a></li>
                            <li><a className="text-decoration-none text-muted small" href="#">Zerodha Cares (CSR)</a></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div className="col-6 col-md-3">
                        <h6 className="fw-bold mb-3">Support</h6>
                        <ul className="list-unstyled mb-0">
                            <li><a className="text-decoration-none text-muted small" href="#">Contact</a></li>
                            <li><a className="text-decoration-none text-muted small" href="#">Support portal</a></li>
                            <li><a className="text-decoration-none text-muted small" href="#">Z-Connect blog</a></li>
                            <li><a className="text-decoration-none text-muted small" href="#">List of charges</a></li>
                            <li><a className="text-decoration-none text-muted small" href="#">Downloads & resources</a></li>
                            <li><a className="text-decoration-none text-muted small" href="#">Zerodha.tech</a></li>
                        </ul>
                    </div>

                    {/* Account */}
                    <div className="col-6 col-md-3">
                        <h6 className="fw-bold mb-3">Account</h6>
                        <ul className="list-unstyled mb-0">
                            <li><a className="text-decoration-none text-muted small" href="#">Open an account</a></li>
                            <li><a className="text-decoration-none text-muted small" href="#">Fund transfer</a></li>
                            <li><a className="text-decoration-none text-muted small" href="#">60 day challenge</a></li>
                        </ul>
                    </div>
                </div>

                {/* Regulatory / legal text */}
                <div className="row mt-4">
                    <div className="col-12">
                        <div
                            className="p-3 text-muted small"
                            style={{ lineHeight: 1.45, maxHeight: 360, overflowY: "auto", whiteSpace: "pre-wrap" }}
                            aria-live="polite"
                        >
                            {/* long legal/regulatory copy preserved exactly (wrapped for readability) */}
                            Zerodha Broking Ltd.: Member of NSE, BSE & MCX – SEBI Registration no.: INZ000031633. CDSL/NSDL: Depository services through Zerodha Broking Ltd. – SEBI Registration no.: IN-DP-431-2019. Registered Address: Zerodha Broking Ltd., #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School, J.P. Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any complaints pertaining to securities broking please write to complaints@zerodha.com, for DP related to dp@zerodha.com. Please ensure you carefully read the Risk Disclosure Document as prescribed by SEBI | ICF.

                            Procedure to file a complaint on SEBI SCORES: Register on SCORES portal. Mandatory details for filing complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits: Effective Communication, Speedy redressal of the grievances.

                            Smart Online Dispute Resolution | Grievances Redressal Mechanism.

                            Investments in securities market are subject to market risks; read all the related documents carefully before investing.

                            Attention investors: 1) Stock brokers can accept securities as margins from clients only by way of pledge in the depository system w.e.f September 01, 2020. 2) Update your e-mail and phone number with your stock broker / depository participant and receive OTP directly from depository on your e-mail and/or mobile number to create pledge. 3) Check your securities / MF / bonds in the consolidated account statement issued by NSDL/CDSL every month.

                            India's largest broker based on networth as per NSE. NSE broker factsheet.

                            "Prevent unauthorised transactions in your account. Update your mobile numbers/email IDs with your stock brokers. Receive information of your transactions directly from Exchange on your mobile/email at the end of the day. Issued in the interest of investors. KYC is one time exercise while dealing in securities markets - once KYC is done through a SEBI registered intermediary (broker, DP, Mutual Fund etc.), you need not undergo the same process again when you approach another intermediary." Dear Investor, if you are subscribing to an IPO, there is no need to issue a cheque. Please write the Bank account number and sign the IPO application form to authorize your bank to make payment in case of allotment. In case of non allotment the funds will remain in your bank account. As a business we don't give stock tips, and have not authorized anyone to trade on behalf of others. If you find anyone claiming to be part of Zerodha and offering such services, please create a ticket here.

                            *Customers availing insurance advisory services offered by Ditto (Tacterial Consulting Private Limited | IRDAI Registered Corporate Agent (Composite) License No CA0738) will not have access to the exchange investor grievance redressal forum, SEBI SCORES/ODR, or arbitration mechanism for such products.
                        </div>
                    </div>
                </div>

                {/* bottom links (compact row) */}
                <div className="row mt-3">
                    <div className="col-12">
                        <div className="d-flex flex-wrap justify-content-center gap-3 small text-muted">
                            <a className="text-decoration-none text-muted" href="#">NSE</a>
                            <a className="text-decoration-none text-muted" href="#">BSE</a>
                            <a className="text-decoration-none text-muted" href="#">MCX</a>
                            <a className="text-decoration-none text-muted" href="#">Terms & conditions</a>
                            <a className="text-decoration-none text-muted" href="#">Policies & procedures</a>
                            <a className="text-decoration-none text-muted" href="#">Privacy policy</a>
                            <a className="text-decoration-none text-muted" href="#">Disclosure</a>
                            <a className="text-decoration-none text-muted" href="#">For investors</a>
                            <a className="text-decoration-none text-muted" href="#">Attention</a>
                            <a className="text-decoration-none text-muted" href="#">Investor charter</a>
                        </div>
                    </div>
                </div>

            </div>
        </footer>
    );
}

export default Footer;
