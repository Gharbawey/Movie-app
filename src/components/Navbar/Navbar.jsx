import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./Navbar.css";
import { Link, Links } from "react-router";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark custom-navbar">
      <div className="container">
        {/* Brand/Logo */}
        <Link className="navbar-brand" to={"/"}>
          <i className="bi bi-film"></i> MovieFlix
        </Link>

        {/* Mobile Toggle Button */}
        <button
          className="navbar-toggler"
          type="button"
          onClick={toggleMobileMenu}
          aria-controls="navbarNav"
          aria-expanded={isMobileMenuOpen}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Links */}
        <div
          className={`collapse navbar-collapse ${
            isMobileMenuOpen ? "show" : ""
          }`}
          id="navbarNav"
        >
          <ul className="navbar-nav ms-auto">
            {/* Home Link */}
            <li className="nav-item">
              <Link className="nav-link" to={"/"} onClick={closeMobileMenu}>
                <i className="bi bi-house-door"></i> Home
              </Link>
            </li>

            {/* Trending Dropdown */}
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                id="trendingDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <i className="bi bi-graph-up"></i> Trending
              </a>
              <ul
                className="dropdown-menu dropdown-menu-dark"
                aria-labelledby="trendingDropdown"
              >
                <li>
                  <a
                    className="dropdown-item"
                    href="#"
                    onClick={closeMobileMenu}
                  >
                    <i className="bi bi-film"></i> Movies
                  </a>
                </li>
                <li>
                  <a
                    className="dropdown-item"
                    href="#"
                    onClick={closeMobileMenu}
                  >
                    <i className="bi bi-person"></i> People
                  </a>
                </li>
                <li>
                  <a
                    className="dropdown-item"
                    href="#"
                    onClick={closeMobileMenu}
                  >
                    <i className="bi bi-tv"></i> TV Shows
                  </a>
                </li>
              </ul>
            </li>

            {/* Sign Up Button */}
            <li className="nav-item">
              <Link
                className="nav-link btn-signup"
                to={"/Signup"}
                onClick={closeMobileMenu}
              >
                <i className="bi bi-person-plus"></i> Sign Up
              </Link>
            </li>

            {/* Login Button */}
            <li className="nav-item">
              <Link
                className="nav-link btn-login"
                to={"/login"}
                onClick={closeMobileMenu}
              >
                <i className="bi bi-box-arrow-in-right"></i> Login
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
