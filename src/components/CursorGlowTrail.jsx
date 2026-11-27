import React, { useRef, useEffect } from 'react';
import { THEMES } from './BackgroundMesh';

export default function CursorGlowTrail({ themeKey }) {
  const canvasRef = useRef(null);
  const theme = THEMES[themeKey] || THEMES.cyberpunk;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    let animationId = null;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let resizeTimeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      }, 100);
    };
    window.addEventListener('resize', handleResize, { passive: true });

    const particles = [];
    let lastSpawn = 0;

    const hexToRgb = (hex) => {
      const clean = (hex || '#06b6d4').replace('#', '');
      const bigint = parseInt(clean, 16);
      return {
        r: (bigint >> 16) & 255,
        g: (bigint >> 8) & 255,
        b: bigint & 255,
      };
    };

    const rgb = hexToRgb(theme.accent || '#06b6d4');

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;

        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        const alpha = p.life;
        const currentSize = p.size * p.life;

        // Outer neon aura
        ctx.fillStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha * 0.4})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, currentSize * 2, 0, Math.PI * 2);
        ctx.fill();

        // Inner glowing stardust core
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.85})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, currentSize * 0.7, 0, Math.PI * 2);
        ctx.fill();
      }

      // If all particles have faded, sleep RAF to save 100% CPU/GPU
      if (particles.length > 0) {
        animationId = requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, width, height);
        animationId = null;
      }
    };

    const handleMouseMove = (e) => {
      const now = performance.now();
      if (now - lastSpawn > 40 && particles.length < 16) {
        lastSpawn = now;
        particles.push({
          x: e.clientX,
          y: e.clientY,
          vx: (Math.random() - 0.5) * 0.6,
          vy: (Math.random() - 0.5) * 0.6 - 0.2,
          size: Math.random() * 2.5 + 2,
          life: 1.0,
          decay: 0.04,
        });

        if (!animationId) {
          animationId = requestAnimationFrame(render);
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimeout);
    };
  }, [theme.accent]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50 overflow-hidden"
    />
  );
}
