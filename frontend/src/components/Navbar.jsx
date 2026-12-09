import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../assets/logo.png";
import { getAdminToken } from "../utils/api";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const isAdminLoggedIn = Boolean(getAdminToken());

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <img src={logo} alt="Sri Suganya Cars logo" className="navbar-logo-img" />
          <div className="navbar-logo-text">
            <span>SRI SUGANYA</span>
            <small>CARS</small>
          </div>
        </Link>

        <button
          type="button"
          className="navbar-toggle"
          aria-label="Open navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          >
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>

        <div className={`navbar-menu ${menuOpen ? "open" : ""}`}>
          <div className="navbar-menu-header">
            <Link to="/" className="navbar-logo" onClick={closeMenu}>
              <img src={logo} alt="Sri Suganya Cars logo" className="navbar-logo-img" />
              <div className="navbar-logo-text">
                <span>SRI SUGANYA</span>
                <small>CARS</small>
              </div>
            </Link>

            <button
              type="button"
              className="navbar-close"
              aria-label="Close navigation menu"
              onClick={closeMenu}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <nav className="navbar-links">
            <NavLink to="/" end onClick={closeMenu}>
              Home
            </NavLink>
            <NavLink to="/cars" onClick={closeMenu}>
              Browse Cars
            </NavLink>
            <NavLink to="/contact" onClick={closeMenu}>
              Contact
            </NavLink>
          </nav>

          <Link
            to={isAdminLoggedIn ? "/admin/dashboard" : "/admin/login"}
            className="admin-link"
            onClick={closeMenu}
          >
            {isAdminLoggedIn ? "Admin Dashboard" : "Admin Login"}
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
