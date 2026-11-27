import React, { useState } from 'react';
import { Play, Pause, Maximize2, ShieldCheck, ShieldAlert, ShieldOff, Plus, RotateCcw, Clock } from 'lucide-react';
import { THEMES } from './BackgroundMesh';
import { playClickSound, playMentalistIntroTheme, playDoorsThemeSound, playSonicRingSound, playSonicQuestionDone } from '../utils/sound';
import RedJohnSmiley from './RedJohnSmiley';
import SeekEye from './SeekEye';
import SonicRing from './SonicRing';
import { SUBJECTS } from './SubjectPicker';

export default function MiniPipHud({
  remainingSeconds,
  isRunning,
  onToggleTimer,
  onResetTimer,
  onAddMinutes,
  themeKey,
  activeSubject,
  setActiveSubject,
  onExitPip,
  shieldEnabled,
  onToggleShield,
  onIncrementSolved,
  solvedCount
}) {
  const [justAddedFive, setJustAddedFive] = useState(false);
  const theme = THEMES[themeKey] || THEMES.cyberpunk;
  const isRedJohn = themeKey === 'redjohn';
  const isDoors = themeKey === 'doors';
  const isSonic = themeKey === 'sonic';

  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;

  // Cycle subject helper
  const handleCycleSubject = () => {
    playClickSound();
    if (!setActiveSubject) return;
    const currentIdx = SUBJECTS.findIndex(s => s.id === activeSubject);
    const nextIdx = (currentIdx + 1) % SUBJECTS.length;
    const nextSub = SUBJECTS[nextIdx].id;
    setActiveSubject(nextSub);
    localStorage.setItem('flow_active_subject', nextSub);
  };

  const handleAddFive = () => {
    if (typeof onAddMinutes === 'function') {
      onAddMinutes(5);
      setJustAddedFive(true);
      setTimeout(() => setJustAddedFive(false), 500);
    }
  };

  const currentSubjectObj = SUBJECTS.find(s => s.id === activeSubject) || SUBJECTS[0];

  return (
    <div className={`fixed inset-0 w-full h-full flex items-center justify-between px-3 bg-[#030306]/95 border-2 rounded-2xl backdrop-blur-3xl titlebar-drag select-none overflow-hidden ${
      isSonic
        ? 'border-yellow-400/70 shadow-[0_0_35px_rgba(250,204,21,0.45)]'
        : isDoors
          ? 'border-amber-500/60 shadow-[0_0_35px_rgba(217,119,6,0.45)]'
          : isRedJohn 
            ? 'border-red-500/60 shadow-[0_0_35px_rgba(220,38,38,0.45)]' 
            : 'border-cyan-400/40 shadow-[0_0_30px_rgba(6,182,212,0.3)]'
    }`}>
      
      {/* 1. Left Cluster: Play/Pause + Time Countdown */}
      <div className="flex items-center gap-2 titlebar-nodrag">
        <button
          onClick={() => {
            playClickSound();
            onToggleTimer();
          }}
          className={`shiny-bling p-2 rounded-xl bg-gradient-to-r ${theme.buttonAccent} text-white shadow-lg hover:scale-105 active:scale-95 transition-all`}
          title={isRunning ? "Pause (Space)" : "Start (Space)"}
        >
          {isRunning ? (
            <Pause className="w-3.5 h-3.5 fill-white" />
          ) : (
            <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
          )}
        </button>

        <div className="flex flex-col">
          <div className="font-mono text-lg font-black text-white tracking-tight flex items-baseline leading-none">
            <span>{String(minutes).padStart(2, '0')}</span>
            <span className={`mx-0.5 ${isRunning ? 'animate-pulse' : ''}`} style={{ color: theme.accent }}>:</span>
            <span>{String(seconds).padStart(2, '0')}</span>
            
            {/* Red John Smiley in mini player */}
            {isRedJohn && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  playMentalistIntroTheme();
                }}
                className="ml-1.5 inline-flex items-center hover:scale-125 transition-transform"
                title="Play The Mentalist Theme"
              >
                <RedJohnSmiley className="w-3.5 h-3.5 text-red-500" color="#ef4444" glowing={true} />
              </button>
            )}

            {/* Roblox DOORS Seek Eye in mini player */}
            {isDoors && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  playDoorsThemeSound();
                }}
                className="ml-1.5 inline-flex items-center hover:scale-125 transition-transform"
                title="Play Roblox Doors Theme"
              >
                <SeekEye className="w-3.5 h-3.5 text-amber-500" color="#f59e0b" glowing={true} />
              </button>
            )}

            {/* Sonic the Hedgehog Gold Ring in mini player */}
            {isSonic && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  playSonicRingSound();
                }}
                className="ml-1.5 inline-flex items-center hover:scale-125 transition-transform"
                title="Collect Sonic Gold Ring"
              >
                <SonicRing className="w-4 h-4" glowing={true} />
              </button>
            )}
          </div>

          {/* Clickable Subject Pill to Cycle Subjects */}
          <button
            onClick={handleCycleSubject}
            className="flex items-center gap-1 text-[9px] uppercase font-mono tracking-wider text-zinc-400 hover:text-white transition-colors mt-0.5 text-left group"
            title="Click to cycle subject"
          >
            <span>{currentSubjectObj.icon}</span>
            <span className="truncate max-w-[70px] group-hover:underline">{currentSubjectObj.label}</span>
          </button>
        </div>
      </div>

      {/* 2. Middle Cluster: +5m Quick Add & Reset */}
      <div className="flex items-center gap-1 titlebar-nodrag">
        {/* +5 Minutes Quick Add with Animated Feedback */}
        {typeof onAddMinutes === 'function' && (
          <button
            onClick={handleAddFive}
            className={`shiny-bling px-2 py-1 rounded-lg border text-[10px] font-mono font-bold transition-all hover:scale-105 active:scale-95 ${
              justAddedFive
                ? 'bg-emerald-500/30 border-emerald-400 text-emerald-300 scale-110 shadow-[0_0_15px_rgba(52,211,153,0.5)]'
                : 'bg-white/[0.06] hover:bg-white/[0.15] border-white/10 text-zinc-300 hover:text-white'
            }`}
            title="Add 5 Minutes (+5m)"
          >
            {justAddedFive ? '+5m ✓' : '+5m'}
          </button>
        )}

        {/* Reset Timer */}
        {typeof onResetTimer === 'function' && (
          <button
            onClick={onResetTimer}
            className="shiny-bling p-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.15] border border-white/10 text-zinc-400 hover:text-white transition-all hover:scale-105 active:scale-95"
            title="Reset timer"
          >
            <RotateCcw className="w-3 h-3" />
          </button>
        )}

        {/* Solved Question Counter (+1) */}
        {typeof onIncrementSolved === 'function' && (
          <button
            onClick={() => {
              if (isSonic) {
                playSonicQuestionDone();
              } else {
                playClickSound();
              }
              onIncrementSolved();
            }}
            className="shiny-bling flex items-center gap-1 px-2 py-1 rounded-lg bg-white/[0.06] hover:bg-white/[0.15] border border-white/10 text-[10px] font-mono text-white transition-all hover:scale-105 active:scale-95"
            title="Solved a question (+1)"
          >
            <span className="font-bold" style={{ color: theme.accent }}>Q:</span>
            <span>{solvedCount || 0}</span>
            <Plus className="w-2.5 h-2.5 opacity-70 ml-0.5" />
          </button>
        )}
      </div>

      {/* 3. Right Cluster: Study Shield Toggle + Maximize Button */}
      <div className="flex items-center gap-1 titlebar-nodrag">
        {/* Shield Toggle Button */}
        {typeof onToggleShield === 'function' && (
          <button
            onClick={() => {
              playClickSound();
              onToggleShield();
            }}
            className={`p-1.5 rounded-lg border transition-all hover:scale-105 active:scale-95 ${
              shieldEnabled 
                ? isDoors
                  ? 'bg-amber-500/15 border-amber-500/40 text-amber-400'
                  : isRedJohn 
                    ? 'bg-red-500/15 border-red-500/40 text-red-400'
                    : 'bg-cyan-500/15 border-cyan-500/40 text-cyan-400' 
                : 'bg-white/5 border-white/10 text-zinc-500 hover:text-zinc-300'
            }`}
            title={shieldEnabled ? "Focus Shield Active (Click to toggle)" : "Focus Shield Disabled (Click to enable)"}
          >
            {shieldEnabled ? <ShieldCheck className="w-3.5 h-3.5" /> : <ShieldOff className="w-3.5 h-3.5" />}
          </button>
        )}

        {/* Expand / Exit PiP */}
        <button
          onClick={() => {
            playClickSound();
            onExitPip();
          }}
          className="shiny-bling p-1.5 rounded-lg bg-white/10 hover:bg-white/25 text-white transition-all hover:scale-110 active:scale-95 ml-0.5"
          title="Return to Full Window (P)"
        >
          <Maximize2 className="w-3.5 h-3.5" />
        </button>
      </div>

    </div>
  );
}
