import React, { useEffect, useRef, useState } from 'react';
import './ParticleBackground.css';
import { useMousePosition } from '../hooks/useMousePosition';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const ParticleBackground = () => {
  const canvasRef = useRef(null);
  const { x: mouseX, y: mouseY, isDesktop } = useMousePosition();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [deviceType, setDeviceType] = useState('desktop');

  // Detect device type for responsive particle behavior
  useEffect(() => {
    const getDeviceType = () => {
      const width = window.innerWidth;
      if (width < 768) return 'mobile';
      if (width < 1024) return 'tablet';
      return 'desktop';
    };

    const handleResize = () => {
      setDeviceType(getDeviceType());
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = window.innerWidth;
    let height = window.innerHeight;

    canvas.width = width;
    canvas.height = height;

    // Responsive particle counts based on device type
    const getParticleCount = () => {
      if (prefersReducedMotion) return 15;
      switch (deviceType) {
        case 'mobile': return 25;
        case 'tablet': return 45;
        case 'desktop': return 70;
        default: return 60;
      }
    };

    // Connection distance based on device
    const getConnectionDistance = () => {
      if (prefersReducedMotion) return 0;
      switch (deviceType) {
        case 'mobile': return 0; // No connections on mobile
        case 'tablet': return 80; // Limited connections on tablet
        case 'desktop': return 120; // Full connections on desktop
        default: return 100;
      }
    };

    const particles = [];
    const particleCount = getParticleCount();
    const connectionDistance = getConnectionDistance();
    const mouseInfluenceRadius = deviceType === 'desktop' ? 180 : 0;

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 1.5 + 0.5;
        this.baseX = this.x;
        this.baseY = this.y;
        this.density = (Math.random() * 20) + 1;
        
        // Slower movement for cinematic feel
        const speedMultiplier = prefersReducedMotion ? 0.05 : 0.2;
        this.vx = (Math.random() - 0.5) * speedMultiplier;
        this.vy = (Math.random() - 0.5) * speedMultiplier;
        
        // For smooth return after cursor disturbance
        this.returnSpeed = 0.02;
      }

      update(mx, my) {
        // Natural drifting
        this.x += this.vx;
        this.y += this.vy;

        // Wrap around
        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;

        // Mouse interaction (Gravitational field - subtle attraction/repulsion)
        if (deviceType === 'desktop' && !prefersReducedMotion) {
          let dx = mx - this.x;
          let dy = my - this.y;
          let distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < mouseInfluenceRadius) {
            let forceDirectionX = dx / distance;
            let forceDirectionY = dy / distance;
            let force = (mouseInfluenceRadius - distance) / mouseInfluenceRadius;
            
            // Subtle gravitational pull toward cursor
            let directionX = (forceDirectionX * force * this.density) * 0.3;
            let directionY = (forceDirectionY * force * this.density) * 0.3;
            
            this.x += directionX;
            this.y += directionY;
          }
        }
      }

      draw() {
        // Adaptive color based on theme
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const alpha = isDark ? 0.5 : 0.4;
        ctx.fillStyle = `rgba(239, 68, 68, ${alpha})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.closePath();
        ctx.fill();
      }
    }

    const init = () => {
      particles.length = 0;
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        particles[i].update(mouseX, mouseY);
        particles[i].draw();

        // Connect particles with thin lines if close (only on desktop/tablet)
        if (connectionDistance > 0 && !prefersReducedMotion) {
          for (let j = i + 1; j < particles.length; j++) {
            let dx = particles[i].x - particles[j].x;
            let dy = particles[i].y - particles[j].y;
            let distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < connectionDistance) {
              const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
              const maxAlpha = isDark ? 0.15 : 0.1;
              const alpha = maxAlpha * (1 - distance / connectionDistance);
              
              ctx.beginPath();
              ctx.strokeStyle = `rgba(239, 68, 68, ${alpha})`;
              ctx.lineWidth = 0.5;
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.stroke();
              ctx.closePath();
            }
          }
        }
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    init();
    animate();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      init();
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [mouseX, mouseY, deviceType, prefersReducedMotion]);

  return <canvas ref={canvasRef} className="particle-background" />;
};

export default ParticleBackground;
