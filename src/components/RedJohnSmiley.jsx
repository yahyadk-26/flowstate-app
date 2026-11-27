import React from 'react';

/**
 * The Iconic Red John Bloody Smiley Face from "The Mentalist"
 * Hand-painted style single-stroke circle with two finger dabs for eyes
 * and a wide, sinister curved grin.
 */
export default function RedJohnSmiley({ 
  className = "w-24 h-24", 
  color = "#dc2626", 
  glowing = true,
  opacity = 1 
}) {
  return (
    <svg 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} transition-all duration-700 select-none pointer-events-none`}
      style={{ opacity }}
    >
      <defs>
        {glowing && (
          <filter id="redJohnGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        )}
      </defs>

      <g filter={glowing ? "url(#redJohnGlow)" : undefined}>
        {/* 
          1. Hand-Painted Outer Circle
          Starts at top left (~48, 11), curves clockwise down through right, 
          bottom, left, and meets back near the top with hand-drawn organic curvature.
        */}
        <path
          d="M 52 11 
             C 72 10, 89 25, 90 48
             C 91 70, 75 89, 51 90
             C 27 91, 10 74, 11 50
             C 12 28, 29 13, 47 11
             C 50 10.6, 54 11.2, 57 12"
          stroke={color}
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Subtle blood drip accents along the outer circumference */}
        <path
          d="M 50 90 Q 51 95 50.5 98 Q 50 99 49.5 97 Z"
          fill={color}
          opacity="0.8"
        />
        <path
          d="M 72 82 Q 74 86 73.5 88 Q 73 89 72.5 87 Z"
          fill={color}
          opacity="0.7"
        />

        {/* 
          2. Left Eye
          Organic finger-dab mark
        */}
        <path
          d="M 33 37 
             C 34 34, 38 34, 39 37 
             C 40 40, 35 43, 33 41 
             C 32 39.5, 32.5 38, 33 37 Z"
          fill={color}
        />

        {/* 
          3. Right Eye
          Slightly asymmetrical finger dab
        */}
        <path
          d="M 62 36 
             C 63 33, 67 33, 68 36 
             C 69 39.5, 65 42.5, 62.5 41 
             C 61.5 39.5, 61.5 37.5, 62 36 Z"
          fill={color}
        />

        {/* 
          4. The Iconic Sinister Smile
          Wide, curved finger-paint arc stretching across the lower face
        */}
        <path
          d="M 28 58 
             C 36 73, 64 74, 73 57
             C 75 54, 76 56, 74 59
             C 64 77, 34 76, 26 60
             C 25 58, 27 56, 28 58 Z"
          fill={color}
        />

        {/* Tiny drip below the center of the smile */}
        <path
          d="M 51 75 Q 51.5 79 51 81 Q 50.5 82 50 80 Z"
          fill={color}
          opacity="0.75"
        />
      </g>
    </svg>
  );
}
