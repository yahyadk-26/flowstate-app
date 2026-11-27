import React, { useState, useEffect } from 'react';
import SonicRing from './SonicRing';
import { playSonicThemeSong, reduceSonicThemeVolume, playSonicRingSound } from '../utils/sound';

/**
 * Sonic the Hedgehog - Green Hill Zone Act 1 Title Card Transition
 * Plays the Sonic vocal theme from 0:55 to 1:14.
 * When the loading screen finishes loading, reduces volume and lets it finish!
 */
export default function SonicTransition({ onComplete }) {
  const [phase, setPhase] = useState(0); // 0: banner slide, 1: sonic ring spin & title, 2: fade out
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // Start theme song at 0:55 (55s)
    playSonicThemeSong();

    // Stage 0: Banner slides across
    setPhase(0);

    // Stage 1: Full title card reveal at 1.0s
    const t1 = setTimeout(() => {
      setPhase(1);
    }, 1000);

    // Stage 2: Fade out at 5.5s
    const t2 = setTimeout(() => {
      setIsFadingOut(true);
      reduceSonicThemeVolume(); // Reduce volume a bit as transition ends
    }, 5500);

    // Stage 3: Complete transition at 6.2s
    const t3 = setTimeout(() => {
      reduceSonicThemeVolume(); // Reduce volume and let it finish playing to 1:14
      onComplete();
    }, 6200);

    const handleSkip = () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      reduceSonicThemeVolume();
      playSonicRingSound();
      setIsFadingOut(true);
      setTimeout(onComplete, 200);
    };

    window.addEventListener('keydown', handleSkip);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      window.removeEventListener('keydown', handleSkip);
    };
  }, [onComplete]);

  const handleSkipClick = () => {
    reduceSonicThemeVolume();
    playSonicRingSound();
    setIsFadingOut(true);
    setTimeout(onComplete, 180);
  };

  return (
    <div
      onClick={handleSkipClick}
      className={`fixed inset-0 z-[120] flex flex-col items-center justify-between p-6 sm:p-8 bg-[#0a1128] text-white select-none cursor-pointer overflow-hidden transition-all duration-700 ease-out ${
        isFadingOut ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Dynamic Green Hill Zone Checkerboard Horizon Background */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          background: 'linear-gradient(to bottom, #1e3a8a 0%, #2563eb 45%, #059669 46%, #10b981 50%, #92400e 51%, #78350f 100%)',
        }}
      />

      {/* Classic Sonic Checkerboard Grid Pattern on the ground */}
      <div 
        className="absolute bottom-0 inset-x-0 h-1/2 opacity-25 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(45deg, #451a03 25%, transparent 25%), 
            linear-gradient(-45deg, #451a03 25%, transparent 25%), 
            linear-gradient(45deg, transparent 75%, #451a03 75%), 
            linear-gradient(-45deg, transparent 75%, #451a03 75%)
          `,
          backgroundSize: '36px 36px',
          backgroundPosition: '0 0, 0 18px, 18px -18px, -18px 0px'
        }}
      />

      {/* Top Sega Style Telemetry */}
      <div className="w-full flex items-center justify-between text-[11px] font-mono tracking-[0.25em] text-yellow-400 uppercase z-10 font-bold">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 animate-ping" />
          <span>SEGA // SONIC THE HEDGEHOG</span>
        </div>
        <div className="text-cyan-300 tracking-wider">
          SCORE: 50,000 // RINGS: 99
        </div>
      </div>

      {/* Center Stage: Title Card Banner */}
      <div className="relative flex flex-col items-center justify-center my-auto z-10 text-center">
        {/* Floating 3D Sonic Ring */}
        <div className="mb-4 animate-bounce" style={{ animationDuration: '2s' }}>
          <SonicRing className="w-40 h-40 sm:w-52 sm:h-52" glowing={true} />
        </div>

        {/* Iconic Green Hill Zone Act 1 Red/Yellow Banner */}
        <div className="relative">
          <div className="px-8 sm:px-12 py-3 sm:py-4 rounded-3xl bg-gradient-to-r from-red-600 via-amber-500 to-yellow-400 border-4 border-white shadow-[0_0_50px_rgba(250,204,21,0.6)] transform -rotate-1">
            <span className="text-3xl sm:text-6xl font-black font-display tracking-wider text-white drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)] uppercase">
              GREEN HILL
            </span>
          </div>
          
          <div className="mt-2.5 inline-block px-6 py-1.5 rounded-full bg-blue-600 border-2 border-white shadow-xl transform rotate-2">
            <span className="text-xl sm:text-2xl font-black font-mono tracking-widest text-yellow-300">
              ZONE // ACT 1
            </span>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2 text-xs sm:text-sm font-mono font-bold tracking-widest text-yellow-300 bg-black/60 px-4 py-1.5 rounded-full border border-yellow-400/40 backdrop-blur-md">
          <span>⚡</span>
          <span>GOTTA GO FAST // LOCK IN FOR AN S-RANK!</span>
          <span>⚡</span>
        </div>
      </div>

      {/* Bottom Hint */}
      <div className="text-[10px] font-mono tracking-widest text-zinc-300 z-10 flex items-center gap-2 bg-black/50 px-3 py-1 rounded-full border border-white/10">
        <span>PRESS ANY KEY TO SPIN DASH IN</span>
        <span className="px-1.5 py-0.5 rounded bg-yellow-400 text-black font-bold">START</span>
      </div>
    </div>
  );
}
