import React from 'react';

/**
 * Iconic Sonic the Hedgehog Gold Ring
 * 3D-styled golden ring with specular shine and sparkle effects.
 */
export default function SonicRing({ className = "w-48 h-48", glowing = true, onClick }) {
  return (
    <div 
      onClick={onClick}
      className={`relative flex items-center justify-center select-none ${className} ${onClick ? 'cursor-pointer hover:scale-105 active:scale-95 transition-transform' : 'pointer-events-none'}`}
    >
      <svg 
        className="w-full h-full animate-spin-slow overflow-visible" 
        viewBox="0 0 200 200" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        style={{
          animationDuration: '6s',
          filter: glowing ? 'drop-shadow(0 0 25px #facc15) drop-shadow(0 0 50px rgba(234, 179, 8, 0.5))' : 'none'
        }}
      >
        <defs>
          {/* Gold Metallic Radial Gradient */}
          <radialGradient id="sonicGoldOuter" cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="25%" stopColor="#facc15" />
            <stop offset="65%" stopColor="#eab308" />
            <stop offset="85%" stopColor="#ca8a04" />
            <stop offset="100%" stopColor="#854d0e" />
          </radialGradient>

          {/* Inner Rim Gradient */}
          <linearGradient id="sonicGoldInner" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#854d0e" />
            <stop offset="40%" stopColor="#ca8a04" />
            <stop offset="70%" stopColor="#fef08a" />
            <stop offset="100%" stopColor="#a16207" />
          </linearGradient>

          {/* Specular Glint */}
          <linearGradient id="goldShine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>

        {/* Outer Ring Body */}
        <circle 
          cx="100" 
          cy="100" 
          r="80" 
          fill="none" 
          stroke="url(#sonicGoldOuter)" 
          strokeWidth="28" 
          strokeLinecap="round" 
        />

        {/* Inner Highlight Rim */}
        <circle 
          cx="100" 
          cy="100" 
          r="66" 
          fill="none" 
          stroke="url(#sonicGoldInner)" 
          strokeWidth="3" 
          strokeOpacity="0.8" 
        />

        {/* Outer Highlight Rim */}
        <circle 
          cx="100" 
          cy="100" 
          r="93" 
          fill="none" 
          stroke="#fef9c3" 
          strokeWidth="2" 
          strokeOpacity="0.9" 
        />

        {/* Specular Glint Sparkle 1 */}
        <ellipse cx="60" cy="40" rx="14" ry="4" transform="rotate(-30 60 40)" fill="url(#goldShine)" />
        {/* Specular Glint Sparkle 2 */}
        <ellipse cx="140" cy="160" rx="14" ry="4" transform="rotate(-30 140 160)" fill="url(#goldShine)" />
      </svg>
    </div>
  );
}
