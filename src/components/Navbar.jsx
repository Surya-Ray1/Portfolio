import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <a href="#home" className="navbar-logo" onClick={closeMobileMenu}>
          &lt;SuryakantaRay /&gt;
        </a>
        
        <div className={`navbar-menu ${isMobileMenuOpen ? 'active' : ''}`}>
          <a href="#home" className="navbar-link" onClick={closeMobileMenu}>Home</a>
          <a href="#about" className="navbar-link" onClick={closeMobileMenu}>About</a>
          <a href="#skills" className="navbar-link" onClick={closeMobileMenu}>Skills</a>
          <a href="#projects" className="navbar-link" onClick={closeMobileMenu}>Projects</a>
          <a href="#contact" className="navbar-link" onClick={closeMobileMenu}>Contact</a>
          <a href="/offcampusssss.pdf" download className="navbar-resume" onClick={closeMobileMenu}>
            Resume <i className="fas fa-download"></i>
          </a>
        </div>
        
        <button 
          className={`mobile-menu-btn ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
