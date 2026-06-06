import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
    return (  
        <div className="container-fluid bg-light p-3">
            <div className="row align-items-center">

                <div className="col-3 d-flex align-items-center">
                    <img 
                        src="/media/images/zerodha.png" 
                        alt="Zerodha Logo" 
                        className="img-fluid me-2"
                        style={{width:"70px"}}
                    />
                    <h5 className=" m-0" style={{color:"rgb(56,126,209)"}}>Zerodha</h5>
                </div>

                <div className="col-9 d-flex justify-content-end">
                    <Link to="/signup" className="mx-3 text-decoration-none text-dark">Sign Up</Link>
                    <Link to="/about" className="mx-3 text-decoration-none text-dark">About</Link>
                    <Link to="/products" className="mx-3 text-decoration-none text-dark">Products</Link>
                    <Link to="/pricing" className="mx-3 text-decoration-none text-dark">Pricing</Link>
                    <Link to="/support" className="mx-3 text-decoration-none text-dark">Support</Link>
                    {/* <Link to="/menu" className="mx-3 text-decoration-none text-dark fw-bold fs-5">☰</Link> */}
                </div>

            </div>
        </div>
    );
}

export default Navbar;
