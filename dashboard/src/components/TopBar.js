import React from "react";
import Menu from "./Menu";

function TopBar () {
return (
    
    <div className="container-fluid d-flex align-items-center shadow-sm" style={{height:"10vh",zIndex:9}}>
        <div className="d-flex align-items-center justify-content-around border-end px-3 w-25">
            <div className="d-flex align-items-center gap-2">
                <p className="mb-0 small fw-medium text-muted">NIFITY 50</p>
                <p className="mb-0 small fw-medium text-danger">100.2</p>
                <p className="mb-0 small text-secondary"></p>
            </div>
            <div className="d-flex align-items-center gap-2">
                <p className="mb-0 small fw-medium text-muted">SENSEX</p>
                <p className="mb-0 small fw-medium text-danger">100.2</p>
                <p className="mb-0 small text-secondary"></p>
            </div>
        </div>
        <div className="flex-grow-1">
            <Menu/>
        </div>
    </div>
    
);
};

export default TopBar;
