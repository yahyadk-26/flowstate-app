import React, { useRef, useEffect } from 'react';

export default function CosmicStarfield({ isTimerRunning, themeKey }) {
  const canvasRef = useRef(null);
  const isRunningRef = useRef(isTimerRunning);
  const themeKeyRef = useRef(themeKey);

  useEffect(() => {
    isRunningRef.current = isTimerRunning;
  }, [isTimerRunning]);

  useEffect(() => {
    themeKeyRef.current = themeKey;
  }, [themeKey]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    let animationId = null;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let resizeTimer;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      }, 100);
    };
    window.addEventListener('resize', handleResize, { passive: true });

    const starCount = 65;
    const stars = new Float32Array(starCount * 5); // x, y, z, size, alpha per star
    const twinkleSpeeds = new Float32Array(starCount);

    for (let i = 0; i < starCount; i++) {
      const base = i * 5;
      stars[base]     = Math.random() * width;
      stars[base + 1] = Math.random() * height;
      stars[base + 2] = Math.random() * width;
      stars[base + 3] = Math.random() * 1.4 + 0.6;
      stars[base + 4] = Math.random() * 0.6 + 0.2;
      twinkleSpeeds[i] = Math.random() * 0.012 + 0.004;
    }

    let speed = 0.4;
    let lastTime = performance.now();

    const render = (timestamp) => {
      if (document.hidden) {
        animationId = requestAnimationFrame(render);
        return;
      }

      const delta = Math.min(timestamp - lastTime, 40);
      lastTime = timestamp;
      const dt = delta / 16.67;

      const targetSpeed = isRunningRef.current ? 1.6 : 0.4;
      speed += (targetSpeed - speed) * 0.05 * dt;

      ctx.clearRect(0, 0, width, height);

      const halfW = width * 0.5;
      const halfH = height * 0.5;

      for (let i = 0; i < starCount; i++) {
        const base = i * 5;

        stars[base + 2] -= speed * 1.4 * dt;

        if (stars[base + 2] <= 0) {
          stars[base + 2] = width;
          stars[base]     = Math.random() * width;
          stars[base + 1] = Math.random() * height;
        }

        const z = stars[base + 2];
        const k = 250 / z;
        const px = (stars[base] - halfW) * k + halfW;
        const py = (stars[base + 1] - halfH) * k + halfH;

        if (px < 0 || px > width || py < 0 || py > height) continue;

        // Twinkle
        stars[base + 4] += twinkleSpeeds[i] * dt;
        if (stars[base + 4] > 0.85 || stars[base + 4] < 0.2) {
          twinkleSpeeds[i] = -twinkleSpeeds[i];
        }

        const depth = 1 - z / width;
        const currentSize = Math.max(0.5, depth * stars[base + 3] * (isRunningRef.current ? 1.6 : 1.1));
        const currentAlpha = Math.min(1, Math.max(0.05, depth * stars[base + 4]));

        if (isRunningRef.current && speed > 0.9) {
          const streakLen = speed * 3.5;
          const prevPx = px - ((px - halfW) / 32) * streakLen;
          const prevPy = py - ((py - halfH) / 32) * streakLen;
          ctx.strokeStyle = `rgba(255,255,255,${currentAlpha * 0.6})`;
          ctx.lineWidth = currentSize;
          ctx.beginPath();
          ctx.moveTo(prevPx, prevPy);
          ctx.lineTo(px, py);
          ctx.stroke();
        } else {
          ctx.fillStyle = `rgba(255,255,255,${currentAlpha})`;
          ctx.beginPath();
          ctx.arc(px, py, currentSize, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
      clearTimeout(resizeTimer);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: -5, opacity: 0.55 }}
    />
  );
}
