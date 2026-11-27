import React, { useState, useEffect } from 'react';
import { THEMES } from './BackgroundMesh';
import { Target, Sparkles, Check, Edit2 } from 'lucide-react';

const QUOTES = [
  "Deep work is the superpower of the 21st century.",
  "Focus is a muscle. Train it in silence.",
  "One task at a time. Total presence.",
  "Distraction is the enemy of greatness.",
  "Flow begins where interruption ends.",
  "Simplicity is the prerequisite for depth."
];

export default function ClockView({ themeKey, isZenMode }) {
  const [time, setTime] = useState(new Date());
  const [use24Hour, setUse24Hour] = useState(false);
  const [intention, setIntention] = useState(() => localStorage.getItem('flow_intention') || '');
  const [isEditingIntention, setIsEditingIntention] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);

  const theme = THEMES[themeKey] || THEMES.cyberpunk;

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const quoteTimer = setInterval(() => {
      setQuoteIndex(prev => (prev + 1) % QUOTES.length);
    }, 15 * 60 * 1000);
    return () => clearInterval(quoteTimer);
  }, []);

  const saveIntention = (e) => {
    e.preventDefault();
    localStorage.setItem('flow_intention', intention);
    setIsEditingIntention(false);
  };

  const hours = use24Hour ? time.getHours() : time.getHours() % 12 || 12;
  const minutes = String(time.getMinutes()).padStart(2, '0');
  const seconds = String(time.getSeconds()).padStart(2, '0');
  const ampm = time.getHours() >= 12 ? 'PM' : 'AM';

  const dateString = time.toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  const secondsProgress = (time.getSeconds() / 60) * 100;

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-4xl mx-auto px-6 text-center select-none">
      
      {/* Date & Day Header */}
      {!isZenMode && (
        <div className="flex items-center gap-3 mb-6 transition-all duration-500">
          <span className={`shiny-bling px-5 py-2 rounded-full text-xs font-bold tracking-widest uppercase border backdrop-blur-md shadow-lg ${theme.tagClass}`}>
            Live Time
          </span>
          <span className="text-sm font-medium tracking-wide text-zinc-400">
            {dateString}
          </span>
        </div>
      )}

      {/* Main Massive Clock Display */}
      <div 
        className="relative group cursor-pointer" 
        onClick={() => setUse24Hour(!use24Hour)} 
        title="Click to toggle 12h / 24h format"
      >
        <div className="flex items-baseline justify-center font-mono tracking-tighter transition-transform duration-300 group-hover:scale-[1.03]">
          <span className={`text-[9rem] sm:text-[13rem] font-bold leading-none text-white drop-shadow-2xl transition-all duration-300 ${theme.glowClass}`}>
            {String(hours).padStart(2, '0')}
          </span>
          
          <span className={`text-[7rem] sm:text-[10rem] font-light leading-none mx-2 sm:mx-4 animate-pulse-slow ${theme.glowClass}`} style={{ color: theme.accent }}>
            :
          </span>

          <span className={`text-[9rem] sm:text-[13rem] font-bold leading-none text-white drop-shadow-2xl transition-all duration-300 ${theme.glowClass}`}>
            {minutes}
          </span>

          {/* Seconds & AM/PM tag */}
          <div className="flex flex-col items-start ml-4 sm:ml-8 font-mono">
            {!use24Hour && (
              <span className="text-xl sm:text-2xl font-bold tracking-widest text-zinc-400 uppercase">
                {ampm}
              </span>
            )}
            <span 
              className="text-3xl sm:text-5xl font-semibold tracking-wider transition-colors duration-500"
              style={{ color: theme.accent }}
            >
              {seconds}
            </span>
          </div>
        </div>

        {/* Subtle Seconds Track */}
        <div className="w-full h-1 bg-white/10 rounded-full mt-4 overflow-hidden max-w-md mx-auto">
          <div 
            className="h-full transition-all duration-1000 ease-linear rounded-full"
            style={{ 
              width: `${secondsProgress}%`,
              background: `linear-gradient(to right, transparent, ${theme.accent})`
            }}
          />
        </div>

        {!isZenMode && (
          <p className="text-xs text-zinc-500 mt-3 font-mono opacity-0 group-hover:opacity-100 transition-opacity">
            Click clock to toggle {use24Hour ? '12-Hour' : '24-Hour'} format
          </p>
        )}
      </div>

      {/* Primary Intention / Flow Goal */}
      {!isZenMode && (
        <div className="mt-12 w-full max-w-xl transition-all duration-500">
          {isEditingIntention ? (
            <form onSubmit={saveIntention} className="flex items-center gap-2 bg-black/70 border border-white/20 backdrop-blur-xl rounded-2xl p-2.5 shadow-2xl">
              <Target className="w-5 h-5 ml-2 text-zinc-400" />
              <input
                type="text"
                value={intention}
                onChange={(e) => setIntention(e.target.value)}
                placeholder="What is your sole focus right now?"
                autoFocus
                className="w-full bg-transparent text-white px-3 py-2 text-sm focus:outline-none placeholder:text-zinc-600"
              />
              <button
                type="submit"
                className={`shiny-bling p-2 rounded-xl bg-gradient-to-r text-white ${theme.buttonAccent} transition-all hover:scale-105`}
              >
                <Check className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <div 
              onClick={() => setIsEditingIntention(true)}
              className="shiny-bling group cursor-pointer flex items-center justify-center gap-3 py-3.5 px-7 rounded-2xl bg-white/[0.03] hover:bg-white/[0.09] border border-white/10 hover:border-white/20 backdrop-blur-md transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_25px_rgba(255,255,255,0.1)]"
            >
              <Target className="w-4 h-4 text-zinc-400 group-hover:text-cyan-400 transition-colors" />
              <span className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">
                {intention ? (
                  <span className="tracking-wide">
                    Focus: <strong className="text-white font-semibold">{intention}</strong>
                  </span>
                ) : (
                  <span className="text-zinc-500 italic">Click to set your current focus intention...</span>
                )}
              </span>
              <Edit2 className="w-3.5 h-3.5 text-zinc-600 group-hover:text-zinc-400 transition-colors opacity-0 group-hover:opacity-100" />
            </div>
          )}

          {/* Inspirational Quote */}
          <div className="mt-8 flex items-center justify-center gap-2 text-xs text-zinc-500 italic tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-zinc-600" />
            <span>"{QUOTES[quoteIndex]}"</span>
          </div>
        </div>
      )}

    </div>
  );
}
