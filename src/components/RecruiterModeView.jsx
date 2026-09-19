import React from 'react';
import { useRecruiterMode } from '../context/RecruiterModeContext';
import './RecruiterModeView.css';

const RecruiterModeView = () => {
  const { toggleRecruiterMode } = useRecruiterMode();

  const skills = {
    'Languages': ['Java', 'Python', 'JavaScript', 'C'],
    'Frameworks': ['React.js', 'Spring Boot'],
    'Databases': ['SQL', 'MongoDB', 'SQLite'],
    'Other': ['DSA', 'AI/ML', 'Git & GitHub']
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="recruiter-view">
      {/* Header */}
      <header className="recruiter-header">
        <div className="recruiter-nav">
          <button onClick={() => scrollToSection('profile')} className="nav-link">Profile</button>
          <button onClick={() => scrollToSection('skills')} className="nav-link">Skills</button>
          <button onClick={() => scrollToSection('project')} className="nav-link">Project</button>
          <button onClick={() => scrollToSection('education')} className="nav-link">Education</button>
          <button onClick={() => scrollToSection('experience')} className="nav-link">Experience</button>
          <button onClick={() => scrollToSection('contact')} className="nav-link">Contact</button>
        </div>
        <button onClick={toggleRecruiterMode} className="exit-btn">
          Exit Recruiter Mode
        </button>
      </header>

      {/* Main Content */}
      <main className="recruiter-main">
        {/* Profile Section */}
        <section id="profile" className="recruiter-section">
          <h1 className="recruiter-name">ANGELIN HANNA SHIBU</h1>
          <p className="recruiter-role">Final-Year Computer Science Engineering Student</p>
          
          <div className="recruiter-summary">
            <h2>Professional Summary</h2>
            <p>
              Passionate Computer Science Engineering student with strong foundation in software development,
              algorithms, and data structures. Experienced in building full-stack applications using React.js,
              Spring Boot, and various databases. Committed to continuous learning and solving complex problems
              through innovative solutions.
            </p>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="recruiter-section">
          <h2>Technical Skills</h2>
          <div className="skills-grid">
            {Object.entries(skills).map(([category, skillList]) => (
              <div key={category} className="skill-category">
                <h3>{category}</h3>
                <div className="skill-tags">
                  {skillList.map(skill => (
                    <span key={skill} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Project Section */}
        <section id="project" className="recruiter-section featured-project">
          <h2>Featured Project</h2>
          <div className="project-card">
            <h3>AgriSense X Pro</h3>
            <p className="project-subtitle">AI-Powered Smart Farming Ecosystem</p>
            
            <div className="project-description">
              <p>
                A comprehensive smart farming solution that leverages IoT sensors, AI/ML algorithms, and satellite imagery
                to provide farmers with real-time insights and actionable recommendations for optimal crop management.
              </p>
            </div>

            <div className="project-features">
              <h4>Key Features</h4>
              <ul>
                <li>Real-time soil moisture and nutrient monitoring</li>
                <li>Weather pattern tracking and forecasting</li>
                <li>AI-powered crop disease identification</li>
                <li>ML-based yield prediction models</li>
                <li>Satellite imagery integration for field mapping</li>
                <li>Centralized farmer dashboard with data visualization</li>
              </ul>
            </div>

            <div className="project-tech">
              <h4>Technologies Used</h4>
              <div className="tech-tags">
                <span className="tech-tag">React.js</span>
                <span className="tech-tag">Spring Boot</span>
                <span className="tech-tag">Python</span>
                <span className="tech-tag">TensorFlow</span>
                <span className="tech-tag">MongoDB</span>
                <span className="tech-tag">IoT Sensors</span>
              </div>
            </div>

            <div className="project-role">
              <h4>My Contribution</h4>
              <p>
                Developed the full-stack application, implemented AI/ML models for disease detection and yield prediction,
                integrated IoT sensor data pipeline, and created the farmer dashboard interface.
              </p>
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="recruiter-section">
          <h2>Education</h2>
          <div className="education-item">
            <div className="edu-header">
              <h3>B.Tech — Computer Science & Engineering</h3>
              <span className="edu-year">2022 — 2027</span>
            </div>
            <p className="edu-institution">St Thomas College of Engineering and Technology</p>
            <p className="edu-grade">Current CGPA: 9.4 / 10 · Final Year</p>
            <p className="edu-detail">
              Core focus on software systems, full-stack development, and intelligent applications.
            </p>
          </div>
          
          <div className="education-item">
            <div className="edu-header">
              <h3>Higher Secondary (Class 12)</h3>
              <span className="edu-year">2021 — 2023</span>
            </div>
            <p className="edu-institution">Padmanabhodayam Higher Secondary School</p>
            <p className="edu-grade">Grade: 97% · Kerala Board</p>
          </div>

          <div className="education-item">
            <div className="edu-header">
              <h3>Secondary (Class 10)</h3>
              <span className="edu-year">2020 — 2021</span>
            </div>
            <p className="edu-institution">Sree Narayana Vidya Peedtom Senior Secondary School</p>
            <p className="edu-grade">Grade: 93% · CBSE</p>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="recruiter-section">
          <h2>Experience</h2>
          <div className="experience-item">
            <div className="exp-header">
              <h3>Full Stack Developer Intern</h3>
              <span className="exp-year">2023 — Present</span>
            </div>
            <p className="exp-company">Tech Startup</p>
            <p className="exp-detail">
              Developed and maintained web applications using React.js and Spring Boot. Collaborated with cross-functional
              teams to deliver high-quality software solutions.
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="recruiter-section">
          <h2>Contact</h2>
          <div className="contact-info">
            <div className="contact-item">
              <span className="contact-label">Email:</span>
              <a href="mailto:angelinhanna64@gmail.com" className="contact-link">angelinhanna64@gmail.com</a>
            </div>
            <div className="contact-item">
              <span className="contact-label">Phone:</span>
              <span className="contact-value">+91 9207419864</span>
            </div>
            <div className="contact-item">
              <span className="contact-label">Location:</span>
              <span className="contact-value">Kerala, India</span>
            </div>
            <div className="contact-item">
              <span className="contact-label">GitHub:</span>
              <a href="https://github.com/angelinhanna" target="_blank" rel="noopener noreferrer" className="contact-link">
                github.com/angelinhanna
              </a>
            </div>
            <div className="contact-item">
              <span className="contact-label">LinkedIn:</span>
              <a href="https://linkedin.com/in/angelinhanna" target="_blank" rel="noopener noreferrer" className="contact-link">
                linkedin.com/in/angelinhanna
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="recruiter-footer">
        <p>© 2024 Angelin Hanna Shibu. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default RecruiterModeView;
