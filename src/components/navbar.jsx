import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg fixed-top" style={{backgroundColor:"#334155"}}>
      <div className="container-fluid">
        <a className="navbar-brand text-white" href="#">Navbar</a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavAltMarkup"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
          <div className="navbar-nav ms-lg-auto">
            <Link className="nav-link text-white" to="/">Home</Link>
            <Link className="nav-link text-white" to="/blog">Blog</Link>
            <Link className="nav-link text-white" to="/work">Work</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;