import React from "react";

function Awards() {
return (
    <div className="container my-5">
    <div className="row align-items-center">
        {/* IMAGE COLUMN */}
        <div className="col-12 col-md-6 text-center text-md-start mb-4 mb-md-0">
        <img
            src="media/images/largestBroker.svg"
            alt="Largest Broker"
            className="img-fluid"
        />
        </div>

        {/* TEXT COLUMN */}
        <div className="col-12 col-md-6">
        <h1 className="h3 h-md-1">Largest stock broker in India</h1>

        <p className="mb-4">
            2+ million Zerodha clients contribute to over 15% of all retail
            order volumes in India daily by trading and investing in:
        </p>

        <div className="row">
            <div className="col-12 col-sm-6">
            <ul className="list-unstyled">
                <li>
                <p>Futures and Options</p>
                </li>
                <li>
                <p>Commodity derivatives</p>
                </li>
                <li>
                <p>Currency derivatives</p>
                </li>
            </ul>
            </div>

            <div className="col-12 col-sm-6">
            <ul className="list-unstyled">
                <li>
                <p>Stocks &amp; IPOs</p>
                </li>
                <li>
                <p>Direct mutual funds</p>
                </li>
                <li>
                <p>Bonds and Govt. Securities</p>
                </li>
            </ul>
            </div>
        </div>

        <img
            src="media/images/pressLogos.png"
            alt="Press Logos"
            className="img-fluid mt-3"
        />
        </div>
    </div>
    </div>
);
}

export default Awards;
