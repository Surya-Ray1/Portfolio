import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3 className="footer-logo">Suryakanta Ray</h3>
          <p className="footer-tagline">Building the future, one line of code at a time.</p>
        </div>
        
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul className="footer-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Connect</h4>
          <div className="footer-socials">
            <a href="https://github.com/suryaray345" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <i className="fab fa-github"></i>
            </a>
            <a href="https://linkedin.com/in/suryakanta-ray" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="mailto:suryaray345@gmail.com" aria-label="Email">
              <i className="fas fa-envelope"></i>
            </a>
            <a href="tel:+918260690620" aria-label="Phone">
              <i className="fas fa-phone"></i>
            </a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {currentYear} Suryakanta Ray. All rights reserved.</p>
        <p>Made with ❤️ using React</p>
      </div>
    </footer>
  );
};

export default Footer;
