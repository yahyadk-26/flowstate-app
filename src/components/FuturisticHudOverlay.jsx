import React from 'react';
import { THEMES } from './BackgroundMesh';
import RedJohnSmiley from './RedJohnSmiley';

export default function FuturisticHudOverlay({ themeKey, isZenMode, isTimerRunning }) {
  const theme = THEMES[themeKey] || THEMES.cyberpunk;
  const isRedJohn = themeKey === 'redjohn';

  if (isZenMode) return null;

  return (
    <div className={`fixed inset-0 pointer-events-none z-20 select-none overflow-hidden transition-opacity duration-700 ${
      isRedJohn ? 'opacity-75' : 'opacity-60'
    }`}>
      
      {/* Top-Left Telemetry Bracket & Readout */}
      <div className="absolute top-4 left-5 flex flex-col font-mono text-[9px] tracking-widest uppercase" style={{ color: theme.accent }}>
        <div className="flex items-center gap-1.5 opacity-90">
          <span className="w-1.5 h-1.5 rounded-sm bg-current animate-ping" />
          <span>{isRedJohn ? 'CBI://CASE_RJ-187 // SERIAL_ACTIVE' : 'SYS://FLOW_PROTOCOL_ACTIVE'}</span>
        </div>
        <div className="text-[8px] text-zinc-500 mt-0.5 font-normal tracking-wider">
          {isRedJohn ? 'TYGER TYGER BURNING BRIGHT • BLAKE_ASSOCIATION' : 'CORE_LATENCY: 0.12ms // MEM_MAP: OK'}
        </div>
      </div>

      {/* Top-Right HUD Crosshair / Calling Card */}
      <div className="absolute top-4 right-20 hidden md:flex items-center gap-2 font-mono text-[9px] tracking-widest text-zinc-500 uppercase">
        {isRedJohn ? (
          <div className="flex items-center gap-2 text-red-500/80">
            <span>[ RED JOHN SURVEILLANCE ]</span>
            <RedJohnSmiley className="w-3.5 h-3.5 text-red-500" color="#ef4444" glowing={true} />
          </div>
        ) : (
          <>
            <span>[ TARGET_LOCKED ]</span>
            <span className="text-white/40">✦</span>
          </>
        )}
      </div>

      {/* Bottom-Left Telemetry */}
      <div className="absolute bottom-4 left-5 hidden sm:flex flex-col font-mono text-[8px] tracking-widest text-zinc-500 uppercase">
        <span>{isRedJohn ? 'SACRAMENTO CBI // SPECIAL_CONSULTANT: PATRICK JANE' : 'SESSION_TELEMETRY // FLIGHT_DECK'}</span>
        <span>{isRedJohn ? 'THE MENTALIST PROTOCOL: MIND_PALACE_ENFORCED' : 'SECURITY_PROTOCOL: SHIELD_ENFORCED'}</span>
      </div>

      {/* Bottom-Right Sci-Fi Grid Status */}
      <div className="absolute bottom-4 right-5 flex items-center gap-2 font-mono text-[9px] tracking-widest uppercase" style={{ color: theme.accent }}>
        <span className="text-zinc-600 tracking-normal">--- [</span>
        <span className="font-bold opacity-90">
          {isRedJohn 
            ? (isTimerRunning ? 'HE IS MAN... MORE THAN MAN' : 'THE SMILE ON THE WALL') 
            : (isTimerRunning ? 'HYPERDRIVE ACTIVE' : 'ORBITAL READY')
          }
        </span>
        <span className="text-zinc-600 tracking-normal">] ---</span>
      </div>

      {/* 4 Corner Sci-Fi Viewfinder Brackets */}
      <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 opacity-40" style={{ borderColor: theme.accent }} />
      <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 opacity-40" style={{ borderColor: theme.accent }} />
      <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 opacity-40" style={{ borderColor: theme.accent }} />
      <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 opacity-40" style={{ borderColor: theme.accent }} />
    </div>
  );
}
