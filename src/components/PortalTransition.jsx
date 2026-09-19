import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import './PortalTransition.css';

const PortalTransition = ({ trigger, onComplete }) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [phase, setPhase] = useState('idle');

  useEffect(() => {
    if (trigger && !prefersReducedMotion) {
      setPhase('gathering');
      
      const gatherTimer = setTimeout(() => setPhase('portal'), 400);
      const emergeTimer = setTimeout(() => {
        setPhase('emerging');
        setTimeout(() => {
          setPhase('idle');
          onComplete?.();
        }, 300);
      }, 900);

      return () => {
        clearTimeout(gatherTimer);
        clearTimeout(emergeTimer);
      };
    } else if (trigger && prefersReducedMotion) {
      // Immediate transition for reduced motion
      onComplete?.();
    }
  }, [trigger, prefersReducedMotion, onComplete]);

  if (prefersReducedMotion || phase === 'idle') return null;

  return (
    <div className="portal-overlay">
      <AnimatePresence>
        {phase === 'gathering' && (
          <motion.div
            className="portal-particles"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
        {phase === 'portal' && (
          <motion.div
            className="portal-circle"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.5, opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
          />
        )}
        {phase === 'emerging' && (
          <motion.div
            className="portal-emerge"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default PortalTransition;
