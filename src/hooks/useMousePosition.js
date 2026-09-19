import { useState, useEffect } from 'react';

export function useMousePosition() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    setIsDesktop(mediaQuery.matches);
    
    const handleResize = (e) => {
      setIsDesktop(e.matches);
    };
    
    mediaQuery.addEventListener('change', handleResize);

    const updateMousePosition = (e) => {
      if (isDesktop) {
        setMousePosition({ x: e.clientX, y: e.clientY });
      }
    };

    if (isDesktop) {
      window.addEventListener('mousemove', updateMousePosition);
    }

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      mediaQuery.removeEventListener('change', handleResize);
    };
  }, [isDesktop]);

  return { ...mousePosition, isDesktop };
}
