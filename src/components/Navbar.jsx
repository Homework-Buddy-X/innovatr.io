import '../assets/css/navbar.css';
import logo from '../assets/images/logo.svg';
import { NavLink } from 'react-router-dom';
import { useState, useEffect } from 'react'; // Add useEffect to imports

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Add useEffect to close menu on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };

    // Add scroll event listener
    window.addEventListener('scroll', handleScroll);

    // Cleanup: remove event listener when component unmounts
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isMobileMenuOpen]); // Dependency array includes isMobileMenuOpen

  return (
    <nav className="navbar">
      <div className="logo-wrapper">
        <NavLink to="/home">
          <img src={logo} alt="Logo" />
        </NavLink>
      </div>
      
      {/* Desktop Navigation */}
      <div className="nav-links">
        <NavLink 
          to="/about" 
          className={({ isActive }) => `bai ${isActive ? 'active-link' : ''}`}
        >
          about
        </NavLink>
        <NavLink 
          to="/tokenization" 
          className={({ isActive }) => `bai ${isActive ? 'active-link' : ''}`}
        >
          tokenization
        </NavLink>
        <a className='bai' href="https://innovatr.gitbook.io/" target="_blank" rel="noopener noreferrer">docs</a>

        <NavLink 
          to="/roadmap" 
          className={({ isActive }) => `bai ${isActive ? 'active-link' : ''}`}
        >
          roadmap
        </NavLink>
  
        <NavLink 
          to="/contact" 
          className={({ isActive }) => `bai ${isActive ? 'active-link' : ''}`}
        >
          contact
        </NavLink>
      </div>

      {/* Mobile Menu Toggle */}
      <div className={`menu ${isMobileMenuOpen ? 'open' : ''}`} onClick={toggleMenu}>
        <span className="line top-line"></span>
        <span className="line middle-line"></span>
        <span className="line bottom-line"></span>
      </div>

      {/* Mobile Navigation */}
      <div className={`mobile-menu  ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-content">
          <div className="mobile-nav-links">
            <NavLink 
              to="/about" 
              className={({ isActive }) => `mobile-link ${isActive ? 'active-link' : ''}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              about
            </NavLink>
            <NavLink 
              to="/tokenization" 
              className={({ isActive }) => `mobile-link ${isActive ? 'active-link' : ''}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              tokenization
            </NavLink>

            <a className='bai mobile-link' href="https://innovatr.gitbook.io/" target="_blank" rel="noopener noreferrer">docs</a>
            <NavLink 
              to="/roadmap" 
              className={({ isActive }) => `mobile-link ${isActive ? 'active-link' : ''}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              roadmap
            </NavLink>
            <NavLink 
              to="/contact" 
              className={({ isActive }) => `mobile-link ${isActive ? 'active-link' : ''}`}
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