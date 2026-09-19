import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ParticleBackground from './components/ParticleBackground';
import CommandPalette from './components/CommandPalette';
import TerminalEasterEgg from './components/TerminalEasterEgg';
import PortalTransition from './components/PortalTransition';
import AIAssistant from './components/AIAssistant';
import SystemBoot from './components/SystemBoot';
import RecruiterModeView from './components/RecruiterModeView';
import { useMousePosition } from './hooks/useMousePosition';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import { RecruiterModeProvider, useRecruiterMode } from './context/RecruiterModeContext';

function AppContent() {
  const [theme, setTheme] = useState('dark');
  const [isHovering, setIsHovering] = useState(false);
  const { x, y, isDesktop } = useMousePosition();
  const prefersReducedMotion = usePrefersReducedMotion();
  const { isRecruiterMode } = useRecruiterMode();
  const [portalTrigger, setPortalTrigger] = useState(false);
  const [bootComplete, setBootComplete] = useState(false);

  // Initialize theme
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.setAttribute('data-theme', savedTheme);
    } else {
      // Set dark theme as default for new visitors
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  // Custom Cursor Logic
  useEffect(() => {
    if (!isDesktop) return;

    const handleMouseOver = (e) => {
      const target = e.target;
      if (
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') ||
        target.closest('button') ||
        target.closest('.skill-card') ||
        target.closest('.project-card') ||
        target.closest('.experience-card')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [isDesktop]);

  // Scroll Progress
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Show Recruiter Mode view when active
  if (isRecruiterMode) {
    return <RecruiterModeView />;
  }

  return (
    <>
      {!bootComplete && <SystemBoot onComplete={() => setBootComplete(true)} />}

      <ParticleBackground />

      {isDesktop && !prefersReducedMotion && (
        <div 
          className="global-spotlight"
          style={{
            background: `radial-gradient(600px circle at ${x}px ${y}px, var(--spotlight-color), transparent 40%)`
          }}
        />
      )}

      {isDesktop && !prefersReducedMotion && (
        <motion.div 
          className={`custom-cursor ${isHovering ? 'hovering' : ''}`}
          animate={{ x: x, y: y }}
          transition={{ type: 'spring', damping: 25, stiffness: 200, mass: 0.5 }}
          style={{ left: 0, top: 0 }}
        />
      )}

      {!prefersReducedMotion && (
        <motion.div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            height: '3px',
            background: 'var(--accent-primary)',
            transformOrigin: '0%',
            scaleX,
            zIndex: 10000
          }}
        />
      )}

      <PortalTransition trigger={portalTrigger} />

      <CommandPalette theme={theme} toggleTheme={toggleTheme} />
      
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      
      <main>
        <Hero onScrollToAbout={() => setPortalTrigger(true)} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>

      <Footer />
      
      <TerminalEasterEgg />
      <AIAssistant />
    </>
  );
}

function App() {
  return (
    <RecruiterModeProvider>
      <AppContent />
    </RecruiterModeProvider>
  );
}

export default App;
