import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import headerLogo from '../../assets/header_logo.png';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const getLink = (hash) => {
    return isHome ? hash : `/${hash}`;
  };

  return (
    <nav className={`navbar navbar-expand-lg navbar-dark fixed-top custom-navbar ${scrolled || !isHome ? 'navbar-scrolled' : ''}`}>
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          <div className="d-flex align-items-center">
            <div className="logo-icon me-2 header-logo"
              style={{ padding: '6px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img src={headerLogo} alt="Bloomatic Logo" style={{ height: '80px', width: 'auto' }} />
            </div>
          </div>
        </Link>
        <button 
          className="navbar-toggler" 
          type="button" 
          onClick={toggleMenu}
          aria-controls="navbarNav" 
          aria-expanded={isOpen} 
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`} id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><a href={getLink("#about")} className="nav-link btn btn-link">About</a></li>
            <li className="nav-item"><Link to="/services" className={`nav-link btn btn-link ${location.pathname === '/services' ? 'active' : ''}`}>Services</Link></li>
            <li className="nav-item"><a href={getLink("#features")} className="nav-link btn btn-link">Features</a></li>
            <li className="nav-item"><a href={getLink("#innovation")} className="nav-link btn btn-link">Innovation</a></li>
            <li className="nav-item"><a href={getLink("#contact")} className="nav-link btn btn-link">Contact</a></li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;
