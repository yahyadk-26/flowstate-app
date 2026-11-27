import React from 'react';

/**
 * Seek's Iconic Staring Creepy Eye from Roblox DOORS
 * Features ink/slime tendrils, a wide unblinking eyeball, and a glowing iris.
 */
export default function SeekEye({ className = "w-48 h-48", glowing = false, color = "#f59e0b", opacity = 0.85 }) {
  return (
    <svg 
      className={`transition-all duration-700 select-none pointer-events-none ${className}`} 
      viewBox="0 0 200 200" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      style={{
        filter: glowing ? `drop-shadow(0 0 25px ${color}) drop-shadow(0 0 50px rgba(245, 158, 11, 0.4))` : 'none',
        opacity
      }}
    >
      <defs>
        <radialGradient id="seekEyeGradient" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="35%" stopColor={color} />
          <stop offset="70%" stopColor="#78350f" />
          <stop offset="100%" stopColor="#0a0806" />
        </radialGradient>
        
        <radialGradient id="seekPupil" cx="45%" cy="45%" r="50%">
          <stop offset="0%" stopColor="#18181b" />
          <stop offset="75%" stopColor="#000000" />
          <stop offset="100%" stopColor="#050505" />
        </radialGradient>
      </defs>

      {/* Creeping Inky Black Tendrils / Slime Droplets around the socket */}
      <g fill="#090705">
        <path d="M 25 100 Q 10 70 30 50 Q 55 35 100 28 Q 145 35 170 50 Q 190 70 175 100 Q 190 130 170 150 Q 145 165 100 172 Q 55 165 30 150 Q 10 130 25 100 Z" />
        {/* Dripping ink tendrils */}
        <path d="M 45 145 Q 35 175 40 190 Q 45 175 55 150 Z" />
        <path d="M 95 170 Q 98 198 102 198 Q 106 185 108 170 Z" />
        <path d="M 150 148 Q 165 180 160 192 Q 152 175 142 152 Z" />
        <path d="M 30 65 Q 12 50 8 35 Q 22 45 40 55 Z" />
        <path d="M 168 62 Q 188 45 192 30 Q 178 45 158 55 Z" />
      </g>

      {/* Outer Eye Socket Sclera (Dark stained parchment) */}
      <ellipse cx="100" cy="100" rx="68" ry="42" fill="#1c1917" stroke="#451a03" strokeWidth="3" />
      
      {/* Vein lines in the sclera */}
      <path d="M 36 100 Q 55 95 72 98" stroke="#7f1d1d" strokeWidth="1.5" strokeOpacity="0.6" strokeLinecap="round" />
      <path d="M 40 106 Q 60 108 70 104" stroke="#7f1d1d" strokeWidth="1" strokeOpacity="0.5" strokeLinecap="round" />
      <path d="M 164 100 Q 145 95 128 98" stroke="#7f1d1d" strokeWidth="1.5" strokeOpacity="0.6" strokeLinecap="round" />
      <path d="M 160 106 Q 140 108 130 104" stroke="#7f1d1d" strokeWidth="1" strokeOpacity="0.5" strokeLinecap="round" />

      {/* Glowing Iris */}
      <circle cx="100" cy="100" r="32" fill="url(#seekEyeGradient)" />
      
      {/* Guiding Light Cyan Rim Shimmer inside iris */}
      <circle cx="100" cy="100" r="31" fill="none" stroke="#22d3ee" strokeWidth="1.5" strokeOpacity="0.4" />

      {/* Large Unblinking Staring Pupil */}
      <ellipse cx="100" cy="100" rx="16" ry="19" fill="url(#seekPupil)" />

      {/* Specular Glint Reflection */}
      <circle cx="93" cy="92" r="5" fill="#ffffff" opacity="0.9" />
      <circle cx="106" cy="106" r="2.5" fill="#ffffff" opacity="0.6" />
    </svg>
  );
}
