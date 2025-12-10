import React from "react";

function Hero() {
return (
    <div className="container my-5">
    <div className="row justify-content-center">
        <div className="col-12 col-md-10 text-center">
        <img
            src="media/images/homeHero.png"
            alt="Hero"
            className="img-fluid mb-4"
        />


        <h1 className="display-5 fs-2 fw-bold">Invest in everything</h1>

        <p className="lead mb-4 fs-5 ">
            Online platform to invest in stocks, derivatives, mutual funds,
            ETFs, bonds, and more.
        </p>

        <div className="d-grid gap-2 d-md-flex justify-content-md-center">
            <button className="btn btn-primary btn-lg px-4">
            Signup Now
            </button>
        </div>
        </div>
    </div>
    </div>
);
}

export default Hero;
