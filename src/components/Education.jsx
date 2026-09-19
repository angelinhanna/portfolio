import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { FiBookOpen, FiAward, FiLayers } from 'react-icons/fi';
import SectionHeader from './SectionHeader';
import './Education.css';

const educationList = [
  {
    degree: 'Secondary (Class 10)',
    institution: 'Sree Narayana Vidya Peedtom Senior Secondary School',
    year: '2020 — 2021',
    grade: 'Grade: 93% · CBSE',
    icon: <FiBookOpen />,
    detail: 'Where curiosity for technology and structured problem-solving began.',
  },
  {
    degree: 'Higher Secondary (Class 12)',
    institution: 'Padmanabhodayam Higher Secondary School',
    year: '2021 — 2023',
    grade: 'Grade: 97% · Kerala Board',
    icon: <FiAward />,
    detail: 'Strengthened foundations in mathematics and science for an engineering path.',
  },
  {
    degree: 'B.Tech — Computer Science & Engineering',
    institution: 'St Thomas College of Engineering and Technology',
    year: '2022 — 2027',
    grade: 'Current CGPA: 9.4 / 10',
    status: 'Final Year',
    icon: <FiLayers />,
    detail: 'Core focus on software systems, full-stack development, and intelligent applications.',
  },
];

const EducationMilestone = ({ edu, index, isActive, side }) => {
  const fromX = side === 'left' ? -50 : 50;
  const isLast = index === educationList.length - 1;

  return (
    <motion.article
      className={`edu-milestone side-${side}`}
      initial="hidden"
      animate={isActive ? 'visible' : 'hidden'}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
      }}
    >
      <motion.div
        className={`edu-node ${isActive ? 'active' : ''} ${isLast && isActive ? 'current' : ''}`}
        variants={{
          hidden: { scale: 0.5, opacity: 0.3 },
          visible: {
            scale: 1,
            opacity: 1,
            transition: { type: 'spring', stiffness: 280, damping: 22 },
          },
        }}
      >
        <span className="edu-node-core">{edu.icon}</span>
        <span className="edu-node-pulse" aria-hidden="true" />
      </motion.div>

      <motion.div
        className="edu-card glass-sweep energy-border"
        variants={{
          hidden: { opacity: 0, x: fromX, y: 12, scale: 0.95, filter: 'blur(8px)' },
          visible: {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            filter: 'blur(0px)',
            transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
          },
        }}
      >
        <div className="edu-card-accent" aria-hidden="true" />

        <motion.span
          className="edu-year"
          variants={{
            hidden: { opacity: 0, y: 8 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
          }}
        >
          {edu.year}
        </motion.span>

        <motion.h3
          className="edu-degree"
          variants={{
            hidden: { opacity: 0, y: 10 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
          }}
        >
          {edu.degree}
        </motion.h3>

        <motion.h4
          className="edu-institution"
          variants={{
            hidden: { opacity: 0, y: 8 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
          }}
        >
          {edu.institution}
        </motion.h4>

        <motion.p
          className="edu-detail"
          variants={{
            hidden: { opacity: 0, y: 8 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
          }}
        >
          {edu.detail}
        </motion.p>

        <motion.div
          className="edu-grade"
          variants={{
            hidden: { opacity: 0, x: -8 },
            visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
          }}
        >
          <span className="grade-text">{edu.grade}</span>
          {edu.status && <span className="status-badge">{edu.status}</span>}
        </motion.div>
      </motion.div>
    </motion.article>
  );
};

const Education = () => {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 70%', 'end 55%'],
  });
  
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 28, restDelta: 0.001 });
  
  const activeMilestone = useTransform(progress, [0, 0.5, 1], [0, 1, 2]);
  
  useEffect(() => {
    const unsubscribe = activeMilestone.on('change', (v) => {
      setActiveIndex(Math.round(v));
    });
    return unsubscribe;
  }, [activeMilestone]);

  const lineScale = useTransform(progress, [0, 1], [0, 1]);

  return (
    <section id="education" className="section education-section">
      <div className="section-transition-line" aria-hidden="true" />

      <SectionHeader
        number="05"
        label="EDUCATION"
        title="My Academic Journey"
        subtitle="A path through learning — milestones revealed as you travel with me."
      />

      <div className="edu-journey" ref={trackRef}>
        <div className="edu-track" aria-hidden="true">
          <div className="edu-track-base" />
          <motion.div className="edu-track-active" style={{ scaleY: lineScale }} />
        </div>

        <div className="edu-milestones">
          {educationList.map((edu, index) => (
            <EducationMilestone
              key={edu.degree}
              edu={edu}
              index={index}
              isActive={index <= activeIndex}
              side={index % 2 === 0 ? 'left' : 'right'}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
