import "../assets/css/navbar.css";
import logo from "../assets/images/logo.svg";
import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isMobileMenuOpen]);

  return (
    <nav className="navbar">
      <div className="logo-wrapper">
        <NavLink to="/home">
          <img src={logo} alt="Logo" />
        </NavLink>
      </div>

      <div className="nav-links">
        <NavLink
          to="/about"
          className={({ isActive }) => `bai ${isActive ? "active-link" : ""}`}
        >
          about
        </NavLink>
        <NavLink
          to="/tokenization"
          className={({ isActive }) => `bai ${isActive ? "active-link" : ""}`}
        >
          tokenization
        </NavLink>
        <a
          className="bai"
          href="https://innovatr.gitbook.io/"
          target="_blank"
          rel="noopener noreferrer"
        >
          docs
        </a>

        <NavLink
          to="/roadmap"
          className={({ isActive }) => `bai ${isActive ? "active-link" : ""}`}
        >
          roadmap
        </NavLink>

        <NavLink
          to="/contact"
          className={({ isActive }) => `bai ${isActive ? "active-link" : ""}`}
        >
          contact
        </NavLink>
      </div>

      <div
        className={`menu ${isMobileMenuOpen ? "open" : ""}`}
        onClick={toggleMenu}
      >
        <span className="line top-line"></span>
        <span className="line middle-line"></span>
        <span className="line bottom-line"></span>
      </div>

      <div className={`mobile-menu  ${isMobileMenuOpen ? "open" : ""}`}>
        <div className="mobile-menu-content">
          <div className="mobile-nav-links">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `mobile-link ${isActive ? "active-link" : ""}`
              }
              onClick={() => setIsMobileMenuOpen(false)}
            >
              home
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `mobile-link ${isActive ? "active-link" : ""}`
              }
              onClick={() => setIsMobileMenuOpen(false)}
            >
              about
            </NavLink>
            <NavLink
              to="/tokenization"
              className={({ isActive }) =>
                `mobile-link ${isActive ? "active-link" : ""}`
              }
              onClick={() => setIsMobileMenuOpen(false)}
            >
              tokenization
            </NavLink>

            <a
              className="bai mobile-link"
              href="https://innovatr.gitbook.io/"
              target="_blank"
              rel="noopener noreferrer"
            >
              docs
            </a>
            <NavLink
              to="/roadmap"
              className={({ isActive }) =>
                `mobile-link ${isActive ? "active-link" : ""}`
              }
              onClick={() => setIsMobileMenuOpen(false)}
            >
              roadmap
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `mobile-link ${isActive ? "active-link" : ""}`
              }
              onClick={() => setIsMobileMenuOpen(false)}
            >
              contact
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
