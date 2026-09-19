import { useState, useEffect } from 'react';

/**
 * Subtle cursor parallax for desktop only.
 * Returns { x, y } in px — keep strength low (4–16).
 */
export function useMouseParallax(strength = 12) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px) and (pointer: fine)');
    if (!mq.matches) return;

    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * strength;
      const y = (e.clientY / window.innerHeight - 0.5) * strength;
      setOffset({ x, y });
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [strength]);

  return offset;
}
