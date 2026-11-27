import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Plus, Sparkles, CheckCircle2, ShieldCheck, ShieldAlert, Clock, Zap, Eye } from 'lucide-react';
import { THEMES } from './BackgroundMesh';
import ProblemCounter from './ProblemCounter';
import SubjectPicker from './SubjectPicker';
import RedJohnSmiley from './RedJohnSmiley';
import SeekEye from './SeekEye';
import SonicRing from './SonicRing';
import { playMentalistIntroTheme, playDoorsThemeSound, playSonicRingSound } from '../utils/sound';

const PRESETS = [
  { label: '25m Focus', minutes: 25 },
  { label: '50m Deep Flow', minutes: 50 },
  { label: '180m Mock Exam', minutes: 180 },
  { label: '15m Sprint', minutes: 15 },
  { label: '5m Rest', minutes: 5 },
];

const RED_JOHN_PRESETS = [
  { label: '25m Deduction', minutes: 25 },
  { label: '50m Mind Palace', minutes: 50 },
  { label: '180m Red John Pursuit', minutes: 180 },
  { label: '15m Interrogation', minutes: 15 },
  { label: '5m Cup of Tea', minutes: 5 },
];

const DOORS_PRESETS = [
  { label: '15m Sneak Past Screech', minutes: 15 },
  { label: '25m Seek Chase', minutes: 25 },
  { label: '50m Door 50 (Figure)', minutes: 50 },
  { label: '100m Door 100 (Electrical)', minutes: 100 },
  { label: '5m Closet Hide', minutes: 5 },
];

const SONIC_PRESETS = [
  { label: '15m Green Hill Act 1', minutes: 15 },
  { label: '25m Chemical Plant', minutes: 25 },
  { label: '50m Death Egg Boss', minutes: 50 },
  { label: '180m Super Sonic Marathon', minutes: 180 },
  { label: '5m Chili Dog Break', minutes: 5 },
];

export default function TimerView({
  themeKey,
  isZenMode,
  shieldEnabled,
  deflectedCount,
  activeSubject,
  setActiveSubject,
  totalSeconds,
  remainingSeconds,
  isRunning,
  isFinished,
  toggleTimer,
  resetTimer,
  setPreset,
  addMinutes,
  solvedCount,
  setSolvedCount,
  incrementSolved
}) {
  const [customInput, setCustomInput] = useState('');
  const [showCustom, setShowCustom] = useState(false);

  const theme = THEMES[themeKey] || THEMES.cyberpunk;
  const isRedJohn = themeKey === 'redjohn';
  const isDoors = themeKey === 'doors';
  const isSonic = themeKey === 'sonic';
  const activePresets = isSonic 
    ? SONIC_PRESETS 
    : isDoors 
      ? DOORS_PRESETS 
      : isRedJohn 
        ? RED_JOHN_PRESETS 
        : PRESETS;

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    const mins = parseInt(customInput, 10);
    if (!isNaN(mins) && mins > 0) {
      setPreset(mins);
      setShowCustom(false);
      setCustomInput('');
    }
  };

  const hours = Math.floor(remainingSeconds / 3600);
  const minutes = Math.floor((remainingSeconds % 3600) / 60);
  const seconds = remainingSeconds % 60;
  const progressPercent = totalSeconds > 0 ? (remainingSeconds / totalSeconds) : 0;

  // Local Time when timer will finish
  const finishDate = new Date(Date.now() + remainingSeconds * 1000);
  const finishTimeStr = finishDate.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

  // High-Resolution SVG Circular progress math (Radius 215 in a 500x500 box)
  const radius = 215;
  const durationMinutes = Math.max(1, Math.round(totalSeconds / 60));
  
  // Safe dynamic scaling: 5m = compact; 25m = standard; 50m = large; 180m = grand hero size!
  // Uses timeProgress (0.0 at <=5m to 1.0 at >=180m)
  const timeProgress = Math.min(1, Math.max(0, (durationMinutes - 5) / 175));
  const dynamicStrokeWidth = Math.round(14 + timeProgress * 8); // 14px to 22px
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progressPercent * circumference);

  // Calculate coordinates of the glowing comet tracer at the tip of the progress bar
  const progressAngle = (progressPercent * 360 - 90) * (Math.PI / 180);
  const tracerX = 250 + radius * Math.cos(progressAngle);
  const tracerY = 250 + radius * Math.sin(progressAngle);

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-4xl mx-auto px-2 sm:px-4 select-none my-auto py-1">
      
      {/* Upper Study Toolstrip (Subject Picker, Problem Counter, Deflected Badge) - shrink-0 to never overlap */}
      {!isZenMode && (
        <div className="relative z-20 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5 w-full mb-2 sm:mb-3 max-w-xl px-1 shrink-0">
          <SubjectPicker 
            activeSubject={activeSubject} 
            setActiveSubject={setActiveSubject} 
            isZenMode={isZenMode} 
          />

          <ProblemCounter 
            themeKey={themeKey} 
            isZenMode={isZenMode} 
            solved={solvedCount}
            setSolved={setSolvedCount}
            increment={incrementSolved}
          />

          {deflectedCount > 0 && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-mono font-semibold">
              <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
              <span>{deflectedCount} Deflected</span>
            </div>
          )}
        </div>
      )}

      {/* Preset Duration Pills (15m, 25m, 50m, 180m etc) - relative z-20 & shrink-0 so circle NEVER covers it */}
      {!isZenMode && (
        <div className="relative z-20 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-2 sm:mb-3 px-1 shrink-0">
          {activePresets.map((p) => {
            const isSelected = totalSeconds === p.minutes * 60;
            return (
              <button
                key={p.minutes}
                onClick={() => setPreset(p.minutes)}
                className={`shiny-bling group px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl sm:rounded-2xl text-[11px] sm:text-xs font-bold tracking-wider transition-all duration-300 border hover:scale-105 active:scale-95 ${
                  isSelected
                    ? `${theme.tagClass} shadow-[0_0_20px_rgba(255,255,255,0.2)] scale-105`
                    : 'bg-white/[0.04] text-zinc-400 border-white/10 hover:bg-white/[0.1] hover:text-white'
                }`}
              >
                <span>{p.label}</span>
              </button>
            );
          })}
          
          <button
            onClick={() => setShowCustom(!showCustom)}
            className="shiny-bling px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl sm:rounded-2xl text-[11px] sm:text-xs font-bold tracking-wider bg-white/[0.04] text-zinc-400 border border-white/10 hover:bg-white/[0.1] hover:text-white transition-all hover:scale-105 active:scale-95"
          >
            Custom...
          </button>
        </div>
      )}

      {/* Custom Duration Popover */}
      {showCustom && !isZenMode && (
        <form onSubmit={handleCustomSubmit} className="relative z-30 flex items-center gap-2 mb-3 bg-black/80 border border-white/20 p-2 rounded-2xl backdrop-blur-xl shadow-2xl shrink-0">
          <input
            type="number"
            min="1"
            max="300"
            placeholder="Minutes..."
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            className="w-24 bg-transparent text-white px-3 py-1 text-sm focus:outline-none placeholder:text-zinc-500 font-mono"
            autoFocus
          />
          <button
            type="submit"
            className={`shiny-bling px-3.5 py-1 rounded-xl text-xs font-bold bg-gradient-to-r text-white ${theme.buttonAccent} hover:scale-105`}
          >
            Set
          </button>
        </form>
      )}

      {/* ========================================================================= */}
      {/* MASSIVE HERO LIVING TIMER - Height is clamped so it NEVER covers buttons */}
      {/* ========================================================================= */}
      <div 
        className="relative z-10 flex items-center justify-center transition-all duration-700 ease-out group shrink-0 my-1 sm:my-2"
        style={{
          width: `clamp(200px, min(60vw + ${Math.round(timeProgress * 50)}px, 42vh), ${300 + Math.round(timeProgress * 130)}px)`,
          height: `clamp(200px, min(60vw + ${Math.round(timeProgress * 50)}px, 42vh), ${300 + Math.round(timeProgress * 130)}px)`,
          maxWidth: 'min(86vw, 42vh, 440px)',
          maxHeight: 'min(86vw, 42vh, 440px)'
        }}
      >
        
        {/* Layer 1: Ambient Ticking Wave Ripple (Expands every second) */}
        {isRunning && (
          <div 
            className="absolute inset-4 rounded-full border border-white/10 animate-ping pointer-events-none opacity-20"
            style={{ borderColor: theme.accent, animationDuration: '3s' }}
          />
        )}

        {/* Layer 2: Deep Breathing Glow Aura behind the numbers (GPU Radial Gradient) */}
        {isRunning && (
          <div 
            className="absolute inset-8 rounded-full opacity-50 pointer-events-none"
            style={{ 
              background: `radial-gradient(circle, ${theme.accent}40 0%, transparent 70%)`,
              willChange: 'transform',
              transform: 'translateZ(0)'
            }}
          />
        )}

        {/* Layer 3: Rotating Ambient Constellation Ring */}
        {isRunning && (
          <div 
            className="absolute inset-2 rounded-full border border-dashed border-white/5 animate-spin-slow pointer-events-none" 
            style={{ animationDuration: '60s' }}
          />
        )}

        {/* SVG Progress Ring */}
        <svg className="w-full h-full transform overflow-visible" viewBox="0 0 500 500">
          <defs>
            <linearGradient id="timerStrokeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="50%" stopColor={theme.accent} />
              <stop offset="100%" stopColor={isDoors ? "#f59e0b" : isRedJohn ? "#7f1d1d" : "#a855f7"} />
            </linearGradient>

            <filter id="tracerGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Chronograph 60-Second Tick Marks */}
          <circle
            cx="250"
            cy="250"
            r="238"
            fill="none"
            stroke="rgba(255, 255, 255, 0.07)"
            strokeWidth="3"
            strokeDasharray="2 22.87"
            className="pointer-events-none"
          />

          {/* Background Track Circle */}
          <circle
            cx="250"
            cy="250"
            r={radius}
            fill="transparent"
            stroke="rgba(255, 255, 255, 0.05)"
            strokeWidth={dynamicStrokeWidth}
          />

          {/* Active Countdown Stroke */}
          <circle
            cx="250"
            cy="250"
            r={radius}
            fill="transparent"
            stroke="url(#timerStrokeGradient)"
            strokeWidth={dynamicStrokeWidth + 2}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transform -rotate-90 origin-center transition-all duration-1000 ease-linear"
            style={{
              filter: `drop-shadow(0 0 ${16 + timeProgress * 12}px ${theme.accent})`
            }}
          />

          {/* Glowing Comet Tracer Head */}
          {isRunning && remainingSeconds > 0 && (
            <g className="transition-all duration-1000 ease-linear pointer-events-none">
              <circle
                cx={tracerX}
                cy={tracerY}
                r={16}
                fill={theme.accent}
                opacity={0.35}
              />
              <circle
                cx={tracerX}
                cy={tracerY}
                r="6"
                fill="#ffffff"
              />
            </g>
          )}
        </svg>

        {/* Center Numbers with Downward Slide-Fade on Each Tick */}
        <div className="absolute flex flex-col items-center justify-center text-center">
          {/* Special Red John Iconic Smiley Watermark behind the countdown */}
          {isRedJohn && (
            <div 
              onClick={(e) => {
                e.stopPropagation();
                playMentalistIntroTheme();
              }}
              className="absolute -z-10 flex items-center justify-center cursor-pointer pointer-events-auto group transition-all duration-1000"
              title="Click to play The Mentalist Intro"
            >
              <RedJohnSmiley 
                className="w-36 h-36 xs:w-44 xs:h-44 sm:w-56 sm:h-56 md:w-64 md:h-64 transition-all duration-700 group-hover:scale-105 active:scale-95" 
                color="#ef4444" 
                opacity={isRunning ? 0.35 : 0.22}
                glowing={isRunning}
              />
            </div>
          )}

          {/* Special Roblox DOORS Seek Eye Watermark behind the countdown */}
          {isDoors && (
            <div 
              onClick={(e) => {
                e.stopPropagation();
                playDoorsThemeSound();
              }}
              className="absolute -z-10 flex items-center justify-center cursor-pointer pointer-events-auto group transition-all duration-1000"
              title="Click to play Roblox Doors Hotel Theme"
            >
              <SeekEye 
                className="w-36 h-36 xs:w-44 xs:h-44 sm:w-56 sm:h-56 md:w-64 md:h-64 transition-all duration-700 group-hover:scale-105 active:scale-95" 
                color="#f59e0b" 
                opacity={isRunning ? 0.40 : 0.25}
                glowing={isRunning}
              />
            </div>
          )}

          {/* Special Sonic the Hedgehog 3D Gold Ring Watermark */}
          {isSonic && (
            <div 
              onClick={(e) => {
                e.stopPropagation();
                playSonicRingSound();
              }}
              className="absolute -z-10 flex items-center justify-center cursor-pointer pointer-events-auto group transition-all duration-1000"
              title="Click to collect Gold Ring (+Ring Chime)"
            >
              <SonicRing 
                className="w-36 h-36 xs:w-44 xs:h-44 sm:w-56 sm:h-56 md:w-64 md:h-64 transition-all duration-700 group-hover:scale-110 active:scale-95" 
                glowing={isRunning}
              />
            </div>
          )}

          {isFinished ? (
            <div className="flex flex-col items-center animate-bounce">
              {isSonic ? (
                <div className="mb-2">
                  <SonicRing className="w-16 h-16" glowing={true} />
                </div>
              ) : isDoors ? (
                <SeekEye className="w-14 h-14 text-amber-500 mb-2 drop-shadow-[0_0_30px_rgba(245,158,11,0.8)]" color="#f59e0b" glowing={true} />
              ) : isRedJohn ? (
                <RedJohnSmiley className="w-14 h-14 text-red-500 mb-2 drop-shadow-[0_0_30px_rgba(239,68,68,0.7)]" color="#ef4444" glowing={true} />
              ) : (
                <CheckCircle2 className="w-14 h-14 text-emerald-400 mb-2 drop-shadow-[0_0_30px_rgba(52,211,153,0.7)]" />
              )}
              <span className={`text-xl sm:text-3xl font-extrabold tracking-tight text-white ${isSonic ? 'glow-cyan text-yellow-300' : isDoors ? 'glow-amber' : isRedJohn ? 'glow-crimson' : 'glow-emerald'}`}>
                {isSonic ? 'Zone Cleared! S-Rank!' : isDoors ? 'Escaped The Hotel!' : isRedJohn ? 'Case Solved.' : 'Session Complete!'}
              </span>
              <span className="text-[11px] sm:text-xs text-zinc-300 mt-1 font-medium font-mono">
                {isSonic ? 'Sonic got through Act 1! Fantastic speed!' : isDoors ? 'Guiding Light: Reached Door 100 safely' : isRedJohn ? 'Have a warm cup of tea, Patrick.' : 'Take a breath & recharge'}
              </span>
            </div>
          ) : (
            <>
              {/* Numerical Countdown Display with Downward Slide-Fade Cascade */}
              <div 
                className={`flex items-center justify-center font-mono font-extrabold tracking-tighter text-white drop-shadow-2xl select-none transition-all duration-300 ${theme.glowClass} ${
                  hours > 0 
                    ? 'text-3xl xs:text-4xl sm:text-6xl md:text-7xl lg:text-[6rem]' 
                    : 'text-4xl xs:text-5xl sm:text-7xl md:text-8xl lg:text-[7rem]'
                }`}
              >
                {/* Hours (if > 0) */}
                {hours > 0 && (
                  <span className="inline-flex overflow-hidden py-1">
                    <span key={hours} className="inline-block animate-tick-cascade">
                      {String(hours).padStart(2, '0')}:
                    </span>
                  </span>
                )}

                {/* Minutes */}
                <span className="inline-flex overflow-hidden py-1">
                  <span key={minutes} className="inline-block animate-tick-cascade">
                    {String(minutes).padStart(2, '0')}
                  </span>
                </span>

                {/* Pulsing Colon */}
                <span 
                  className={`mx-1 inline-block transition-opacity duration-300 ${isRunning ? 'animate-pulse' : ''}`} 
                  style={{ color: theme.accent }}
                >
                  :
                </span>

                {/* Seconds with Smooth Downward Slide & Fade on every tick */}
                <span className="inline-flex overflow-hidden py-1 min-w-[1.25ch]">
                  <span 
                    key={seconds} 
                    className="inline-block animate-tick-cascade"
                  >
                    {String(seconds).padStart(2, '0')}
                  </span>
                </span>
              </div>

              {/* Status & Live Target End Time */}
              <div className="flex flex-col items-center mt-1 sm:mt-2 space-y-1">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  {isRunning && (
                    isSonic ? (
                      <span className="w-2 h-2 rounded-full bg-yellow-400 animate-ping shrink-0" />
                    ) : isDoors ? (
                      <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping shrink-0" />
                    ) : isRedJohn ? (
                      <RedJohnSmiley className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-500 shrink-0" color="#ef4444" glowing={true} />
                    ) : (
                      <Zap className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-cyan-400 animate-pulse fill-cyan-400" />
                    )
                  )}
                  <span className={`text-[9px] sm:text-xs font-bold tracking-[0.16em] sm:tracking-[0.2em] uppercase font-mono ${
                    isSonic ? 'text-yellow-300' : isDoors ? 'text-amber-300' : isRedJohn ? 'text-red-300' : 'text-zinc-300'
                  }`}>
                    {isSonic
                      ? (isRunning ? 'GOTTA GO FAST! // S-RANK' : remainingSeconds === totalSeconds ? 'GREEN HILL ZONE // ACT 1' : 'SPIN DASH CHARGING')
                      : isDoors
                        ? (isRunning ? 'SEEK IS WATCHING... RUN!' : remainingSeconds === totalSeconds ? 'READY TO ENTER DOOR 001' : 'HIDING IN CLOSET')
                        : isRedJohn 
                          ? (isRunning ? '"TYGER, TYGER..."' : remainingSeconds === totalSeconds ? 'PATRICK JANE VS RED JOHN' : 'PURSUIT PAUSED')
                          : (isRunning ? 'FLOW ACTIVE' : remainingSeconds === totalSeconds ? 'READY TO LOCK IN' : 'PAUSED')
                    }
                  </span>
                  {isRunning && (
                    isSonic ? (
                      <span className="text-[9px] text-yellow-400 font-mono tracking-widest font-bold">SONIC</span>
                    ) : isDoors ? (
                      <span className="text-[9px] text-amber-400 font-mono tracking-widest font-bold">DOOR</span>
                    ) : isRedJohn ? (
                      <span className="text-[9px] sm:text-[10px] text-red-500 font-mono tracking-widest font-bold">RJ</span>
                    ) : (
                      <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-cyan-400 animate-twinkle" />
                    )
                  )}
                </div>

                {/* What time the timer ends in local time */}
                {remainingSeconds > 0 && (
                  <div className={`flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs font-mono px-2.5 sm:px-3 py-0.5 rounded-full border shadow-lg backdrop-blur-md transition-all ${
                    isSonic
                      ? 'bg-blue-950/60 text-yellow-300 border-yellow-400/40'
                      : isDoors
                        ? 'bg-amber-950/40 text-amber-300 border-amber-500/30'
                        : isRedJohn 
                          ? 'bg-red-950/40 text-red-300 border-red-500/30' 
                          : 'bg-white/[0.06] hover:bg-white/[0.1] text-zinc-300 border-white/10'
                  }`}>
                    <Clock className={`w-3 h-3 ${isSonic ? 'text-yellow-400' : isDoors ? 'text-amber-400' : isRedJohn ? 'text-red-400' : 'text-cyan-400'}`} />
                    <span>{isSonic ? 'Zone finishes at' : isDoors ? 'Door opens at' : isRedJohn ? 'Case closes' : 'Ends'} <strong className="text-white font-bold">{finishTimeStr}</strong></span>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* HERO START / PAUSE FLOW BUTTON */}
      {/* ========================================================================= */}
      <div className="relative z-20 flex items-center justify-center gap-2.5 sm:gap-4 mt-3 sm:mt-5 w-full max-w-md px-2 shrink-0 transition-all duration-500">
        
        {/* Reset Button */}
        <button
          onClick={resetTimer}
          className="shiny-bling p-2.5 sm:p-3.5 rounded-full bg-white/[0.05] hover:bg-white/[0.14] text-zinc-300 hover:text-white border border-white/10 backdrop-blur-md transition-all duration-300 hover:scale-110 active:scale-95 shadow-xl shrink-0"
          title="Reset timer"
        >
          <RotateCcw className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
        </button>

        {/* HERO START / PAUSE FLOW BUTTON */}
        <button
          onClick={toggleTimer}
          className={`shiny-bling bling-glow relative group flex items-center justify-center gap-2 sm:gap-3 px-5 sm:px-10 py-3 sm:py-4 rounded-full font-display font-extrabold text-xs sm:text-base tracking-[0.16em] sm:tracking-[0.22em] text-white shadow-2xl transition-all duration-300 bg-gradient-to-r ${theme.buttonAccent} ring-1 ring-white/30 hover:ring-white/60 hover:shadow-[0_0_50px_rgba(255,255,255,0.25)] flex-1 max-w-[240px] sm:max-w-none`}
          style={{
            boxShadow: `0 0 45px ${theme.accent}66, inset 0 1px 1px rgba(255, 255, 255, 0.4)`
          }}
          title="Press Space to Start / Pause"
        >
          <div className="absolute inset-x-4 top-0.5 h-1/2 bg-gradient-to-b from-white/25 to-transparent rounded-t-full pointer-events-none" />

          {isRunning ? (
            <>
              <div className="p-1 rounded-full bg-white/20">
                <Pause className="w-3.5 h-3.5 fill-white" />
              </div>
              <span className="drop-shadow-md text-xs sm:text-sm">
                {isSonic ? 'DROP DASH' : isDoors ? 'HIDE IN CLOSET' : isRedJohn ? 'PAUSE PURSUIT' : 'PAUSE FLOW'}
              </span>
              <span className={`w-2 h-2 rounded-full ${isSonic ? 'bg-yellow-400' : isDoors ? 'bg-amber-400' : isRedJohn ? 'bg-red-400' : 'bg-cyan-400'} animate-pulse ml-0.5`} />
            </>
          ) : (
            <>
              <div className="p-1 rounded-full bg-white/20 group-hover:scale-110 transition-transform">
                <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
              </div>
              <span className="drop-shadow-md text-xs sm:text-sm">
                {isSonic
                  ? (remainingSeconds === 0 ? 'REPLAY ACT' : 'SPIN DASH!')
                  : isDoors
                    ? (remainingSeconds === 0 ? 'RE-ENTER HOTEL' : 'OPEN DOOR')
                    : isRedJohn 
                      ? (remainingSeconds === 0 ? 'REOPEN CASE' : 'START INVESTIGATION')
                      : (remainingSeconds === 0 ? 'FLOW AGAIN' : 'START FLOW')
                }
              </span>
              {isSonic ? (
                <span className="text-yellow-300 text-sm ml-0.5">💨</span>
              ) : isDoors ? (
                <SeekEye className="w-3.5 h-3.5 text-white ml-0.5" color="#ffffff" glowing={false} />
              ) : isRedJohn ? (
                <RedJohnSmiley className="w-3.5 h-3.5 text-white ml-0.5" color="#ffffff" glowing={false} />
              ) : (
                <Sparkles className="w-3.5 h-3.5 text-white/90 animate-twinkle ml-0.5" />
              )}
            </>
          )}
        </button>

        {/* Quick Add 5m Button */}
        {!isZenMode && (
          <button
            onClick={() => addMinutes(5)}
            className="shiny-bling flex items-center gap-1 sm:gap-1.5 px-3 sm:px-4 py-2.5 sm:py-3.5 rounded-full bg-white/[0.05] hover:bg-white/[0.14] text-zinc-300 hover:text-white border border-white/10 backdrop-blur-md transition-all duration-300 hover:scale-110 active:scale-95 text-xs font-bold shadow-xl font-display shrink-0"
            title="Add 5 minutes"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>5m</span>
          </button>
        )}
      </div>

      {/* Study Shield Status Pill */}
      {!isZenMode && shieldEnabled && (
        <div className={`mt-3 sm:mt-4 flex items-center gap-2 px-3.5 py-1 rounded-full border text-[11px] sm:text-xs font-medium transition-all duration-300 text-center shrink-0 ${
          isRunning
            ? 'bg-rose-500/15 border-rose-500/40 text-rose-300 shadow-[0_0_20px_rgba(244,63,94,0.25)]'
            : 'bg-cyan-950/40 border-cyan-500/30 text-cyan-300'
        }`}>
          {isRunning ? (
            <>
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping shrink-0" />
              <span>Study Shield Active: <strong>Mission JEET, Gemini & YouTube Only</strong></span>
            </>
          ) : (
            <>
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span>Shield Armed: Distractions lock when timer starts</span>
            </>
          )}
        </div>
      )}

    </div>
  );
}
