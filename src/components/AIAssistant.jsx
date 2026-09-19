import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMessageSquare, FiX, FiSend, FiCpu } from 'react-icons/fi';
import './AIAssistant.css';

// Portfolio knowledge base
const PORTFOLIO_DATA = {
  name: 'Angelin Hanna Shibu',
  role: 'Final Year Computer Science Student',
  education: 'B.Tech Computer Science & Engineering at St Thomas College of Engineering and Technology (2022-2027, CGPA: 9.4/10)',
  skills: ['Java', 'Python', 'JavaScript', 'React', 'Spring Boot', 'DSA', 'SQL', 'MongoDB', 'AI/ML', 'Data Structures', 'Problem Solving'],
  projects: [
    { name: 'AgriSense X Pro', desc: 'AI-Powered Smart Farming ecosystem with ML and IoT' },
    { name: 'Jobora', desc: 'Smart Resume Analyzer using AI and NLP' },
    { name: 'JJ Photography', desc: 'Premium photography portfolio website' },
    { name: 'Personal Portfolio', desc: 'Cinematic portfolio with React and animations' }
  ],
  experience: [
    'Data Science & ML Intern at Techmaghi',
    'Web & Mobile Development Intern at Corizo',
    'Machine Learning Intern at Keltron'
  ],
  contact: {
    email: 'angelinhanna64@gmail.com',
    phone: '+91 9207419864',
    location: 'Kerala, India'
  },
  github: 'https://github.com/angelinhanna',
  linkedin: 'Available in contact section'
};

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { type: 'assistant', text: 'Hi! I\'m Angelin\'s Portfolio AI. Ask me anything about her skills, projects, experience, or how to contact her!' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const generateResponse = (query) => {
    const lowerQuery = query.toLowerCase();
    
    // Skills
    if (lowerQuery.includes('skill') || lowerQuery.includes('technology') || lowerQuery.includes('tech')) {
      return `Angelin is proficient in: ${PORTFOLIO_DATA.skills.join(', ')}.`;
    }
    
    // Projects
    if (lowerQuery.includes('project')) {
      return `Angelin has built several projects including:\n${PORTFOLIO_DATA.projects.map(p => `• ${p.name}: ${p.desc}`).join('\n')}`;
    }
    
    // AgriSense specific
    if (lowerQuery.includes('agrisense')) {
      const agrisense = PORTFOLIO_DATA.projects.find(p => p.name.toLowerCase().includes('agrisense'));
      return `AgriSense X Pro is Angelin's major final-year project - an AI-Powered Smart Farming ecosystem using Machine Learning and IoT for predictive crop analysis and real-time sensor monitoring.`;
    }
    
    // Experience
    if (lowerQuery.includes('experience') || lowerQuery.includes('intern') || lowerQuery.includes('work')) {
      return `Angelin's experience includes:\n${PORTFOLIO_DATA.experience.map(e => `• ${e}`).join('\n')}`;
    }
    
    // Education
    if (lowerQuery.includes('education') || lowerQuery.includes('study') || lowerQuery.includes('college')) {
      return PORTFOLIO_DATA.education;
    }
    
    // Contact
    if (lowerQuery.includes('contact') || lowerQuery.includes('email') || lowerQuery.includes('phone')) {
      return `You can contact Angelin at:\n• Email: ${PORTFOLIO_DATA.contact.email}\n• Phone: ${PORTFOLIO_DATA.contact.phone}\n• Location: ${PORTFOLIO_DATA.contact.location}`;
    }
    
    // GitHub
    if (lowerQuery.includes('github')) {
      return `Check out Angelin's GitHub: ${PORTFOLIO_DATA.github}`;
    }
    
    // LinkedIn
    if (lowerQuery.includes('linkedin')) {
      return `LinkedIn profile details are available in the Contact section of the portfolio.`;
    }
    
    // About
    if (lowerQuery.includes('about') || lowerQuery.includes('who') || lowerQuery.includes('angelin')) {
      return `${PORTFOLIO_DATA.name} is a ${PORTFOLIO_DATA.role} passionate about Full Stack Development, Java, React, and AI/ML.`;
    }
    
    // Default fallback
    return "I don't see that information in Angelin's portfolio. You can ask about her skills, projects, experience, education, or contact details.";
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { type: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = generateResponse(input);
      setMessages(prev => [...prev, { type: 'assistant', text: response }]);
      setIsTyping(false);
    }, 800);
  };

  return (
    <>
      <button 
        className="ai-assistant-trigger"
        onClick={() => setIsOpen(true)}
        aria-label="Open AI Assistant"
      >
        <FiMessageSquare />
        <span className="ai-label">Ask Portfolio AI</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="ai-assistant-overlay" onClick={() => setIsOpen(false)}>
            <motion.div
              className="ai-assistant-container"
              onClick={e => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 50 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <div className="ai-assistant-header">
                <div className="ai-header-left">
                  <div className="ai-icon">
                    <FiCpu />
                  </div>
                  <div>
                    <h3>Portfolio AI</h3>
                    <p>Ask about Angelin's skills, projects, and experience</p>
                  </div>
                </div>
                <button 
                  className="ai-close-btn"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close"
                >
                  <FiX />
                </button>
              </div>

              <div className="ai-messages">
                {messages.map((msg, i) => (
                  <motion.div
                    key={i}
                    className={`ai-message ${msg.type}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {msg.text.split('\n').map((line, j) => (
                      <p key={j}>{line}</p>
                    ))}
                  </motion.div>
                ))}
                {isTyping && (
                  <motion.div
                    className="ai-message assistant typing"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <span className="typing-dots">
                      <span></span>
                      <span></span>
                      <span></span>
                    </span>
                  </motion.div>
                )}
                <div ref={messagesEndRef} />
              </div>

              <form className="ai-input-form" onSubmit={handleSend}>
                <input
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  placeholder="Ask about skills, projects, experience..."
                  className="ai-input"
                  autoComplete="off"
                />
                <button 
                  type="submit" 
                  className="ai-send-btn"
                  disabled={!input.trim()}
                  aria-label="Send message"
                >
                  <FiSend />
                </button>
              </form>

              <div className="ai-suggestions">
                <span>Try asking:</span>
                <button 
                  onClick={() => setInput('What technologies does Angelin know?')}
                  className="suggestion-btn"
                >
                  Technologies
                </button>
                <button 
                  onClick={() => setInput('Tell me about AgriSense X Pro')}
                  className="suggestion-btn"
                >
                  AgriSense X Pro
                </button>
                <button 
                  onClick={() => setInput('What is her experience?')}
                  className="suggestion-btn"
                >
                  Experience
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIAssistant;
