import React, { useState, useEffect } from 'react';
import { playStartupChime } from '../utils/startupAudio';
import appIcon from '../assets/icon.png';

const PHASES = [
  { text: 'Initializing workspace', threshold: 0 },
  { text: 'Tuning ambient harmonics', threshold: 35 },
  { text: 'Calibrating focus engine', threshold: 70 },
  { text: 'Entering Flow State', threshold: 95 },
];

export default function SplashScreen({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [phaseText, setPhaseText] = useState(PHASES[0].text);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    // Play warm, soothing focus chime
    playStartupChime();

    // Trigger initial smooth animation entrance on next tick
    const startTimeout = setTimeout(() => {
      setHasStarted(true);
    }, 50);

    const startTime = performance.now();
    const duration = 2600; // Snappy, elegant 2.6s total

    let animationFrameId;

    const tick = (now) => {
      const elapsed = now - startTime;
      const rawPct = Math.min(100, (elapsed / duration) * 100);
      
      // Smooth cubic-bezier-like progression
      const t = rawPct / 100;
      const eased = Math.min(100, Math.round(100 * (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t)));
      
      setProgress(eased);

      // Update elegant phase text
      const currentPhase = [...PHASES].reverse().find(p => eased >= p.threshold);
      if (currentPhase) {
        setPhaseText(currentPhase.text);
      }

      if (rawPct < 100) {
        animationFrameId = requestAnimationFrame(tick);
      } else {
        // Complete & trigger graceful fade-out
        setIsFadingOut(true);
        setTimeout(onFinish, 650);
      }
    };

    animationFrameId = requestAnimationFrame(tick);

    // Global key listener to skip on any keypress
    const handleKeyDown = () => {
      handleSkip();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(startTimeout);
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onFinish]);

  const handleSkip = () => {
    setIsFadingOut(true);
    setTimeout(onFinish, 200);
  };

  return (
    <div
      onClick={handleSkip}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-between py-12 px-8 bg-[#030306] text-white select-none cursor-pointer overflow-hidden transition-all duration-700 ease-out ${
        isFadingOut ? 'opacity-0 scale-[1.02] pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* 
        Ethereal Ambient Light Bloom (Hardware Accelerated)
        Soft, warm breathing aura centered behind the logo
      */}
      <div 
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] rounded-full pointer-events-none transition-all duration-1000 ease-out ${
          hasStarted ? 'opacity-60 scale-100' : 'opacity-0 scale-75'
        }`}
        style={{
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.22) 0%, rgba(168, 85, 247, 0.12) 40%, rgba(0, 0, 0, 0) 70%)',
          willChange: 'transform, opacity',
          transform: 'translate(-50%, -50%) translateZ(0)',
        }}
      />

      {/* Top Subtle Brand Stamp */}
      <div className={`w-full flex items-center justify-center transition-all duration-700 ease-out ${
        hasStarted ? 'opacity-40 translate-y-0' : 'opacity-0 -translate-y-2'
      }`}>
        <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-zinc-400">
          FLOWSTATE // STUDIO
        </span>
      </div>

      {/* Center Stage: Floating Glassmorphic Emblem & Typography */}
      <div className="relative flex flex-col items-center justify-center my-auto z-10">
        
        {/* Emblem Container with Smooth Floating Physics */}
        <div className={`relative flex items-center justify-center transition-all duration-1000 ease-out ${
          hasStarted ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-90 translate-y-4'
        }`}>
          
          {/* Subtle Outer Atmospheric Halo */}
          <div 
            className="absolute -inset-4 rounded-[32px] opacity-40 blur-xl pointer-events-none transition-opacity duration-1000"
            style={{
              background: 'radial-gradient(circle, rgba(6, 182, 212, 0.5) 0%, rgba(217, 70, 239, 0.3) 50%, transparent 75%)'
            }}
          />

          {/* Premium Glass Tile Housing the Icon */}
          <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-3xl p-1 bg-gradient-to-b from-white/[0.12] to-white/[0.02] border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-xl overflow-hidden flex items-center justify-center group">
            
            {/* Specular Light Reflection Sweep */}
            <div 
              className="absolute inset-0 pointer-events-none opacity-40"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.05) 45%, transparent 60%)'
              }}
            />

            {/* App Icon */}
            <img 
              src={appIcon} 
              alt="FlowState Emblem" 
              className="w-full h-full object-cover rounded-2xl transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        </div>

        {/* Brand Title: Minimalist, Wide-Tracked & Refined */}
        <div className={`flex flex-col items-center mt-7 transition-all duration-700 delay-150 ease-out ${
          hasStarted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
        }`}>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[0.32em] uppercase text-white drop-shadow-[0_2px_20px_rgba(255,255,255,0.15)]">
            FLOW<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-400">STATE</span>
          </h1>
          
          {/* Subtle Ambient Pulse Dot + Phase Label */}
          <div className="flex items-center gap-2 mt-3.5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="font-sans text-[11px] font-medium tracking-[0.18em] text-zinc-400 uppercase transition-all duration-300">
              {phaseText}
            </span>
          </div>
        </div>

        {/* 
          Razor-Thin Minimalist Progress Line
          1.5px high with a soft cyan/fuchsia luminescence
        */}
        <div className={`w-64 sm:w-72 mt-8 transition-all duration-700 delay-300 ease-out ${
          hasStarted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
        }`}>
          <div className="w-full h-[2px] bg-white/[0.08] rounded-full overflow-hidden relative">
            <div 
              className="h-full bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-cyan-300 rounded-full transition-all duration-150 ease-out"
              style={{ 
                width: `${progress}%`,
                boxShadow: '0 0 10px rgba(6, 182, 212, 0.8), 0 0 20px rgba(217, 70, 239, 0.5)'
              }}
            />
          </div>
        </div>

      </div>

      {/* Bottom Hint */}
      <div className={`transition-all duration-700 delay-500 ease-out ${
        hasStarted ? 'opacity-40 translate-y-0' : 'opacity-0 translate-y-2'
      }`}>
        <span className="font-mono text-[9px] tracking-[0.25em] text-zinc-500 uppercase">
          PRESS ANY KEY TO SKIP
        </span>
      </div>

    </div>
  );
}
