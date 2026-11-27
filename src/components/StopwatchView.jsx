import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Flag, Sparkles } from 'lucide-react';
import { THEMES } from './BackgroundMesh';
import { playClickSound } from '../utils/sound';

export default function StopwatchView({ themeKey, isZenMode }) {
  const [elapsedMs, setElapsedMs] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);

  const theme = THEMES[themeKey] || THEMES.cyberpunk;
  const requestRef = useRef();
  const startTimeRef = useRef(0);

  // Keyboard shortcut listener for spacebar
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'Space' && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        toggleStopwatch();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isRunning, elapsedMs]);

  // High-precision animation frame stopwatch loop
  useEffect(() => {
    if (isRunning) {
      startTimeRef.current = performance.now() - elapsedMs;
      
      const animate = () => {
        setElapsedMs(performance.now() - startTimeRef.current);
        requestRef.current = requestAnimationFrame(animate);
      };
      
      requestRef.current = requestAnimationFrame(animate);
    } else {
      cancelAnimationFrame(requestRef.current);
    }

    return () => cancelAnimationFrame(requestRef.current);
  }, [isRunning]);

  const toggleStopwatch = () => {
    playClickSound();
    setIsRunning(!isRunning);
  };

  const resetStopwatch = () => {
    playClickSound();
    setIsRunning(false);
    setElapsedMs(0);
    setLaps([]);
  };

  const addLap = () => {
    playClickSound();
    if (elapsedMs === 0) return;
    setLaps(prev => [
      { id: prev.length + 1, timeMs: elapsedMs },
      ...prev
    ]);
  };

  // Time formatters
  const totalSeconds = Math.floor(elapsedMs / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const milliseconds = Math.floor((elapsedMs % 1000) / 10);

  const formatLapTime = (ms) => {
    const s = Math.floor(ms / 1000);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    const milli = Math.floor((ms % 1000) / 10);
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}.${String(milli).padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-4xl mx-auto px-6 select-none">
      
      {/* Status Badge */}
      {!isZenMode && (
        <div className="flex items-center gap-2 mb-8">
          <span className={`shiny-bling px-5 py-2 rounded-full text-xs font-bold tracking-widest uppercase border backdrop-blur-md shadow-lg ${theme.tagClass}`}>
            Deep Work Sprint Tracker
          </span>
        </div>
      )}

      {/* Main Stopwatch Numbers */}
      <div className="relative flex flex-col items-center justify-center py-6 group">
        <div className="flex items-baseline font-mono tracking-tighter transition-transform duration-300 group-hover:scale-105">
          {hours > 0 && (
            <>
              <span className={`text-7xl sm:text-9xl font-bold text-white transition-all duration-300 ${theme.glowClass}`}>
                {String(hours).padStart(2, '0')}
              </span>
              <span className="text-5xl sm:text-7xl mx-2 font-light text-zinc-600">:</span>
            </>
          )}

          <span className={`text-7xl sm:text-9xl font-bold text-white transition-all duration-300 ${theme.glowClass}`}>
            {String(minutes).padStart(2, '0')}
          </span>

          <span className={`text-5xl sm:text-7xl mx-2 font-light ${isRunning ? 'animate-pulse' : 'text-zinc-600'}`} style={{ color: isRunning ? theme.accent : undefined }}>
            :
          </span>

          <span className={`text-7xl sm:text-9xl font-bold text-white transition-all duration-300 ${theme.glowClass}`}>
            {String(seconds).padStart(2, '0')}
          </span>

          {/* Milliseconds */}
          <span 
            className="text-3xl sm:text-5xl font-semibold ml-3 sm:ml-4 font-mono transition-colors duration-500"
            style={{ color: theme.accent }}
          >
            .{String(milliseconds).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex items-center gap-4 mt-6">
        <button
          onClick={resetStopwatch}
          className="shiny-bling p-4 rounded-full bg-white/[0.05] hover:bg-white/[0.14] text-zinc-300 hover:text-white border border-white/10 backdrop-blur-md transition-all duration-300 hover:scale-110 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] active:scale-95"
          title="Reset Stopwatch"
        >
          <RotateCcw className="w-5 h-5" />
        </button>

        <button
          onClick={toggleStopwatch}
          className={`shiny-bling bling-glow flex items-center justify-center gap-2.5 px-11 py-5 rounded-full font-bold text-lg text-white shadow-2xl transition-all duration-300 bg-gradient-to-r ${theme.buttonAccent}`}
          style={{
            boxShadow: `0 0 40px ${theme.accent}66`
          }}
        >
          {isRunning ? (
            <>
              <Pause className="w-6 h-6 fill-white" />
              <span>PAUSE</span>
            </>
          ) : (
            <>
              <Play className="w-6 h-6 fill-white ml-0.5" />
              <span>{elapsedMs === 0 ? 'START SPRINT' : 'RESUME'}</span>
              <Sparkles className="w-4 h-4 text-white/90 animate-twinkle ml-1" />
            </>
          )}
        </button>

        {!isZenMode && (
          <button
            onClick={addLap}
            disabled={elapsedMs === 0}
            className="shiny-bling p-4 rounded-full bg-white/[0.05] hover:bg-white/[0.14] disabled:opacity-30 disabled:pointer-events-none text-zinc-300 hover:text-white border border-white/10 backdrop-blur-md transition-all duration-300 hover:scale-110 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] active:scale-95"
            title="Mark Lap / Checkpoint"
          >
            <Flag className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Lap Times List */}
      {!isZenMode && laps.length > 0 && (
        <div className="mt-8 w-full max-w-md bg-black/50 border border-white/10 backdrop-blur-xl rounded-2xl p-4 max-h-44 overflow-y-auto shadow-2xl">
          <div className="text-xs uppercase font-mono tracking-wider text-zinc-500 mb-2 px-2 flex justify-between">
            <span>Checkpoint</span>
            <span>Time</span>
          </div>
          <div className="space-y-1.5 font-mono text-sm">
            {laps.map((lap) => (
              <div 
                key={lap.id} 
                className="shiny-bling flex items-center justify-between px-3.5 py-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] transition-all hover:scale-[1.01]"
              >
                <span className="text-zinc-400 font-semibold">#{lap.id}</span>
                <span className="text-white font-medium">{formatLapTime(lap.timeMs)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
