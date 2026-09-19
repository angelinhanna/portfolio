import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView, useSpring, useMotionValue, useTransform, AnimatePresence } from 'framer-motion';
import { FiBriefcase, FiAward } from 'react-icons/fi';
import SectionHeader from './SectionHeader';
import './Experience.css';

const experiences = [
  {
    id: 'techmaghi',
    num: '01',
    type: 'INTERNSHIP',
    role: 'Data Science & ML Intern',
    company: 'Techmaghi — Kerala Startup Mission',
    summary: 'Applied machine learning and data workflows to build predictive, insight-driven solutions.',
    description: 'Developed predictive models using modern ML algorithms, engineered automated data workflows for efficient processing, and applied NLP techniques for specialized text analysis tasks.',
    tech: ['Python', 'Machine Learning', 'Data Science', 'NLP'],
  },
  {
    id: 'corizo',
    num: '02',
    type: 'INTERNSHIP',
    role: 'Web & Mobile Development Intern',
    company: 'Corizo',
    summary: 'Built cross-platform interfaces with a focus on modular UI and smooth interactions.',
    description: 'Mastered Flutter framework for cross-platform development, built complex UI animations and modular components, and collaborated on user-centric web interface redesigns.',
    tech: ['Flutter', 'JavaScript', 'HTML', 'CSS', 'React'],
  },
  {
    id: 'achievements',
    num: '03',
    type: 'ACHIEVEMENT',
    role: 'Study Jams & Certifications',
    company: 'Tech Workshops & Cloud Programs',
    summary: 'Hands-on workshops, cloud programs, and competitive events that sharpened practical skills.',
    description: 'Earned Google Cloud program badges, participated in technical Study Jams and Hackathons, and completed foundational industry certifications.',
    tech: ['Google Cloud', 'Problem Solving'],
  },
  {
    id: 'keltron',
    num: '04',
    type: 'INTERNSHIP',
    role: 'Machine Learning Intern',
    company: 'Keltron',
    summary: 'Machine learning internship focused on practical model development and applied ML skills.',
    description: 'Developed and deployed machine learning models for real-world applications, collaborated on data preprocessing pipelines, and implemented model evaluation and optimization strategies.',
    tech: ['Python', 'Machine Learning'],
  },
];

const easeOut = [0.22, 1, 0.36, 1];

function useDesktopTilt() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px) and (pointer: fine)');
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return enabled;
}

const ExperienceCard = ({ exp, index, isHovered, onHover, onLeave, cardIndex }) => {
  const cardRef = useRef(null);
  const tiltEnabled = useDesktopTilt();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, glowX: 50, glowY: 50 });
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [floatingEnabled, setFloatingEnabled] = useState(false);

  // Floating animation configurations - different for each card
  const floatConfigs = [
    { duration: 6.5, delay: 0, y: 6, rotate: 0.8 },
    { duration: 7.2, delay: 0.3, y: -5, rotate: -0.6 },
    { duration: 5.8, delay: 0.5, y: 4, rotate: 0.5 },
    { duration: 6.9, delay: 0.2, y: -7, rotate: -0.7 },
  ];

  const floatConfig = floatConfigs[cardIndex] || floatConfigs[0];

  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Enable floating after entrance animation completes
  useEffect(() => {
    if (!prefersReducedMotion) {
      const timer = setTimeout(() => {
        setFloatingEnabled(true);
      }, 1200 + (cardIndex * 150)); // Wait for entrance + stagger
      return () => clearTimeout(timer);
    }
  }, [cardIndex, prefersReducedMotion]);

  const onMove = (e) => {
    if (!tiltEnabled || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (py - 0.5) * -5,
      ry: (px - 0.5) * 5,
      glowX: px * 100,
      glowY: py * 100,
    });
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const onCardLeave = () => {
    setTilt({ rx: 0, ry: 0, glowX: 50, glowY: 50 });
    onLeave();
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: easeOut },
    },
  };

  const tagVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.3, ease: easeOut },
    },
  };

  const getDelay = () => {
    const delays = [0, 0.15, 0.3, 0.45];
    return delays[cardIndex] || 0;
  };

  return (
    <motion.div
      ref={cardRef}
      className="exp-card-wrapper"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2, margin: '-50px' }}
      variants={{
        hidden: { opacity: 0, scale: 0.8, filter: 'blur(8px)', rotateX: 5, rotateY: -5 },
        visible: {
          opacity: 1,
          scale: 1,
          filter: 'blur(0px)',
          rotateX: 0,
          rotateY: 0,
          transition: {
            duration: 0.8,
            delay: getDelay(),
            ease: [0.22, 1, 0.36, 1],
          },
        },
      }}
      animate={
        floatingEnabled && !isHovered && !prefersReducedMotion
          ? {
              y: [0, floatConfig.y, -floatConfig.y, 0],
              rotate: [0, floatConfig.rotate, -floatConfig.rotate, 0],
            }
          : { y: 0, rotate: 0 }
      }
      transition={
        floatingEnabled && !isHovered && !prefersReducedMotion
          ? {
              duration: floatConfig.duration,
              delay: floatConfig.delay,
              ease: 'easeInOut',
              repeat: Infinity,
              repeatType: 'loop',
            }
          : undefined
      }
      onMouseEnter={onHover}
      onMouseMove={onMove}
      onMouseLeave={onCardLeave}
      style={{
        transformStyle: 'preserve-3d',
        transform: tiltEnabled
          ? `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${isHovered ? 1.02 : 1})`
          : 'scale(1)',
      }}
    >
      <div className={`exp-card glass-sweep energy-border ${isHovered ? 'is-hovered' : ''}`}>
        <div
          className="exp-card-spotlight"
          style={{
            background: `radial-gradient(600px circle at ${tilt.glowX}% ${tilt.glowY}%, var(--accent-glow), transparent 70%)`,
          }}
        />

        <motion.span
          className="exp-card-number"
          variants={itemVariants}
          transition={{ delay: getDelay() + 0.05 }}
        >
          {exp.num}
        </motion.span>

        <motion.span
          className="exp-card-type"
          variants={itemVariants}
          transition={{ delay: getDelay() + 0.1 }}
        >
          {exp.type}
        </motion.span>

        <motion.h3
          className="exp-card-role"
          variants={itemVariants}
          transition={{ delay: getDelay() + 0.15 }}
        >
          {exp.role}
        </motion.h3>

        <motion.h4
          className="exp-card-company"
          variants={itemVariants}
          transition={{ delay: getDelay() + 0.2 }}
        >
          {exp.company}
        </motion.h4>

        <motion.p
          className="exp-card-summary"
          variants={itemVariants}
          transition={{ delay: getDelay() + 0.25 }}
        >
          {exp.summary}
        </motion.p>

        <AnimatePresence>
          {isHovered && (
            <motion.div
              className="exp-card-description"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: easeOut }}
            >
              {exp.description}
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          className="exp-card-tech"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.05, delayChildren: getDelay() + 0.3 },
            },
          }}
        >
          {exp.tech.map((t, i) => (
            <motion.span
              key={t}
              className="exp-tech-tag"
              variants={tagVariants}
              whileHover={{ scale: 1.05, borderColor: 'var(--accent-primary)' }}
            >
              {t}
            </motion.span>
          ))}
        </motion.div>

        <div className="exp-card-border-glow" />
      </div>
    </motion.div>
  );
};

const Experience = () => {
  const sectionRef = useRef(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section id="experience" className="section experience-section" ref={sectionRef}>
      <SectionHeader
        number="04"
        label="EXPERIENCE"
        title="Where Ideas Became Real-World Experience"
        subtitle="A showcase of professional growth through hands-on projects and impactful contributions."
      />

      <div className="exp-grid">
        {experiences.map((exp, index) => (
          <ExperienceCard
            key={exp.id}
            exp={exp}
            index={index}
            cardIndex={index}
            isHovered={hoveredIndex === index}
            onHover={() => setHoveredIndex(index)}
            onLeave={() => setHoveredIndex(null)}
          />
        ))}
      </div>
    </section>
  );
};

export default Experience;
