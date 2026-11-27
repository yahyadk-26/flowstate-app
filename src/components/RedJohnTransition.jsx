import React, { useState, useEffect } from 'react';

/**
 * Cinematic Red John Transition Animation
 * Synchronized with the audio track from 0:04 to end:
 * - 0.0s - 2.5s: Hand-painted outer circle traces in with acoustic guitar riff
 * - 2.5s - 4.8s: Eyes & sinister bloody grin paint in; Tyger Tyger quote fades in
 * - 4.8s - 6.5s: Orchestral string climax hits; intense crimson bloom & flash
 * - 6.5s - 7.5s: Graceful fade-out into the transformed Red John workspace
 */
export default function RedJohnTransition({ onComplete }) {
  const [phase, setPhase] = useState(0); // 0: drawing circle, 1: eyes & smile, 2: climax bloom, 3: fade out
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // Stage 1: Circle drawing begins immediately (0s)
    setPhase(0);

    // Stage 2: Eyes and smile paint on at 2.4s (bass entry)
    const t1 = setTimeout(() => {
      setPhase(1);
    }, 2400);

    // Stage 3: Orchestral climax hits at ~5.0s
    const t2 = setTimeout(() => {
      setPhase(2);
    }, 5000);

    // Stage 4: Fade out starts at ~6.6s
    const t3 = setTimeout(() => {
      setIsFadingOut(true);
    }, 6600);

    // Stage 5: Complete transition at 7.3s
    const t4 = setTimeout(() => {
      onComplete();
    }, 7300);

    const handleSkip = () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      setIsFadingOut(true);
      setTimeout(onComplete, 250);
    };

    window.addEventListener('keydown', handleSkip);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      window.removeEventListener('keydown', handleSkip);
    };
  }, [onComplete]);

  const handleSkipClick = () => {
    setIsFadingOut(true);
    setTimeout(onComplete, 200);
  };

  return (
    <div
      onClick={handleSkipClick}
      className={`fixed inset-0 z-[120] flex flex-col items-center justify-between p-8 bg-[#030306] text-white select-none cursor-pointer overflow-hidden transition-all duration-700 ease-out ${
        isFadingOut ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* 
        Dramatic Dark Noir Wall Vignette
        Atmospheric blood-red illumination
      */}
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-1000"
        style={{
          background: 'radial-gradient(circle at center, rgba(153, 27, 27, 0.3) 0%, rgba(69, 10, 10, 0.4) 45%, rgba(3, 3, 6, 0.98) 80%)',
        }}
      />

      {/* Climax Flash Burst at ~5.0s */}
      <div 
        className={`absolute inset-0 pointer-events-none transition-opacity duration-500 bg-red-600/20 ${
          phase === 2 ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Top Telemetry Header */}
      <div className="w-full flex items-center justify-between text-[11px] font-mono tracking-[0.25em] text-red-500/80 uppercase z-10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
          <span>CBI // SACRAMENTO DIVISION</span>
        </div>
        <div className="text-zinc-500 tracking-wider">
          CASE FILE: RJ-187
        </div>
      </div>

      {/* Center Stage: The Hand-Painted Red John Smile Drawing */}
      <div className="relative flex flex-col items-center justify-center my-auto z-10">
        
        {/* Glow Behind Smiley */}
        <div 
          className={`absolute w-80 h-80 rounded-full transition-all duration-1000 ${
            phase === 2 
              ? 'opacity-80 scale-125' 
              : phase >= 1 
                ? 'opacity-40 scale-100' 
                : 'opacity-20 scale-90'
          }`}
          style={{
            background: 'radial-gradient(circle, rgba(220, 38, 38, 0.5) 0%, rgba(153, 27, 27, 0.25) 50%, transparent 75%)',
            filter: 'blur(35px)',
            willChange: 'transform, opacity'
          }}
        />

        {/* The Animated SVG Smiley */}
        <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center">
          <svg
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full overflow-visible"
          >
            <defs>
              <filter id="transitionBloodGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <g filter="url(#transitionBloodGlow)">
              {/* 
                1. Hand-Painted Outer Circle
                Animates drawing stroke over 2.4s matching the opening guitar riff
              */}
              <path
                d="M 52 11 
                   C 72 10, 89 25, 90 48
                   C 91 70, 75 89, 51 90
                   C 27 91, 10 74, 11 50
                   C 12 28, 29 13, 47 11
                   C 50 10.6, 54 11.2, 57 12"
                stroke="#dc2626"
                strokeWidth="5.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  strokeDasharray: 300,
                  strokeDashoffset: phase === 0 ? 0 : 0,
                  animation: 'drawCircleStroke 2.4s cubic-bezier(0.4, 0, 0.2, 1) forwards'
                }}
              />

              {/* Drips appearing with circle */}
              <path
                d="M 50 90 Q 51 95 50.5 98 Q 50 99 49.5 97 Z"
                fill="#dc2626"
                className={`transition-opacity duration-700 ${phase >= 1 ? 'opacity-90' : 'opacity-0'}`}
              />
              <path
                d="M 72 82 Q 74 86 73.5 88 Q 73 89 72.5 87 Z"
                fill="#dc2626"
                className={`transition-opacity duration-700 ${phase >= 1 ? 'opacity-80' : 'opacity-0'}`}
              />

              {/* 
                2. Left & Right Finger Dab Eyes
                Appear at Phase 1 (2.4s)
              */}
              <g className={`transition-all duration-500 ${phase >= 1 ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}>
                <path
                  d="M 33 37 C 34 34, 38 34, 39 37 C 40 40, 35 43, 33 41 C 32 39.5, 32.5 38, 33 37 Z"
                  fill="#ef4444"
                />
                <path
                  d="M 62 36 C 63 33, 67 33, 68 36 C 69 39.5, 65 42.5, 62.5 41 C 61.5 39.5, 61.5 37.5, 62 36 Z"
                  fill="#ef4444"
                />
              </g>

              {/* 
                3. The Iconic Sinister Grin
                Draws across from left to right at Phase 1
              */}
              <path
                d="M 28 58 
                   C 36 73, 64 74, 73 57
                   C 75 54, 76 56, 74 59
                   C 64 77, 34 76, 26 60
                   C 25 58, 27 56, 28 58 Z"
                fill="#ef4444"
                className={`transition-all duration-700 ${
                  phase >= 1 ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                }`}
              />
            </g>
          </svg>
        </div>

        {/* Tyger, Tyger Poem / Subtitle */}
        <div className="flex flex-col items-center mt-6 text-center">
          <p className={`font-mono text-sm sm:text-base tracking-[0.2em] uppercase text-red-300 font-bold transition-all duration-700 ${
            phase >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}>
            {phase === 2 ? '"HE IS MAN... MORE THAN MAN."' : '"TYGER, TYGER, BURNING BRIGHT..."'}
          </p>
          
          <p className={`font-sans text-xs tracking-[0.25em] uppercase text-zinc-500 mt-2 transition-all duration-700 delay-150 ${
            phase >= 1 ? 'opacity-70 translate-y-0' : 'opacity-0 translate-y-2'
          }`}>
            {phase === 2 ? 'RED JOHN PROTOCOL ENGAGED' : 'IN THE FORESTS OF THE NIGHT'}
          </p>
        </div>

      </div>

      {/* Bottom Hint */}
      <div className="text-[10px] font-mono tracking-[0.3em] uppercase text-zinc-600 z-10">
        PRESS ANY KEY OR CLICK TO SKIP
      </div>

      {/* Embedded CSS for the Stroke Drawing Animation */}
      <style>{`
        @keyframes drawCircleStroke {
          0% {
            stroke-dashoffset: 300;
            opacity: 0.2;
          }
          10% {
            opacity: 1;
          }
          100% {
            stroke-dashoffset: 0;
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
