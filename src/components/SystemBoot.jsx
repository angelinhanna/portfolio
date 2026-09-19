import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useRecruiterMode } from '../context/RecruiterModeContext';
import './SystemBoot.css';

const BOOT_STAGES = [
  { text: 'INITIALIZING...', delay: 0 },
  { text: 'AI MODULE ........ OK', delay: 200 },
  { text: 'FULL STACK ....... OK', delay: 400 },
  { text: 'DSA ENGINE ....... OK', delay: 600 },
  { text: 'PROJECT SYSTEM ... OK', delay: 800 },
  { text: 'PORTFOLIO ........ READY', delay: 1000 },
];

const SystemBoot = ({ onComplete }) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { isRecruiterMode } = useRecruiterMode();
  const [currentStage, setCurrentStage] = useState(0);
  const [showName, setShowName] = useState(false);
  const [skipped, setSkipped] = useState(false);

  useEffect(() => {
    // Check if already booted this session
    const hasBooted = sessionStorage.getItem('hasBooted');
    if (hasBooted || prefersReducedMotion || isRecruiterMode) {
      onComplete?.();
      return;
    }

    const stageTimers = BOOT_STAGES.map((stage, index) => 
      setTimeout(() => {
        setCurrentStage(index + 1);
        if (index === BOOT_STAGES.length - 1) {
          setTimeout(() => {
            setShowName(true);
            setTimeout(() => {
              sessionStorage.setItem('hasBooted', 'true');
              onComplete?.();
            }, 800);
          }, 200);
        }
      }, stage.delay)
    );

    return () => stageTimers.forEach(timer => clearTimeout(timer));
  }, [prefersReducedMotion, isRecruiterMode, onComplete]);

  const handleSkip = () => {
    setSkipped(true);
    sessionStorage.setItem('hasBooted', 'true');
    onComplete?.();
  };

  if (prefersReducedMotion || isRecruiterMode || skipped) return null;

  return (
    <div className="system-boot-overlay">
      <div className="boot-content">
        <div className="boot-stages">
          {BOOT_STAGES.slice(0, currentStage).map((stage, index) => (
            <motion.div
              key={index}
              className="boot-stage"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              {stage.text}
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {showName && (
            <motion.div
              className="boot-name"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.2 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              ANGELIN HANNA SHIBU
            </motion.div>
          )}
        </AnimatePresence>

        {!showName && (
          <button className="boot-skip" onClick={handleSkip}>
            Skip
          </button>
        )}
      </div>
    </div>
  );
};

export default SystemBoot;
