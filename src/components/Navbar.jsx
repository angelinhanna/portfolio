import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiSun, FiMoon, FiMenu, FiX, FiBriefcase } from 'react-icons/fi';
import { useRecruiterMode } from '../context/RecruiterModeContext';
import './Navbar.css';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = ({ theme, toggleTheme }) => {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('Home');
  const [menuOpen, setMenuOpen] = useState(false);
  const { isRecruiterMode, toggleRecruiterMode } = useRecruiterMode();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Update active section
      const sections = document.querySelectorAll('section');
      let current = '';
      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 150) {
          current = section.getAttribute('id');
        }
      });
      
      const navItem = navLinks.find(link => link.href.substring(1) === current);
      if (navItem) {
        setActive(navItem.name);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <a href="#home" className="nav-logo" onClick={() => setActive('Home')}>
          ANGELIN
        </a>
        
        <div className={`nav-menu ${menuOpen ? 'open' : ''}`}>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`nav-link ${active === link.name ? 'active' : ''}`}
              onClick={() => {
                setActive(link.name);
                setMenuOpen(false);
              }}
            >
              {link.name}
              {active === link.name && (
                <motion.div layoutId="underline" className="nav-underline" />
              )}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <button 
            className={`recruiter-toggle ${isRecruiterMode ? 'active' : ''}`} 
            onClick={toggleRecruiterMode}
            aria-label="Toggle Recruiter Mode"
            title={isRecruiterMode ? 'Exit Recruiter Mode' : 'Enter Recruiter Mode'}
          >
            <FiBriefcase size={18} />
            <span className="recruiter-label">Recruiter</span>
          </button>
          
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle Theme">
            <motion.div
              initial={false}
              animate={{ rotate: theme === 'dark' ? 180 : 0 }}
              transition={{ duration: 0.5, type: 'spring' }}
            >
              {theme === 'dark' ? <FiMoon size={20} /> : <FiSun size={20} />}
            </motion.div>
          </button>
          
          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
