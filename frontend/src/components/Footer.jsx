import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-brand">
            <h3 className="footer-logo">AYAN ADHIKARY</h3>
            <p className="footer-tagline">Software Developer & Tech Enthusiast</p>
          </div>

          <div className="footer-links">
            <div className="footer-section">
              <h4 className="footer-title">Quick Links</h4>
              <ul className="footer-list">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/projects">Projects</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>

            <div className="footer-section">
              <h4 className="footer-title">Contact</h4>
              <ul className="footer-list">
                <li>Kolkata, India</li>
                <li>adhikaryayan000@gmail.com</li>
                <li>+91 9330986434</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {new Date().getFullYear()} Ayan Adhikary. All rights reserved.
          </p>
          <p className="footer-made">
            Made with <Heart size={16} className="heart-icon" /> using React & Spring Boot
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
