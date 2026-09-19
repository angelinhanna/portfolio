import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTerminal, FiX, FiMaximize2, FiMinimize2 } from 'react-icons/fi';
import './TerminalEasterEgg.css';

const COMMANDS = {
  whoami: 'Angelin Hanna Shibu',
  about: 'Final Year Computer Science Student at St Thomas College of Engineering and Technology. Passionate about Full Stack Development, Java, React, and AI/ML.',
  skills: 'Java, Python, JavaScript, React, Spring Boot, DSA, SQL, MongoDB, AI/ML, Data Structures, Problem Solving',
  projects: 'AgriSense X Pro (AI-Powered Smart Farming), Jobora (Smart Resume Analyzer), JJ Photography (Premium Portfolio), Personal Portfolio',
  experience: 'Data Science & ML Intern at Techmaghi, Web & Mobile Development Intern at Corizo, Machine Learning Intern at Keltron',
  education: 'B.Tech Computer Science & Engineering (2022-2027, CGPA: 9.4/10), Higher Secondary (97%), Secondary (93%)',
  certifications: 'Google Cloud Program Badges, Technical Study Jams, Hackathons, Industry Certifications',
  contact: 'Email: angelinhanna64@gmail.com, Phone: +91 9207419864, Location: Kerala, India',
  github: 'https://github.com/angelinhanna',
  linkedin: 'LinkedIn profile available - check contact section for details',
  resume: 'Downloading resume...',
  hello: 'Hello there! 👋 Welcome to Angelin\'s portfolio terminal.',
  easter: '🎉 You found the easter egg! Here\'s a secret: Angelin loves building AI-powered solutions.',
  help: 'Available commands: whoami, about, skills, projects, experience, education, certifications, contact, github, linkedin, resume, clear, hello, easter',
};

const TerminalEasterEgg = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [history, setHistory] = useState([
    { type: 'system', text: 'Welcome to AngelinOS v1.0.0' },
    { type: 'system', text: 'Type "help" to see available commands.' }
  ]);
  const [input, setInput] = useState('');
  const endRef = useRef(null);

  useEffect(() => {
    if (endRef.current) {
      endRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const cmd = input.trim().toLowerCase();
    const newHistory = [...history, { type: 'user', text: `$ ${input}` }];

    if (cmd === 'clear') {
      setHistory([]);
    } else if (cmd === 'github') {
      window.open('https://github.com/angelinhanna', '_blank');
      newHistory.push({ type: 'system', text: 'Opening GitHub profile...' });
      setHistory(newHistory);
    } else if (cmd === 'linkedin') {
      newHistory.push({ type: 'system', text: 'LinkedIn: Check the Contact section for profile details' });
      setHistory(newHistory);
    } else if (cmd === 'resume') {
      const link = document.createElement('a');
      link.href = '/ANGELIN HANNA SHIBU_RS.pdf';
      link.download = true;
      link.click();
      newHistory.push({ type: 'system', text: 'Resume downloaded successfully!' });
      setHistory(newHistory);
    } else if (COMMANDS[cmd]) {
      newHistory.push({ type: 'system', text: COMMANDS[cmd] });
      setHistory(newHistory);
    } else {
      newHistory.push({ type: 'error', text: `Command not found: ${cmd}. Type "help" for available commands.` });
      setHistory(newHistory);
    }
    
    setInput('');
  };

  return (
    <>
      <button 
        className="terminal-trigger" 
        onClick={() => setIsOpen(true)}
        aria-label="Open Developer Terminal"
      >
        <FiTerminal />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={`terminal-container ${isMaximized ? 'maximized' : ''}`}
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            drag={!isMaximized}
            dragMomentum={false}
            dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
          >
            <div className="terminal-header" onDoubleClick={() => setIsMaximized(!isMaximized)}>
              <div className="terminal-buttons">
                <span className="terminal-btn close" onClick={() => setIsOpen(false)}><FiX size={10} /></span>
                <span className="terminal-btn maximize" onClick={() => setIsMaximized(!isMaximized)}>
                  {isMaximized ? <FiMinimize2 size={10} /> : <FiMaximize2 size={10} />}
                </span>
              </div>
              <div className="terminal-title">bash — ~</div>
            </div>

            <div className="terminal-body" onClick={() => document.getElementById('term-input')?.focus()}>
              {history.map((line, i) => (
                <div key={i} className={`terminal-line ${line.type}`}>
                  {line.text}
                </div>
              ))}
              
              <form onSubmit={handleSubmit} className="terminal-input-line">
                <span className="terminal-prompt">$</span>
                <input
                  id="term-input"
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  autoComplete="off"
                  spellCheck="false"
                  autoFocus
                />
              </form>
              <div ref={endRef} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default TerminalEasterEgg;
