import React from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiCpu, FiMonitor, FiTarget, FiBook } from 'react-icons/fi';
import './About.css';

const About = () => {
  const cards = [
    { title: 'B.Tech CSE', icon: <FiBook />, desc: 'Final Year Student' },
    { title: 'Full Stack Dev', icon: <FiMonitor />, desc: 'React & Spring Boot' },
    { title: 'Java & DSA', icon: <FiCode />, desc: 'Problem Solving' },
    { title: 'AI / ML', icon: <FiCpu />, desc: 'Data & Intelligence' },
    { title: 'Goal-Oriented', icon: <FiTarget />, desc: 'Building Solutions' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="about" className="section about-section">
      <motion.div 
        className="section-label"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px" }}
      >
        01 &mdash; ABOUT
      </motion.div>
      
      <div className="about-grid">
        <motion.div 
          className="about-left"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "0px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Building Digital Experiences & <br/> Intelligent Solutions</h2>
          <p className="about-text">
            I'm a dedicated <strong className="text-accent">Final Year Computer Science Student</strong> who loves transforming complex problems into elegant, user-friendly solutions. 
            While my journey started with front-end development, I am currently expanding my expertise in <strong className="text-accent">React, Spring Boot, Java</strong> and Data Structures to build scalable and efficient software systems.
          </p>
          <p className="about-text">
            My passion lies at the intersection of modern web development and artificial intelligence, striving to create applications that are not only beautiful but also smart.
          </p>
          
          <motion.div 
            className="about-cards"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "0px" }}
          >
            {cards.map((card, index) => (
              <motion.div key={index} className="info-card" variants={cardVariants}>
                <div className="info-card-icon">{card.icon}</div>
                <div className="info-card-content">
                  <h3>{card.title}</h3>
                  <p>{card.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div 
          className="about-right"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "0px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="editorial-image-card">
            <div className="editorial-border"></div>
            <img src="/imageinter.jpeg" alt="Angelin Hanna Shibu" className="editorial-image" />
            <div className="editorial-label">
              ANGELIN HANNA SHIBU
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
