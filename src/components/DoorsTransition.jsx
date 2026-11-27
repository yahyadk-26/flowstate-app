import React, { useState, useEffect } from 'react';
import SeekEye from './SeekEye';
import { playDoorsElevatorMusic, stopDoorsElevatorMusic } from '../utils/sound';

/**
 * Cinematic Roblox DOORS Transition
 * Synchronized with the iconic Doors Elevator Jam ending melody & chime:
 * - 0.0s - 1.5s: Hotel lights flicker violently (Rush incoming effect) with elevator Rhodes chords
 * - 1.5s - 3.8s: Door numbers tick: DOOR 001 -> DOOR 050 -> DOOR 100 with jazz elevator melody
 * - 3.8s - 5.5s: Seek's massive eye opens in the dark with the signature ending elevator bell
 * - 5.5s - 6.8s: Graceful fade out into the Doors Hotel study environment
 */
export default function DoorsTransition({ onComplete }) {
  const [phase, setPhase] = useState(0); // 0: flicker, 1: doors counting, 2: seek eye, 3: fade
  const [doorNum, setDoorNum] = useState(1);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // Start the iconic Roblox Doors elevator music immediately
    playDoorsElevatorMusic();

    // Stage 0: Initial flicker
    setPhase(0);

    // Stage 1: Door counting begins at 1.2s
    const t1 = setTimeout(() => {
      setPhase(1);
    }, 1200);

    // Stage 2: Seek Eye reveals at 3.5s
    const t2 = setTimeout(() => {
      setPhase(2);
    }, 3500);

    // Stage 3: Fade out begins at 5.5s
    const t3 = setTimeout(() => {
      setIsFadingOut(true);
    }, 5500);

    // Stage 4: Finish at 6.2s
    const t4 = setTimeout(() => {
      stopDoorsElevatorMusic();
      onComplete();
    }, 6200);

    const handleSkip = () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      stopDoorsElevatorMusic();
      setIsFadingOut(true);
      setTimeout(onComplete, 200);
    };

    window.addEventListener('keydown', handleSkip);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      stopDoorsElevatorMusic();
      window.removeEventListener('keydown', handleSkip);
    };
  }, [onComplete]);

  // Animate door numbers ticking up
  useEffect(() => {
    if (phase !== 1) return;
    const interval = setInterval(() => {
      setDoorNum(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.floor(Math.random() * 8 + 3);
      });
    }, 80);
    return () => clearInterval(interval);
  }, [phase]);

  const handleSkipClick = () => {
    stopDoorsElevatorMusic();
    setIsFadingOut(true);
    setTimeout(onComplete, 180);
  };

  return (
    <div
      onClick={handleSkipClick}
      className={`fixed inset-0 z-[120] flex flex-col items-center justify-between p-6 sm:p-8 bg-[#070503] text-white select-none cursor-pointer overflow-hidden transition-all duration-700 ease-out ${
        isFadingOut ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Rush Flickering Light Effect */}
      <div 
        className={`absolute inset-0 pointer-events-none transition-opacity duration-75 ${
          phase === 0 ? 'bg-amber-400/15 animate-pulse' : 'bg-transparent'
        }`}
      />

      {/* Atmospheric Dark Hotel Vignette */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at center, rgba(180, 83, 9, 0.22) 0%, rgba(69, 26, 3, 0.35) 45%, rgba(7, 5, 3, 0.98) 85%)',
        }}
      />

      {/* Top Hotel Header */}
      <div className="w-full flex items-center justify-between text-[11px] font-mono tracking-[0.25em] text-amber-500/80 uppercase z-10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
          <span>ROBLOX DOORS // THE HOTEL</span>
        </div>
        <div className="text-zinc-500 tracking-wider">
          ESCAPE THE HOTEL
        </div>
      </div>

      {/* Center Stage Content */}
      <div className="relative flex flex-col items-center justify-center my-auto z-10">
        {phase === 0 && (
          <div className="flex flex-col items-center text-center animate-pulse">
            <span className="text-5xl sm:text-7xl font-mono font-black text-amber-500 drop-shadow-[0_0_35px_rgba(245,158,11,0.8)]">
              LIGHTS FLICKERING
            </span>
            <span className="text-xs sm:text-sm font-mono tracking-widest text-zinc-400 mt-3 uppercase">
              Rush is passing through... Hide in a closet!
            </span>
          </div>
        )}

        {phase === 1 && (
          <div className="flex flex-col items-center text-center">
            <div className="px-6 py-3 rounded-2xl bg-black/80 border-2 border-amber-600/60 shadow-[0_0_40px_rgba(217,119,6,0.5)] mb-3">
              <span className="text-4xl sm:text-6xl font-mono font-black text-amber-400 tracking-wider">
                DOOR {String(Math.min(100, doorNum)).padStart(3, '0')}
              </span>
            </div>
            <span className="text-xs sm:text-sm font-mono text-cyan-300 tracking-widest flex items-center gap-1.5 mt-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              GUIDING LIGHT: SEEK IS AWAKENING
            </span>
          </div>
        )}

        {phase >= 2 && (
          <div className="flex flex-col items-center text-center animate-in fade-in zoom-in-90 duration-700">
            <SeekEye className="w-56 h-56 sm:w-72 sm:h-72 mb-4" glowing={true} color="#f59e0b" opacity={1} />
            <span className="text-2xl sm:text-4xl font-mono font-black tracking-widest text-amber-400 drop-shadow-[0_0_30px_rgba(245,158,11,0.8)] uppercase">
              YOU ENCOUNTERED SEEK
            </span>
            <span className="text-xs sm:text-sm font-mono text-cyan-300/90 tracking-widest mt-2">
              RUN AND DON'T LOOK BACK // REACH DOOR 100
            </span>
          </div>
        )}
      </div>

      {/* Bottom Hint */}
      <div className="text-[10px] font-mono tracking-widest text-zinc-500 z-10 flex items-center gap-2">
        <span>PRESS ANY KEY OR CLICK TO ENTER HOTEL</span>
        <span className="px-1.5 py-0.5 rounded bg-white/10 text-zinc-300">SKIP</span>
      </div>
    </div>
  );
}
