import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight, FiDownload, FiArrowDown, FiMail } from 'react-icons/fi';
import { useMouseParallax } from '../hooks/useMouseParallax';
import { useMagnetic } from '../hooks/useMagnetic';
import './Hero.css';

/* ─── Dynamic roles ─────────────────────────────────────────────── */
const ROLES = [
  'FULL STACK DEVELOPER',
  'JAVA DEVELOPER',
  'AI & ML ENTHUSIAST',
  'PROBLEM SOLVER',
];

/* ─── Floating tech tags ─────────────────────────────────────────── */
const TECH_TAGS = [
  { label: 'Java',        top: '12%',  left: '-4%',  delay: 0    },
  { label: 'React',       top: '32%',  left: '-8%',  delay: 1.4  },
  { label: 'Spring Boot', top: '62%',  left: '-5%',  delay: 2.8  },
  { label: 'AI / ML',     top: '18%',  right: '-6%', delay: 0.7  },
  { label: '</>',         top: '72%',  right: '-4%', delay: 2.1  },
];

/* ─── Role rotator ───────────────────────────────────────────────── */
const RoleText = () => {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const hold = setInterval(() => {
      setIdx(i => (i + 1) % ROLES.length);
    }, 3200);
    return () => clearInterval(hold);
  }, []);

  return (
    <span className="hero-role-text-container" style={{ position: 'relative', display: 'inline-block' }}>
      <AnimatePresence mode="wait">
        <motion.span
          key={idx}
          className="hero-role-text"
          initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          style={{ display: 'inline-block', position: 'absolute', whiteSpace: 'nowrap' }}
        >
          {ROLES[idx]}
        </motion.span>
      </AnimatePresence>
      {/* Invisible placeholder to maintain width */}
      <span style={{ opacity: 0, pointerEvents: 'none', whiteSpace: 'nowrap' }}>
        {ROLES.reduce((a, b) => a.length > b.length ? a : b)}
      </span>
    </span>
  );
};

/* ─── Magnetic Button Wrapper ────────────────────────────────────── */
const MagneticButton = ({ children, className, href, download }) => {
  const { ref, x, y } = useMagnetic(0.2); // Subtle intensity
  
  return (
    <motion.a
      ref={ref}
      href={href}
      download={download}
      className={className}
      style={{ x, y }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.a>
  );
};

/* ─── Main component ─────────────────────────────────────────────── */
const Hero = ({ onScrollToAbout }) => {
  const imgParallax   = useMouseParallax(6);   // image layer — moderate
  const bgParallax    = useMouseParallax(10);  // background glows — slightly more
  const techParallax  = useMouseParallax(3);   // tech tags — slowest

  return (
    <section id="home" className="hero-section">

      {/* ── Animated background ───────────────────────────────────── */}
      <div className="hero-bg">
        <motion.div
          className="hero-glow-1"
          animate={{ x: bgParallax.x * -1.8, y: bgParallax.y * -1.8 }}
          transition={{ type: 'spring', damping: 45, stiffness: 180 }}
        />
        <motion.div
          className="hero-glow-2"
          animate={{ x: bgParallax.x * 1.8, y: bgParallax.y * 1.8 }}
          transition={{ type: 'spring', damping: 45, stiffness: 180 }}
        />
        <motion.div
          className="hero-glow-3"
          animate={{ x: bgParallax.x * -1.2, y: bgParallax.y * 1.2 }}
          transition={{ type: 'spring', damping: 50, stiffness: 160 }}
        />
        <motion.div
          className="hero-shape hero-shape-a"
          animate={{ x: bgParallax.x * 0.5, y: bgParallax.y * 0.4 }}
          transition={{ type: 'spring', damping: 55, stiffness: 170 }}
        />
        <motion.div
          className="hero-shape hero-shape-b"
          animate={{ x: bgParallax.x * -0.3, y: bgParallax.y * 0.5 }}
          transition={{ type: 'spring', damping: 55, stiffness: 170 }}
        />
        <div className="hero-grid" />
      </div>

      {/* ── Main container ────────────────────────────────────────── */}
      <div className="hero-container">
        <div className="hero-grid-layout">

          {/* ── LEFT: text content ──────────────────────────────── */}
          <div className="hero-content">

            {/* eyebrow */}
            <motion.p
              className="hero-eyebrow"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              FINAL YEAR CSE STUDENT
            </motion.p>

            {/* name */}
            <motion.div
              className="hero-title-wrap"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="hero-title">
                <span className="kinetic-text">ANGELIN HANNA</span> <span className="text-accent kinetic-text">SHIBU</span>
              </h1>
              {/* animated underline */}
              <motion.span
                className="hero-title-underline"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
              />
            </motion.div>

            {/* dynamic role */}
            <motion.div
              className="hero-role-wrapper"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.75 }}
            >
              <span className="hero-role-prefix">—</span>
              <RoleText />
            </motion.div>

            {/* description */}
            <motion.p
              className="hero-description"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.0, ease: 'easeOut' }}
            >
              Building{' '}
              <strong className="text-accent">modern digital experiences</strong>
              {' '}with passion for{' '}
              <strong className="text-gradient">Java · React · AI · Full Stack</strong>
              {' '}development.
            </motion.p>

            {/* buttons */}
            <motion.div
              className="hero-buttons"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 1.25, ease: 'easeOut' }}
            >
              <MagneticButton href="#projects" className="btn-primary hero-btn-primary">
                View My Work <FiArrowRight className="btn-icon" />
              </MagneticButton>
              <MagneticButton href="/ANGELIN HANNA SHIBU_RS.pdf" download className="btn-secondary hero-btn-secondary">
                Download Resume <FiDownload className="btn-icon-sm" />
              </MagneticButton>
              <MagneticButton href="#contact" className="btn-contact hero-btn-contact">
                Contact Me <FiMail className="btn-icon-sm" />
              </MagneticButton>
            </motion.div>
          </div>

          {/* ── RIGHT: image ────────────────────────────────────── */}
          <motion.div
            className="hero-image-zone"
            initial={{ opacity: 0, scale: 0.88, y: 50, filter: 'blur(12px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1.15, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            style={{
              x: imgParallax.x,
              y: imgParallax.y,
            }}
          >
            {/* depth: tech floating tags (layer 2 — slowest) */}
            {TECH_TAGS.map((t, i) => (
              <motion.span
                key={t.label}
                className="hero-tech-tag"
                style={{
                  top:   t.top,
                  left:  t.left  ?? 'auto',
                  right: t.right ?? 'auto',
                  x: techParallax.x * (i % 2 === 0 ? -0.8 : 0.8),
                  y: techParallax.y * (i % 2 === 0 ? 0.6 : -0.6),
                }}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{
                  opacity: [0, 0.75, 0.55, 0.75],
                  scale: [0.7, 1, 0.97, 1],
                  y: [0, -6, 0, -4, 0],
                }}
                transition={{
                  duration: 5 + i * 0.9,
                  delay: t.delay + 1.4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                {t.label}
              </motion.span>
            ))}

            {/* ambient glow behind figure */}
            <div className="hero-img-ambient" aria-hidden="true" />
            
            {/* Granular Shimmer Effect */}
            <motion.div 
              className="hero-granular-shimmer"
              animate={{ opacity: [0.1, 0.3, 0.1] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* the image itself — no frame/rectangle */}
            <div className="hero-img-blend-wrap">
              <img
                src="/Menew.jpeg"
                alt="Angelin Hanna Shibu – Professional Portrait"
                className="hero-img"
                draggable="false"
              />
              {/* edge-fading overlay to blend into background */}
              <div className="hero-img-fade-mask" aria-hidden="true" />
              {/* very subtle light sweep every ~8s */}
              <div className="hero-img-sweep" aria-hidden="true" />
            </div>
          </motion.div>
        </div>

        {/* ── Scroll indicator ──────────────────────────────────── */}
        <motion.div
          className="hero-scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.8 }}
          onClick={() => {
            onScrollToAbout?.();
            document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
          }}
          style={{ cursor: 'pointer' }}
        >
          <span className="hero-scroll-label">SCROLL TO EXPLORE</span>
          <motion.span
            className="hero-scroll-arrow"
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <FiArrowDown />
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
