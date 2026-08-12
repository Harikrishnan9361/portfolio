import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUp, Code2, Heart } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-container glass-panel">
      <div className="container footer-content">
        {/* Brand Column */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <div className="brand-logo-box">
              <span className="brand-initials">HV</span>
            </div>
            <span className="brand-name">Harikrishnan V</span>
          </Link>
          <p className="footer-tagline">
            Full Stack Developer specializing in React.js, Python, Django & MySQL. Building modern scalable web applications.
          </p>
        </div>

        {/* Navigation Quick Links */}
        <div className="footer-links-group">
          <h4 className="footer-heading">Navigation</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/skills">Skills</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/articles">Articles</Link></li>
            <li><Link to="/coding-profiles">Coding Profiles</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Back To Top Action */}
        <div className="footer-back-to-top">
          <motion.button
            onClick={scrollToTop}
            className="scroll-top-btn"
            whileHover={{ scale: 1.1, y: -4 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Scroll to top of page"
          >
            <ArrowUp size={20} />
          </motion.button>
          <span className="scroll-text">Back to Top</span>
        </div>
      </div>

      {/* Footer Bottom Bar */}
      <div className="footer-bottom">
        <div className="container bottom-flex">
          <p className="copyright-text">
            © {new Date().getFullYear()} Harikrishnan V. All rights reserved.
          </p>
          <p className="credit-text">
            Built with <Heart size={14} className="heart-icon" /> using React, Framer Motion & Three.js
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
