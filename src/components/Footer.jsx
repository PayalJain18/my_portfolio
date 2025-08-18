import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>© {new Date().getFullYear()} Crafted by Payal Jain | All rights reserved.</p>
        <div className="footer-links">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
          <a href="mailto:payall1844@gmail.com">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
