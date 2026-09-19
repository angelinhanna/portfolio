import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiCode, FiBriefcase, FiUser, FiMail, FiMoon, FiSun, FiAward, FiMessageSquare, FiCpu } from 'react-icons/fi';
import { useRecruiterMode } from '../context/RecruiterModeContext';
import './CommandPalette.css';

const CommandPalette = ({ theme, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const { isRecruiterMode, toggleRecruiterMode } = useRecruiterMode();

  const ALL_COMMANDS = [
    { id: 'home', label: 'Go to Home', icon: <FiUser />, action: () => scrollTo('home') },
    { id: 'about', label: 'Go to About', icon: <FiUser />, action: () => scrollTo('about') },
    { id: 'skills', label: 'Go to Skills', icon: <FiCode />, action: () => scrollTo('skills') },
    { id: 'projects', label: 'Go to Projects', icon: <FiBriefcase />, action: () => scrollTo('projects') },
    { id: 'experience', label: 'Go to Experience', icon: <FiBriefcase />, action: () => scrollTo('experience') },
    { id: 'education', label: 'Go to Certifications', icon: <FiAward />, action: () => scrollTo('education') },
    { id: 'contact', label: 'Go to Contact', icon: <FiMail />, action: () => scrollTo('contact') },
    { id: 'theme', label: `Toggle Theme (${theme === 'dark' ? 'Light' : 'Dark'})`, icon: theme === 'dark' ? <FiSun /> : <FiMoon />, action: toggleTheme },
    { id: 'recruiter', label: `${isRecruiterMode ? 'Exit' : 'Enter'} Recruiter Mode`, icon: <FiCpu />, action: toggleRecruiterMode },
    { id: 'ai', label: 'Open AI Assistant', icon: <FiMessageSquare />, action: () => {
        const aiButton = document.querySelector('.ai-assistant-trigger');
        if (aiButton) aiButton.click();
    }},
    { id: 'resume', label: 'Download Resume', icon: <FiCode />, action: () => {
        const link = document.createElement('a');
        link.href = '/ANGELIN HANNA SHIBU_RS.pdf';
        link.download = true;
        link.click();
    }}
  ];

  const filteredCommands = ALL_COMMANDS.filter(c => c.label.toLowerCase().includes(search.toLowerCase()));

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setSearch('');
      setActiveIndex(0);
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [search]);

  const handleKeyDownList = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex(prev => (prev < filteredCommands.length - 1 ? prev + 1 : prev));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex(prev => (prev > 0 ? prev - 1 : 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredCommands[activeIndex]) {
        filteredCommands[activeIndex].action();
        setIsOpen(false);
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="palette-overlay" onClick={() => setIsOpen(false)}>
          <motion.div 
            className="palette-container"
            onClick={e => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2 }}
          >
            <div className="palette-search-wrapper">
              <FiSearch className="palette-icon" />
              <input
                ref={inputRef}
                className="palette-input"
                placeholder="Search commands... (Ctrl+K)"
                value={search}
                onChange={e => setSearch(e.target.value)}
                onKeyDown={handleKeyDownList}
              />
            </div>
            
            <div className="palette-list">
              {filteredCommands.length === 0 ? (
                <div className="palette-empty">No results found.</div>
              ) : (
                filteredCommands.map((cmd, i) => (
                  <div
                    key={cmd.id}
                    className={`palette-item ${i === activeIndex ? 'active' : ''}`}
                    onMouseEnter={() => setActiveIndex(i)}
                    onClick={() => {
                      cmd.action();
                      setIsOpen(false);
                    }}
                  >
                    <span className="item-icon">{cmd.icon}</span>
                    <span className="item-label">{cmd.label}</span>
                  </div>
                ))
              )}
            </div>
            
            <div className="palette-footer">
              <span>Use <kbd>↑</kbd> <kbd>↓</kbd> to navigate</span>
              <span><kbd>Enter</kbd> to select</span>
              <span><kbd>Esc</kbd> to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
