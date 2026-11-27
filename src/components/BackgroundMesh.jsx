import React from 'react';
import RedJohnSmiley from './RedJohnSmiley';
import SeekEye from './SeekEye';
import SonicRing from './SonicRing';

export const THEMES = {
  cyberpunk: {
    name: 'Cyberpunk Neon',
    accent: '#06b6d4',
    glowClass: 'glow-cyan',
    gradient: 'from-cyan-500 via-fuchsia-500 to-indigo-500',
    blob1: 'bg-cyan-500/35',
    blob2: 'bg-fuchsia-600/35',
    blob3: 'bg-violet-600/30',
    blobColor1: 'rgba(6, 182, 212, 0.35)',
    blobColor2: 'rgba(217, 70, 239, 0.32)',
    blobColor3: 'rgba(139, 92, 246, 0.28)',
    cardBg: 'bg-black/40 border-cyan-500/20 shadow-[0_0_50px_rgba(6,182,212,0.15)]',
    tagClass: 'text-cyan-400 border-cyan-500/30 bg-cyan-950/40',
    buttonAccent: 'from-cyan-500 to-fuchsia-600 hover:from-cyan-400 hover:to-fuchsia-500',
    ringColor: '#06b6d4',
  },
  synthwave: {
    name: 'Synthwave Sunset',
    accent: '#f43f5e',
    glowClass: 'glow-rose',
    gradient: 'from-pink-500 via-purple-600 to-amber-500',
    blob1: 'bg-pink-600/40',
    blob2: 'bg-amber-500/30',
    blob3: 'bg-purple-700/35',
    blobColor1: 'rgba(244, 63, 94, 0.35)',
    blobColor2: 'rgba(245, 158, 11, 0.28)',
    blobColor3: 'rgba(168, 85, 247, 0.30)',
    cardBg: 'bg-black/40 border-pink-500/20 shadow-[0_0_50px_rgba(244,63,94,0.18)]',
    tagClass: 'text-pink-400 border-pink-500/30 bg-pink-950/40',
    buttonAccent: 'from-pink-500 via-rose-600 to-amber-500 hover:from-pink-400 hover:to-amber-400',
    ringColor: '#f43f5e',
  },
  aurora: {
    name: 'Arctic Aurora',
    accent: '#10b981',
    glowClass: 'glow-emerald',
    gradient: 'from-emerald-400 via-teal-500 to-cyan-500',
    blob1: 'bg-emerald-500/35',
    blob2: 'bg-teal-500/30',
    blob3: 'bg-cyan-600/30',
    blobColor1: 'rgba(16, 185, 129, 0.32)',
    blobColor2: 'rgba(20, 184, 166, 0.28)',
    blobColor3: 'rgba(6, 182, 212, 0.28)',
    cardBg: 'bg-black/40 border-emerald-500/20 shadow-[0_0_50px_rgba(16,185,129,0.15)]',
    tagClass: 'text-emerald-400 border-emerald-500/30 bg-emerald-950/40',
    buttonAccent: 'from-emerald-500 to-cyan-600 hover:from-emerald-400 hover:to-cyan-500',
    ringColor: '#10b981',
  },
  deepocean: {
    name: 'Bioluminescent Abyss',
    accent: '#38bdf8',
    glowClass: 'glow-cyan',
    gradient: 'from-sky-400 via-blue-600 to-teal-400',
    blob1: 'bg-sky-500/35',
    blob2: 'bg-indigo-600/35',
    blob3: 'bg-teal-600/30',
    blobColor1: 'rgba(56, 189, 248, 0.32)',
    blobColor2: 'rgba(79, 70, 229, 0.30)',
    blobColor3: 'rgba(13, 148, 136, 0.28)',
    cardBg: 'bg-black/40 border-sky-500/20 shadow-[0_0_50px_rgba(56,189,248,0.15)]',
    tagClass: 'text-sky-400 border-sky-500/30 bg-sky-950/40',
    buttonAccent: 'from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500',
    ringColor: '#38bdf8',
  },
  sunset: {
    name: 'Sunset Ember',
    accent: '#f59e0b',
    glowClass: 'glow-amber',
    gradient: 'from-amber-400 via-rose-500 to-purple-600',
    blob1: 'bg-amber-500/35',
    blob2: 'bg-rose-600/35',
    blob3: 'bg-purple-700/30',
    blobColor1: 'rgba(245, 158, 11, 0.32)',
    blobColor2: 'rgba(225, 29, 72, 0.30)',
    blobColor3: 'rgba(126, 34, 206, 0.28)',
    cardBg: 'bg-black/40 border-amber-500/20 shadow-[0_0_50px_rgba(245,158,11,0.15)]',
    tagClass: 'text-amber-400 border-amber-500/30 bg-amber-950/40',
    buttonAccent: 'from-amber-500 to-rose-600 hover:from-amber-400 hover:to-rose-500',
    ringColor: '#f59e0b',
  },
  matrix: {
    name: 'Matrix Overdrive',
    accent: '#84cc16',
    glowClass: 'glow-emerald',
    gradient: 'from-lime-400 via-green-500 to-emerald-600',
    blob1: 'bg-lime-500/35',
    blob2: 'bg-green-600/35',
    blob3: 'bg-emerald-700/30',
    blobColor1: 'rgba(132, 204, 22, 0.32)',
    blobColor2: 'rgba(22, 163, 74, 0.30)',
    blobColor3: 'rgba(4, 120, 87, 0.28)',
    cardBg: 'bg-black/40 border-lime-500/20 shadow-[0_0_50px_rgba(132,204,22,0.18)]',
    tagClass: 'text-lime-400 border-lime-500/30 bg-lime-950/40',
    buttonAccent: 'from-lime-500 to-emerald-600 hover:from-lime-400 hover:to-emerald-500',
    ringColor: '#84cc16',
  },
  solaris: {
    name: 'Solar Flare',
    accent: '#fb923c',
    glowClass: 'glow-amber',
    gradient: 'from-yellow-400 via-orange-500 to-red-600',
    blob1: 'bg-yellow-500/35',
    blob2: 'bg-orange-600/40',
    blob3: 'bg-red-700/30',
    blobColor1: 'rgba(251, 146, 60, 0.35)',
    blobColor2: 'rgba(234, 88, 12, 0.32)',
    blobColor3: 'rgba(220, 38, 38, 0.28)',
    cardBg: 'bg-black/40 border-orange-500/20 shadow-[0_0_50px_rgba(251,146,60,0.18)]',
    tagClass: 'text-orange-400 border-orange-500/30 bg-orange-950/40',
    buttonAccent: 'from-yellow-500 via-orange-600 to-red-600 hover:from-yellow-400 hover:to-red-500',
    ringColor: '#fb923c',
  },
  electric: {
    name: 'Deep Ultraviolet',
    accent: '#a855f7',
    glowClass: 'glow-purple',
    gradient: 'from-purple-500 via-indigo-500 to-blue-500',
    blob1: 'bg-purple-600/40',
    blob2: 'bg-indigo-600/35',
    blob3: 'bg-blue-600/30',
    blobColor1: 'rgba(168, 85, 247, 0.35)',
    blobColor2: 'rgba(79, 70, 229, 0.32)',
    blobColor3: 'rgba(37, 99, 235, 0.28)',
    cardBg: 'bg-black/40 border-purple-500/20 shadow-[0_0_50px_rgba(168,85,247,0.15)]',
    tagClass: 'text-purple-400 border-purple-500/30 bg-purple-950/40',
    buttonAccent: 'from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500',
    ringColor: '#a855f7',
  },
  redjohn: {
    name: 'Red John (The Mentalist)',
    accent: '#dc2626',
    glowClass: 'glow-crimson',
    gradient: 'from-red-600 via-rose-800 to-zinc-950',
    blob1: 'bg-red-600/35',
    blob2: 'bg-rose-950/45',
    blob3: 'bg-red-950/50',
    blobColor1: 'rgba(220, 38, 38, 0.36)',
    blobColor2: 'rgba(153, 27, 27, 0.38)',
    blobColor3: 'rgba(69, 10, 10, 0.45)',
    cardBg: 'bg-black/60 border-red-600/30 shadow-[0_0_50px_rgba(220,38,38,0.22)]',
    tagClass: 'text-red-400 border-red-600/40 bg-red-950/50',
    buttonAccent: 'from-red-600 via-rose-800 to-red-950 hover:from-red-500 hover:to-rose-700',
    ringColor: '#dc2626',
    isSpecial: true,
  },
  doors: {
    name: 'Roblox DOORS (Hotel)',
    accent: '#f59e0b',
    glowClass: 'glow-amber',
    gradient: 'from-amber-600 via-yellow-700 to-zinc-950',
    blob1: 'bg-amber-600/35',
    blob2: 'bg-yellow-950/45',
    blob3: 'bg-cyan-950/30',
    blobColor1: 'rgba(217, 119, 6, 0.38)',
    blobColor2: 'rgba(120, 53, 15, 0.42)',
    blobColor3: 'rgba(6, 182, 212, 0.20)',
    cardBg: 'bg-black/60 border-amber-600/30 shadow-[0_0_50px_rgba(217,119,6,0.22)]',
    tagClass: 'text-amber-400 border-amber-600/40 bg-amber-950/50',
    buttonAccent: 'from-amber-600 via-yellow-600 to-amber-950 hover:from-amber-500 hover:to-yellow-500',
    ringColor: '#f59e0b',
    isSpecial: true,
  },
  sonic: {
    name: 'Sonic (Green Hill Zone)',
    accent: '#2563eb', // Sonic Cobalt Blue
    glowClass: 'glow-cyan',
    gradient: 'from-blue-600 via-yellow-500 to-emerald-500',
    blob1: 'bg-blue-600/40',
    blob2: 'bg-amber-500/35', // Gold Ring
    blob3: 'bg-emerald-500/35', // Green Hill Grass
    blobColor1: 'rgba(37, 99, 235, 0.40)',
    blobColor2: 'rgba(234, 179, 8, 0.35)',
    blobColor3: 'rgba(16, 185, 129, 0.32)',
    cardBg: 'bg-black/60 border-blue-500/30 shadow-[0_0_50px_rgba(37,99,235,0.25)]',
    tagClass: 'text-yellow-400 border-yellow-500/40 bg-blue-950/60',
    buttonAccent: 'from-blue-600 via-yellow-500 to-emerald-500 hover:from-blue-500 hover:to-yellow-400',
    ringColor: '#facc15',
    isSpecial: true,
  }
};

export default function BackgroundMesh({ themeKey = 'cyberpunk' }) {
  const theme = THEMES[themeKey] || THEMES.cyberpunk;

  const color1 = theme.blobColor1 || 'rgba(6, 182, 212, 0.35)';
  const color2 = theme.blobColor2 || 'rgba(217, 70, 239, 0.32)';
  const color3 = theme.blobColor3 || 'rgba(139, 92, 246, 0.28)';

  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden bg-[#030306]">
      {/* 
        GPU-Accelerated Radial Plasma Auras
        Uses native CSS radial-gradient + hardware composited transform
        Zero expensive blur filter computation! Smooth 120 FPS.
      */}
      <div 
        className="absolute -top-32 -left-32 w-[650px] h-[650px] rounded-full animate-blob pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${color1} 0%, rgba(0,0,0,0) 70%)`,
          willChange: 'transform',
          transform: 'translateZ(0)',
        }}
      />
      <div 
        className="absolute top-1/4 -right-32 w-[600px] h-[600px] rounded-full animate-blob pointer-events-none"
        style={{
          animationDelay: '3s',
          background: `radial-gradient(circle, ${color2} 0%, rgba(0,0,0,0) 70%)`,
          willChange: 'transform',
          transform: 'translateZ(0)',
        }}
      />
      <div 
        className="absolute -bottom-32 left-1/3 w-[700px] h-[700px] rounded-full animate-blob pointer-events-none"
        style={{
          animationDelay: '6s',
          background: `radial-gradient(circle, ${color3} 0%, rgba(0,0,0,0) 70%)`,
          willChange: 'transform',
          transform: 'translateZ(0)',
        }}
      />

      {/* Cybernetic High-Tech Grid Texture */}
      <div 
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.35) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.35) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px'
        }}
      />

      {/* Subtle Scanline CRT Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.012] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.4) 50%)',
          backgroundSize: '100% 4px'
        }}
      />

      {/* Deep Radial Vignette */}
      <div className="absolute inset-0 bg-radial-vignette opacity-80" />

      {/* Special Red John Atmospheric Calling Card Watermark */}
      {themeKey === 'redjohn' && (
        <div className="absolute -top-10 -right-10 w-[550px] h-[550px] opacity-[0.07] pointer-events-none select-none transition-opacity duration-1000 rotate-12">
          <RedJohnSmiley className="w-full h-full text-red-600" color="#ef4444" glowing={false} />
        </div>
      )}

      {/* Special Roblox DOORS Atmospheric Seek Eye Watermark */}
      {themeKey === 'doors' && (
        <div className="absolute -bottom-16 -right-10 w-[550px] h-[550px] opacity-[0.09] pointer-events-none select-none transition-opacity duration-1000 rotate-[-8deg]">
          <SeekEye className="w-full h-full" color="#f59e0b" glowing={true} opacity={0.6} />
        </div>
      )}

      {/* Special Sonic the Hedgehog Gold Ring Watermark */}
      {themeKey === 'sonic' && (
        <div className="absolute -top-12 -right-12 w-[520px] h-[520px] opacity-[0.10] pointer-events-none select-none transition-opacity duration-1000">
          <SonicRing className="w-full h-full" glowing={true} />
        </div>
      )}
    </div>
  );
}
