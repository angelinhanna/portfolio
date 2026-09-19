import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaJava, FaPython, FaHtml5, FaCss3Alt, FaJs, FaReact, 
  FaNodeJs, FaGithub, FaDatabase, FaBrain
} from 'react-icons/fa';
import { SiSpringboot, SiCloudinary, SiSqlite } from 'react-icons/si';
import { FiCode, FiCpu, FiMonitor } from 'react-icons/fi';
import { VscVscode } from 'react-icons/vsc';
import './Skills.css';

const row1 = [
  { name: 'Java', icon: <FaJava /> },
  { name: 'C Programming', icon: <FiCode /> },
  { name: 'Python', icon: <FaPython /> },
  { name: 'Machine Learning', icon: <FaBrain /> },
  { name: 'NLP', icon: <FiCpu /> },
  { name: 'Problem Solving', icon: <FiCode /> },
];

const row2 = [
  { name: 'HTML5', icon: <FaHtml5 /> },
  { name: 'CSS3', icon: <FaCss3Alt /> },
  { name: 'JavaScript', icon: <FaJs /> },
  { name: 'React', icon: <FaReact /> },
  { name: 'Spring Boot', icon: <SiSpringboot /> },
  { name: 'Node.js', icon: <FaNodeJs /> },
];

const row3 = [
  { name: 'VS Code', icon: <VscVscode /> },
  { name: 'Git', icon: <FaGithub /> },
  { name: 'GitHub', icon: <FaGithub /> },
  { name: 'Cloudinary', icon: <SiCloudinary /> },
  { name: 'SQLite', icon: <SiSqlite /> },
  { name: 'Data Structures', icon: <FiMonitor /> },
];

const MarqueeRow = ({ items, direction, speed }) => {
  return (
    <div className={`marquee-container ${direction}`}>
      <div className="marquee-content" style={{ animationDuration: `${speed}s` }}>
        {[...items, ...items, ...items, ...items].map((item, index) => (
          <div key={index} className="skill-card glass-sweep energy-border">
            <span className="skill-icon">{item.icon}</span>
            <span className="skill-name">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const Skills = () => {
  return (
    <motion.section 
      id="skills" 
      className="skills-section section"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px" }}
      transition={{ duration: 0.8 }}
    >
      <div className="section-label">02 &mdash; SKILLS</div>
      <div className="section-header">
        <h2 className="section-title">Technical Proficiency</h2>
        <p>A comprehensive overview of my technical toolkit and expertise levels.</p>
      </div>

      <div className="skills-marquee-wrapper">
        <MarqueeRow items={row1} direction="left" speed={40} />
        <MarqueeRow items={row2} direction="right" speed={35} />
        <MarqueeRow items={row3} direction="left" speed={45} />
      </div>
    </motion.section>
  );
};

export default Skills;
