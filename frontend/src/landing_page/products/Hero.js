import React from 'react';

function Hero() {
    return ( 
        <div className='container py-5'>
            <div className='text-center mt-5 p-3'>
            <h1 className='fw-bold'>Zerodha Products</h1>
            <h3 className='text-muted mb-3 fs-4'>Sleek, modern, and intuitive trading platforms</h3>
            <p className='mt-3'>
                Check out our{" "}
                <a href="/" className="ms-1">
                    investment offerings  
                    <i className="fa fa-long-arrow-right ms-1" aria-hidden="true"></i>
                </a>
            </p>
            </div>
        </div>
    );
}

export default Hero;
