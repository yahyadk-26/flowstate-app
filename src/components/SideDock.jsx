import React, { useState } from 'react';
import { 
  BookMarked, PenTool, Lightbulb, Shield, ShieldCheck, 
  Disc, Headphones, Palette, Eye, EyeOff, PictureInPicture 
} from 'lucide-react';
import { THEMES } from './BackgroundMesh';
import { playClickSound } from '../utils/sound';

export default function SideDock({
  themeKey,
  onOpenFormulaDrawer,
  onOpenBrainDump,
  onOpenDeskLamp,
  onOpenShieldModal,
  shieldEnabled,
  isBlocking,
  deflectedCount,
  onToggleSpotify,
  isSpotifyOpen,
  onOpenSoundModal,
  onOpenThemeModal,
  onTogglePip,
  isZenMode,
  setIsZenMode,
  isTimerRunning
}) {
  const [isHoveringEdge, setIsHoveringEdge] = useState(false);
  const theme = THEMES[themeKey] || THEMES.cyberpunk;
  const isRedJohn = themeKey === 'redjohn';
  const isDoors = themeKey === 'doors';

  const shouldHide = (isTimerRunning || isZenMode) && !isHoveringEdge;

  return (
    <div 
      className="fixed left-0 top-0 bottom-0 z-40 flex items-center pointer-events-none"
      onMouseEnter={() => setIsHoveringEdge(true)}
      onMouseLeave={() => setIsHoveringEdge(false)}
    >
      {/* Hover trigger strip when hidden */}
      <div className="absolute left-0 top-0 bottom-0 w-8 pointer-events-auto cursor-pointer" />

      {/* Vertical Glassmorphic Side Dock - Auto-tucks away on small windows to avoid overlapping */}
      <div 
        className={`pointer-events-auto ml-2 sm:ml-4 p-1.5 sm:p-2 rounded-3xl bg-black/70 border backdrop-blur-2xl shadow-2xl flex flex-col items-center gap-1.5 sm:gap-2 transition-all duration-500 ease-out ${
          isDoors 
            ? 'border-amber-600/40 shadow-[0_0_30px_rgba(217,119,6,0.25)]' 
            : isRedJohn 
              ? 'border-red-600/40 shadow-[0_0_30px_rgba(220,38,38,0.25)]' 
              : 'border-white/10'
        } ${
          shouldHide 
            ? '-translate-x-28 opacity-0 scale-95 pointer-events-none' 
            : 'translate-x-0 opacity-100 scale-100'
        }`}
      >
        
        {/* 1. Formula & Reactions Cheat-Sheet */}
        <div className="relative group">
          <button
            onClick={() => {
              playClickSound();
              onOpenFormulaDrawer();
            }}
            className="shiny-bling p-3 rounded-2xl bg-white/[0.04] hover:bg-purple-600/20 text-zinc-400 hover:text-purple-300 border border-white/5 hover:border-purple-500/30 transition-all hover:scale-110 active:scale-95"
          >
            <BookMarked className="w-4 h-4" />
          </button>
          <div className="absolute left-full ml-3 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-xl bg-black/90 border border-white/10 text-[11px] font-bold text-white whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 shadow-xl z-50">
            {isRedJohn ? 'Case Files & Evidence (Ctrl+V)' : 'Formula Cheat-Sheet (Ctrl+V)'}
          </div>
        </div>

        {/* 2. Brain Dump Scratchpad */}
        <div className="relative group">
          <button
            onClick={() => {
              playClickSound();
              onOpenBrainDump();
            }}
            className="shiny-bling p-3 rounded-2xl bg-white/[0.04] hover:bg-amber-600/20 text-zinc-400 hover:text-amber-300 border border-white/5 hover:border-amber-500/30 transition-all hover:scale-110 active:scale-95"
          >
            <PenTool className="w-4 h-4" />
          </button>
          <div className="absolute left-full ml-3 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-xl bg-black/90 border border-white/10 text-[11px] font-bold text-white whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 shadow-xl z-50">
            {isRedJohn ? "Patrick's Notebook (B)" : 'Brain Dump Notes (B)'}
          </div>
        </div>

        {/* 3. Desk Lamp Mode */}
        <div className="relative group">
          <button
            onClick={() => {
              playClickSound();
              onOpenDeskLamp();
            }}
            className="shiny-bling p-3 rounded-2xl bg-white/[0.04] hover:bg-amber-500/20 text-zinc-400 hover:text-amber-200 border border-white/5 hover:border-amber-500/30 transition-all hover:scale-110 active:scale-95"
          >
            <Lightbulb className="w-4 h-4" />
          </button>
          <div className="absolute left-full ml-3 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-xl bg-black/90 border border-white/10 text-[11px] font-bold text-white whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 shadow-xl z-50">
            {isRedJohn ? 'Crime Scene Lamplight (L)' : 'Desk Lamp / Paper Study (L)'}
          </div>
        </div>

        {/* 4. Mini Floating PiP HUD Toggle */}
        <div className="relative group">
          <button
            onClick={() => {
              playClickSound();
              onTogglePip();
            }}
            className="shiny-bling p-3 rounded-2xl bg-white/[0.04] hover:bg-cyan-500/20 text-zinc-400 hover:text-cyan-300 border border-white/5 hover:border-cyan-500/30 transition-all hover:scale-110 active:scale-95"
          >
            <PictureInPicture className="w-4 h-4" />
          </button>
          <div className="absolute left-full ml-3 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-xl bg-black/90 border border-white/10 text-[11px] font-bold text-white whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 shadow-xl z-50">
            Mini PiP Floating HUD (P)
          </div>
        </div>

        <div className="w-6 h-px bg-white/10 my-1" />

        {/* 5. Study Shield */}
        <div className="relative group">
          <button
            onClick={() => {
              playClickSound();
              onOpenShieldModal();
            }}
            className={`shiny-bling relative p-3 rounded-2xl border transition-all hover:scale-110 active:scale-95 ${
              isBlocking
                ? 'bg-rose-500/20 border-rose-500/60 text-rose-400 shadow-[0_0_15px_rgba(244,63,94,0.4)]'
                : shieldEnabled
                ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-300'
                : 'bg-white/[0.04] text-zinc-500 border-white/5'
            }`}
          >
            {shieldEnabled ? <ShieldCheck className="w-4 h-4" /> : <Shield className="w-4 h-4" />}
            {isBlocking && (
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-rose-500 rounded-full animate-ping" />
            )}
          </button>
          <div className="absolute left-full ml-3 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-xl bg-black/90 border border-white/10 text-[11px] font-bold text-white whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 shadow-xl z-50">
            Study Shield {deflectedCount > 0 ? `(${deflectedCount} Deflected)` : ''}
          </div>
        </div>

        {/* 6. Spotify Music */}
        <div className="relative group">
          <button
            onClick={() => {
              playClickSound();
              onToggleSpotify();
            }}
            className={`shiny-bling p-3 rounded-2xl border transition-all hover:scale-110 active:scale-95 ${
              isSpotifyOpen 
                ? 'bg-[#1DB954]/20 border-[#1DB954]/60 text-[#1DB954] shadow-[0_0_15px_rgba(29,185,84,0.4)]' 
                : 'bg-white/[0.04] text-zinc-400 hover:text-white border-white/5'
            }`}
          >
            <Disc className={`w-4 h-4 ${isSpotifyOpen ? 'animate-spin-slow text-[#1DB954]' : ''}`} />
          </button>
          <div className="absolute left-full ml-3 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-xl bg-black/90 border border-white/10 text-[11px] font-bold text-white whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 shadow-xl z-50">
            Spotify Music (M)
          </div>
        </div>

        {/* 7. Ambient Sounds */}
        <div className="relative group">
          <button
            onClick={() => {
              playClickSound();
              onOpenSoundModal();
            }}
            className="shiny-bling p-3 rounded-2xl bg-white/[0.04] hover:bg-white/[0.12] text-zinc-400 hover:text-white border border-white/5 transition-all hover:scale-110 active:scale-95"
          >
            <Headphones className="w-4 h-4" />
          </button>
          <div className="absolute left-full ml-3 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-xl bg-black/90 border border-white/10 text-[11px] font-bold text-white whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 shadow-xl z-50">
            Ambient Audio (Rain/Brown Noise)
          </div>
        </div>

        {/* 8. Theme Palette */}
        <div className="relative group">
          <button
            onClick={() => {
              playClickSound();
              onOpenThemeModal();
            }}
            className="shiny-bling p-3 rounded-2xl bg-white/[0.04] hover:bg-white/[0.12] text-zinc-400 hover:text-white border border-white/5 transition-all hover:scale-110 active:scale-95"
          >
            <Palette className="w-4 h-4" />
          </button>
          <div className="absolute left-full ml-3 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-xl bg-black/90 border border-white/10 text-[11px] font-bold text-white whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 shadow-xl z-50">
            Vibrant Themes (T)
          </div>
        </div>

        {/* 9. Zen Mode */}
        <div className="relative group">
          <button
            onClick={() => {
              playClickSound();
              setIsZenMode(!isZenMode);
            }}
            className={`shiny-bling p-3 rounded-2xl border transition-all hover:scale-110 active:scale-95 ${
              isZenMode 
                ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/40 shadow-[0_0_20px_rgba(6,182,212,0.4)]' 
                : 'bg-white/[0.04] text-zinc-400 hover:text-white border-white/5'
            }`}
          >
            {isZenMode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
          <div className="absolute left-full ml-3 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-xl bg-black/90 border border-white/10 text-[11px] font-bold text-white whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 shadow-xl z-50">
            Zen Minimal Mode (Z)
          </div>
        </div>

      </div>
    </div>
  );
}
