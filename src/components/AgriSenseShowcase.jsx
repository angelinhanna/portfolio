import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCpu, FiDatabase, FiCloud, FiMap, FiTrendingUp, FiActivity, FiSun } from 'react-icons/fi';
import { FaBrain } from 'react-icons/fa';
import './AgriSenseShowcase.css';

const MODULES = [
  { id: 'soil', name: 'Soil Monitoring', icon: <FiSun />, desc: 'Real-time soil moisture and nutrient analysis' },
  { id: 'weather', name: 'Weather / Climate', icon: <FiCloud />, desc: 'Local weather pattern tracking and forecasting' },
  { id: 'disease', name: 'Disease Detection', icon: <FiActivity />, desc: 'AI-powered crop disease identification' },
  { id: 'yield', name: 'Yield Prediction', icon: <FiTrendingUp />, desc: 'ML models for harvest yield estimation' },
  { id: 'gis', name: 'GIS / Satellite', icon: <FiMap />, desc: 'Satellite imagery for field mapping' },
  { id: 'ai', name: 'AI Assistant', icon: <FaBrain />, desc: 'Intelligent farming recommendations' },
  { id: 'sensor', name: 'Sensor Data', icon: <FiCpu />, desc: 'IoT sensor network integration' },
  { id: 'dashboard', name: 'Farmer Dashboard', icon: <FiDatabase />, desc: 'Centralized data visualization hub' },
];

const DATA_FLOW_STAGES = [
  { id: 'farm', label: '🌱 FARM', desc: 'Real-world agricultural field' },
  { id: 'sensors', label: '📡 SENSORS', desc: 'IoT devices collect data' },
  { id: 'ingestion', label: '☁ DATA INGESTION', desc: 'Cloud pipeline processes telemetry' },
  { id: 'gis', label: '🛰️ GIS / SATELLITE', desc: 'Satellite imagery integration' },
  { id: 'ai', label: '🤖 AI ANALYSIS', desc: 'ML models process and predict' },
  { id: 'prediction', label: '📊 PREDICTION', desc: 'Actionable insights generated' },
  { id: 'smart', label: '🌾 SMART FARMING', desc: 'Data-driven decisions' },
];

const AgriSenseShowcase = () => {
  const [activeModule, setActiveModule] = useState(null);
  const [flowStage, setFlowStage] = useState(0);

  // Auto-advance data flow
  useEffect(() => {
    const timer = setInterval(() => {
      setFlowStage(prev => (prev + 1) % DATA_FLOW_STAGES.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="agrisense-showcase">
      {/* Holographic Header */}
      <div className="agrisense-header">
        <motion.div 
          className="agrisense-badge"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          FINAL YEAR PROJECT
        </motion.div>
        <h2 className="agrisense-title">
          AgriSense <span className="text-accent">X Pro</span>
        </h2>
        <p className="agrisense-subtitle">
          AI-Powered Smart Farming Ecosystem
        </p>
      </div>

      {/* Holographic Module Grid */}
      <div className="holographic-grid">
        {MODULES.map((module, index) => (
          <motion.div
            key={module.id}
            className={`holographic-module ${activeModule === module.id ? 'active' : ''}`}
            onClick={() => setActiveModule(activeModule === module.id ? null : module.id)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="module-icon">{module.icon}</div>
            <h4 className="module-name">{module.name}</h4>
            <AnimatePresence>
              {activeModule === module.id && (
                <motion.div
                  className="module-detail"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <p>{module.desc}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      {/* Cinematic Data Flow */}
      <div className="data-flow-container">
        <h3 className="flow-title">System Architecture</h3>
        <div className="flow-stages">
          {DATA_FLOW_STAGES.map((stage, index) => (
            <React.Fragment key={stage.id}>
              <motion.div
                className={`flow-stage ${flowStage === index ? 'active' : ''}`}
                animate={{
                  opacity: flowStage === index ? 1 : 0.4,
                  scale: flowStage === index ? 1.1 : 1,
                  y: flowStage === index ? -5 : 0,
                }}
                transition={{ duration: 0.5 }}
              >
                <div className="flow-label">{stage.label}</div>
                <div className="flow-desc">{stage.desc}</div>
              </motion.div>
              {index < DATA_FLOW_STAGES.length - 1 && (
                <motion.div
                  className="flow-connector"
                  animate={{
                    opacity: flowStage === index || flowStage === index + 1 ? 1 : 0.2,
                  }}
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Project Overview Section */}
      <div className="agrisense-overview">
        <div className="overview-section">
          <h4>Project Overview</h4>
          <p>
            AgriSense X Pro is a comprehensive machine learning ecosystem designed for predictive crop analysis 
            and real-time IoT sensor monitoring. The system integrates multiple data sources including soil sensors, 
            weather stations, satellite imagery, and AI models to provide actionable agricultural insights.
          </p>
        </div>
        
        <div className="overview-section">
          <h4>Technologies</h4>
          <div className="tech-tags">
            <span className="tech-tag">Machine Learning</span>
            <span className="tech-tag">Python</span>
            <span className="tech-tag">React</span>
            <span className="tech-tag">IoT</span>
            <span className="tech-tag">TensorFlow</span>
            <span className="tech-tag">Node.js</span>
          </div>
        </div>

        <div className="overview-section">
          <h4>AI/ML Capabilities</h4>
          <ul className="capability-list">
            <li>Predictive crop yield modeling</li>
            <li>Disease detection using computer vision</li>
            <li>Soil health analysis</li>
            <li>Weather pattern forecasting</li>
            <li>Automated irrigation recommendations</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AgriSenseShowcase;
