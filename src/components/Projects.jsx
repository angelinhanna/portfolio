import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FiExternalLink, FiGithub, FiChevronLeft, FiChevronRight, FiCpu, FiDatabase, FiCloudDrizzle, FiTrendingUp } from 'react-icons/fi';
import './Projects.css';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import AgriSenseShowcase from './AgriSenseShowcase';

/* ─── Data ───────────────────────────────────────────────────────── */
const PROJECTS = [
  {
    id: '01',
    title: 'AgriSense X Pro',
    category: 'AI-Powered Smart Farming',
    desc: 'Machine learning ecosystem for predictive crop analysis and real-time IoT sensor monitoring to enhance agricultural efficiency.',
    tech: ['Machine Learning', 'Python', 'React', 'IoT'],
    github: null,
    live: null,
    image: 'Agrisense.png',
  },
  {
    id: '02',
    title: 'Jobora',
    category: 'Smart Resume Analyzer',
    desc: 'AI-powered resume analyzer providing automated ATS scoring, intelligent job-role matching, and Gemini AI-driven career insights.',
    tech: ['Python', 'Gemini AI', 'NLP', 'Next.js'],
    github: 'https://github.com/angelinhanna',
    live: null,
    image: '/jobora.png',
  },
  {
    id: '03',
    title: 'JJ Photography',
    category: 'Premium Photography Portfolio',
    desc: 'A premium photography portfolio for a professional business with dynamic galleries and a fully responsive layout.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    github: 'https://github.com/angelinhanna/JJ-PHOTOGRAPHY.git',
    live: 'https://jjphotography.vercel.app',
    image: '/photography.png',
  },
  {
    id: '04',
    title: 'Personal Portfolio',
    category: 'Developer Website',
    desc: 'A cinematic personal portfolio with dark/light mode, micro-interactions, and scroll-driven animations built with React.',
    tech: ['React', 'Framer Motion', 'Vite'],
    github: '#',
    live: null,
    image: '/port.png',
  },
];

const TOTAL = PROJECTS.length;

/* ─── Position config per slot ───────────────────────────────────── */
// slot = index - activeIndex  →  -2, -1, 0, +1, +2
const getStyle = (slot) => {
  if (slot === 0) return { x: '0%',    scale: 1,    opacity: 1,    blur: 0,  zIndex: 10 };
  if (slot === 1) return { x: '72%',   scale: 0.62, opacity: 0.45, blur: 2,  zIndex: 6  };
  if (slot === -1) return { x: '-72%', scale: 0.62, opacity: 0.45, blur: 2,  zIndex: 6  };
  if (slot > 1)   return { x: '130%',  scale: 0.45, opacity: 0,    blur: 4,  zIndex: 2  };
  return                  { x: '-130%',scale: 0.45, opacity: 0,    blur: 4,  zIndex: 2  };
};

/* ─── 3D Tilt Component ──────────────────────────────────────────── */
const TiltWrapper = ({ children, isActive, prefersReducedMotion }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['6deg', '-6deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-6deg', '6deg']);

  const handleMouseMove = (e) => {
    if (!isActive || prefersReducedMotion) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        width: '100%',
        perspective: 1200,
      }}
    >
      <motion.div
        style={{
          width: '100%',
          rotateX: isActive && !prefersReducedMotion ? rotateX : 0,
          rotateY: isActive && !prefersReducedMotion ? rotateY : 0,
          transformStyle: "preserve-3d",
        }}
        className="glass-sweep energy-border"
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

/* ─── AgriSense Story Sequence ────────────────────────────────────── */
const AgriSenseStory = () => {
  const [step, setStep] = useState(0);
  const steps = [
    { title: "IoT Sensors", icon: <FiCpu />, desc: "Deploying edge devices for real-time soil & weather monitoring." },
    { title: "Data Ingestion", icon: <FiDatabase />, desc: "High-throughput pipeline processing telemetry data." },
    { title: "AI Analysis", icon: <FiCloudDrizzle />, desc: "Machine learning models predicting optimal irrigation." },
    { title: "Yield Optimization", icon: <FiTrendingUp />, desc: "Actionable insights delivered to smart dashboards." }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setStep(s => (s + 1) % steps.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="agrisense-story">
      <div className="agrisense-modules">
        {steps.map((s, i) => (
          <motion.div 
            key={i} 
            className={`agrisense-module ${step === i ? 'active' : ''}`}
            animate={{ 
              y: step === i ? -5 : 0, 
              opacity: step === i ? 1 : 0.4,
              scale: step === i ? 1.05 : 1
            }}
          >
            <span className="agrisense-icon">{s.icon}</span>
            <div className="agrisense-mod-text">
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="agrisense-progress">
        <motion.div 
          className="agrisense-progress-bar" 
          initial={{ scaleX: 0 }}
          animate={{ scaleX: (step + 1) / steps.length }}
          transition={{ duration: 0.5 }}
        />
      </div>
    </div>
  );
};

/* ─── Main ───────────────────────────────────────────────────────── */
const Projects = () => {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const prefersReducedMotion = usePrefersReducedMotion();

  const go = useCallback((next) => {
    const clamped = Math.max(0, Math.min(TOTAL - 1, next));
    setDirection(next > active ? 1 : -1);
    setActive(clamped);
  }, [active]);

  const prev = () => go(active - 1);
  const next = () => go(active + 1);

  /* Keyboard nav */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft')  prev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);

  const proj = PROJECTS[active];

  return (
    <motion.section 
      id="projects" 
      className="prj-section"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "0px" }}
      transition={{ duration: 0.8 }}
    >
      {/* ── Header ── */}
      <div className="prj-header">
        <div>
          <span className="section-label">03 — SELECTED WORK</span>
          <h2 className="prj-headline">
            Featured <span className="text-accent">Projects</span>
          </h2>
        </div>
        <span className="prj-counter">
          <strong>{String(active + 1).padStart(2, '0')}</strong>
          <span className="prj-counter-sep"> / </span>
          {String(TOTAL).padStart(2, '0')}
        </span>
      </div>

      {/* ── Stage ── */}
      <div className="prj-stage">

        {/* Left click zone */}
        <button
          className="prj-nav-zone prj-nav-left"
          onClick={prev}
          disabled={active === 0}
          aria-label="Previous project"
        >
          <span className="prj-nav-icon"><FiChevronLeft /></span>
        </button>

        {/* Project track */}
        <div className="prj-track" aria-live="polite">
          <AnimatePresence mode="popLayout" custom={direction}>
            {PROJECTS.map((p, i) => {
              const slot  = i - active;
              const style = getStyle(slot);
              const isActive = slot === 0;
              const isAgriSense = isActive && p.id === '01';

              return (
                <motion.div
                  key={p.id}
                  className={`prj-item ${isActive ? 'prj-item--active' : ''} ${isAgriSense ? 'prj-item--expanded' : ''}`}
                  animate={{
                    x: style.x,
                    scale: style.scale,
                    opacity: style.opacity,
                    filter: `blur(${style.blur}px)`,
                    zIndex: style.zIndex,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 55,
                    damping: 20,
                    mass: 0.8,
                  }}
                  onClick={() => {
                    if (slot === 1)  next();
                    if (slot === -1) prev();
                  }}
                  style={{ cursor: (slot === 1 || slot === -1) ? 'pointer' : 'default' }}
                >
                  <TiltWrapper isActive={isActive} prefersReducedMotion={prefersReducedMotion}>
                    {/* Browser mockup */}
                    <div className={`prj-mockup ${isAgriSense ? 'agrisense-mockup' : ''}`} style={{ transform: "translateZ(30px)" }}>
                      <div className="prj-bar">
                        <span className="prj-dot prj-r" />
                        <span className="prj-dot prj-y" />
                        <span className="prj-dot prj-g" />
                        <span className="prj-url">
                          🔒&nbsp;
                          {p.live
                            ? p.live.replace('https://', '')
                            : `${p.title.toLowerCase().replace(/\s+/g, '-')}.dev`}
                        </span>
                      </div>
                      <div className="prj-screen">
                        <motion.img
                          src={p.image}
                          alt={p.title}
                          className="prj-img"
                          animate={{ scale: isActive ? 1.03 : 1 }}
                          transition={{ duration: 6, ease: 'linear', repeat: Infinity, repeatType: 'reverse' }}
                          draggable={false}
                        />
                        <div className="prj-screen-fade" />
                      </div>
                    </div>
                  </TiltWrapper>

                  {/* Info — only on active */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        className="prj-info"
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.42, delay: 0.18, ease: 'easeOut' }}
                        key={`info-${p.id}`}
                      >
                        <div className="prj-info-top">
                          <span className="prj-id-label">{p.id}</span>
                          <span className="prj-cat">{p.category}</span>
                        </div>

                        <h3 className="prj-title">{p.title}</h3>

                        <p className="prj-desc">{p.desc}</p>

                        <div className="prj-pills">
                          {p.tech.map((t, ti) => (
                            <motion.span
                              key={t}
                              className="prj-pill"
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.22 + ti * 0.05, duration: 0.28 }}
                            >
                              {t}
                            </motion.span>
                          ))}
                        </div>
                        
                        {isAgriSense && <AgriSenseStory />}
                        {isAgriSense && <AgriSenseShowcase />}

                        <div className="prj-actions">
                          {p.live && p.live !== '#' && (
                            <a href={p.live} target="_blank" rel="noreferrer" className="prj-btn prj-primary">
                              Live Demo <FiExternalLink size={13} />
                            </a>
                          )}
                          {p.github && p.github !== '#' && (
                            <a href={p.github} target="_blank" rel="noreferrer" className="prj-btn prj-ghost">
                              GitHub <FiGithub size={13} />
                            </a>
                          )}
                          {!p.live && !p.github && (
                            <span className="prj-btn prj-ghost prj-disabled">In Progress</span>
                          )}
                          {p.live === '#' && p.github === '#' && (
                            <span className="prj-btn prj-ghost prj-disabled">Private</span>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Right click zone */}
        <button
          className="prj-nav-zone prj-nav-right"
          onClick={next}
          disabled={active === TOTAL - 1}
          aria-label="Next project"
        >
          <span className="prj-nav-icon"><FiChevronRight /></span>
        </button>
      </div>

      {/* ── Dot nav ── */}
      <div className="prj-dots" role="tablist" aria-label="Project navigation">
        {PROJECTS.map((p, i) => (
          <button
            key={p.id}
            role="tab"
            aria-selected={i === active}
            aria-label={`Go to ${p.title}`}
            className={`prj-dot ${i === active ? 'prj-dot--active' : ''}`}
            onClick={() => go(i)}
          />
        ))}
      </div>

    </motion.section>
  );
};

export default Projects;
