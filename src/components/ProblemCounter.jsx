import React, { useState } from 'react';
import { Plus, Minus, Target, RotateCcw, Flame } from 'lucide-react';
import { playClickSound, playZenChime, playSonicQuestionDone } from '../utils/sound';
import confetti from 'canvas-confetti';

export default function ProblemCounter({ 
  themeKey, 
  isZenMode, 
  solved: propSolved, 
  setSolved: propSetSolved, 
  increment: propIncrement 
}) {
  const [internalSolved, setInternalSolved] = useState(() => {
    return parseInt(localStorage.getItem('flow_problems_solved') || '0', 10);
  });
  const [goal, setGoal] = useState(() => {
    return parseInt(localStorage.getItem('flow_problems_goal') || '25', 10);
  });
  const [sessionStreak, setSessionStreak] = useState(0);
  const [isEditingGoal, setIsEditingGoal] = useState(false);
  const [tempGoal, setTempGoal] = useState(goal.toString());

  const solved = propSolved !== undefined ? propSolved : internalSolved;
  const setSolved = propSetSolved || setInternalSolved;

  const handleIncrement = () => {
    if (themeKey === 'sonic') {
      playSonicQuestionDone();
    } else {
      playClickSound();
    }

    if (propIncrement) {
      propIncrement();
      setSessionStreak(prev => prev + 1);
      return;
    }

    const nextSolved = solved + 1;
    const nextStreak = sessionStreak + 1;

    setSolved(nextSolved);
    setSessionStreak(nextStreak);
    localStorage.setItem('flow_problems_solved', nextSolved.toString());

    if (nextStreak === 5 || nextStreak === 10 || nextStreak === 15) {
      playZenChime();
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.65 },
        colors: ['#f97316', '#ef4444', '#fbbf24', '#ffffff']
      });
    } else if (nextSolved === goal) {
      playZenChime();
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.65 }
      });
    }
  };

  const decrement = () => {
    if (solved <= 0) return;
    playClickSound();
    const next = solved - 1;
    setSolved(next);
    setSessionStreak(Math.max(0, sessionStreak - 1));
    localStorage.setItem('flow_problems_solved', next.toString());
  };

  const reset = () => {
    playClickSound();
    setSolved(0);
    setSessionStreak(0);
    localStorage.setItem('flow_problems_solved', '0');
  };

  const handleGoalSubmit = (e) => {
    e.preventDefault();
    const parsed = parseInt(tempGoal, 10);
    if (!isNaN(parsed) && parsed > 0) {
      setGoal(parsed);
      localStorage.setItem('flow_problems_goal', parsed.toString());
    }
    setIsEditingGoal(false);
  };

  if (isZenMode) return null;

  const percent = Math.min(100, Math.round((solved / goal) * 100));
  const isOnFire = sessionStreak >= 3;

  return (
    <div className={`relative flex items-center gap-3 rounded-2xl p-2 px-3.5 backdrop-blur-xl shadow-lg transition-all duration-500 ${
      isOnFire
        ? 'bg-gradient-to-r from-amber-950/50 via-orange-950/40 to-red-950/50 border border-orange-500/50 shadow-[0_0_30px_rgba(249,115,22,0.35)]'
        : 'bg-black/40 border border-white/10'
    }`}>
      
      {/* Icon: Flame if on fire, Target if normal */}
      <div className="flex items-center gap-2">
        {isOnFire ? (
          <div className="flex items-center gap-1">
            <Flame className="w-4 h-4 text-orange-400 animate-bounce fill-orange-400" />
            <span className="text-xs font-black tracking-wider text-orange-400 animate-pulse font-display">
              {sessionStreak}x STREAK
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-1.5">
            <Target className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-semibold text-zinc-300">Questions:</span>
          </div>
        )}
      </div>

      <div className="flex items-center gap-1.5 font-mono">
        <button
          onClick={decrement}
          className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
          title="Decrease (-1)"
        >
          <Minus className="w-3.5 h-3.5" />
        </button>

        <span className={`text-sm font-bold min-w-[1.5rem] text-center transition-colors ${
          isOnFire ? 'text-orange-300 drop-shadow-[0_0_8px_rgba(249,115,22,0.8)]' : 'text-white'
        }`}>
          {solved}
        </span>

        <span className="text-zinc-600">/</span>

        {isEditingGoal ? (
          <form onSubmit={handleGoalSubmit} className="inline">
            <input
              type="number"
              min="1"
              value={tempGoal}
              onChange={(e) => setTempGoal(e.target.value)}
              onBlur={handleGoalSubmit}
              autoFocus
              className="w-10 bg-white/10 text-white text-xs px-1 py-0.5 rounded text-center focus:outline-none font-mono"
            />
          </form>
        ) : (
          <span
            onClick={() => {
              setTempGoal(goal.toString());
              setIsEditingGoal(true);
            }}
            className="text-xs text-zinc-400 hover:text-white cursor-pointer font-semibold underline decoration-dashed decoration-zinc-600"
            title="Click to edit goal"
          >
            {goal}
          </span>
        )}

        <button
          onClick={handleIncrement}
          className={`shiny-bling p-1 rounded-lg transition-all ml-0.5 ${
            isOnFire
              ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:scale-110 shadow-[0_0_15px_rgba(249,115,22,0.6)]'
              : 'bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/40 hover:text-white'
          }`}
          title="Question Solved (+1)"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={reset}
          className="p-1 rounded-lg text-zinc-600 hover:text-zinc-400 hover:bg-white/5 transition-colors ml-1"
          title="Reset counter"
        >
          <RotateCcw className="w-3 h-3" />
        </button>
      </div>

      {/* Mini Progress Percentage */}
      <div className="hidden sm:flex items-center gap-1 pl-2 border-l border-white/10 text-[10px] text-zinc-400 font-mono">
        <span>{percent}%</span>
      </div>
    </div>
  );
}
