import React from 'react';
import { FiLinkedin, FiGithub, FiInstagram, FiMessageCircle } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-line"></div>
      
      <div className="footer-container">
        <div className="footer-left">
          <h3 className="footer-name">Angelin Hanna Shibu</h3>
          <p className="footer-title">Computer Science Engineer &bull; Developer</p>
        </div>
        
        <div className="footer-social">
          <a href="https://www.linkedin.com/in/angelin-hanna-shibu-414625315" target="_blank" rel="noreferrer" className="social-link">
            <FiLinkedin />
          </a>
          <a href="https://github.com/angelinhanna" target="_blank" rel="noreferrer" className="social-link">
            <FiGithub />
          </a>
          <a href="https://www.instagram.com/_angel.z__" target="_blank" rel="noreferrer" className="social-link">
            <FiInstagram />
          </a>
          <a href="https://www.t.me/angelinangelz" target="_blank" rel="noreferrer" className="social-link">
            <FiMessageCircle />
          </a>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2026 Angelin Hanna Shibu. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
