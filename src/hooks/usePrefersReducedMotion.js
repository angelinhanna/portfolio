import { useState, useEffect } from 'react';

export function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handlePrefersReducedMotionChange = (e) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handlePrefersReducedMotionChange);

    return () => {
      mediaQuery.removeEventListener('change', handlePrefersReducedMotionChange);
    };
  }, []);

  return prefersReducedMotion;
}
