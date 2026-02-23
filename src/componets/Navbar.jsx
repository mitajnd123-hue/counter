import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav style={{padding: "1rem", background: "#333"}}>
            <Link to="/" style={{color: "white", marginRight: "1rem"}}>Home</Link>
            <Link to="/about" style={{color: "white", marginRight: "1rem"}}>About</Link>
            <Link to="/counter" style={{color: "white", marginRight: "1rem"}}>Counter</Link>
            <Link to="/login" style={{color: "white"}}>Login</Link>
        </nav>
    );
}

export default Navbar;