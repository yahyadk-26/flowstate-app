import React, { useState } from 'react';
import { Volume2, VolumeX, Headphones, Waves, CloudRain, BrainCircuit } from 'lucide-react';
import { ambientAudio } from '../utils/audioGenerator';
import { THEMES } from './BackgroundMesh';

const SOUNDS = [
  { id: 'none', label: 'Mute', icon: VolumeX },
  { id: 'brown', label: 'Brown Noise', icon: Waves, desc: 'Deep warm rumble for deep focus' },
  { id: 'pink', label: 'Pink Noise', icon: Headphones, desc: 'Smooth waterfall balance' },
  { id: 'rain', label: 'Rain Shower', icon: CloudRain, desc: 'Relaxing ambient drizzle' },
  { id: 'binaural', label: '40Hz Gamma Tone', icon: BrainCircuit, desc: 'Binaural beats for cognition' },
];

export default function AmbientSoundModal({ themeKey, isOpen, onClose }) {
  const [activeSound, setActiveSound] = useState('none');
  const [volume, setVolume] = useState(0.4);

  const theme = THEMES[themeKey] || THEMES.cyberpunk;

  const handleSelectSound = (id) => {
    setActiveSound(id);
    if (id === 'none') {
      ambientAudio.stop();
    } else {
      ambientAudio.play(id);
    }
  };

  const handleVolumeChange = (e) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    ambientAudio.setVolume(val);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div 
        className="w-full max-w-md bg-zinc-950/90 border border-white/10 rounded-3xl p-6 shadow-2xl backdrop-blur-2xl animate-in fade-in zoom-in-95 duration-200"
      >
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Headphones className="w-5 h-5 text-zinc-400" />
            <h3 className="text-base font-bold text-white tracking-wide">Ambient Audio Generator</h3>
          </div>
          <button 
            onClick={onClose}
            className="text-zinc-500 hover:text-white text-xs font-semibold px-2 py-1 rounded-lg hover:bg-white/10"
          >
            Done
          </button>
        </div>

        {/* Sound Selection Grid */}
        <div className="space-y-2 mt-4">
          {SOUNDS.map((sound) => {
            const Icon = sound.icon;
            const isSelected = activeSound === sound.id;
            return (
              <button
                key={sound.id}
                onClick={() => handleSelectSound(sound.id)}
                className={`w-full flex items-center justify-between p-3 rounded-2xl border text-left transition-all ${
                  isSelected
                    ? `${theme.tagClass} border-cyan-500/50 shadow-[0_0_20px_rgba(6,182,212,0.15)]`
                    : 'bg-white/[0.03] hover:bg-white/[0.07] border-white/5 text-zinc-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-xl ${isSelected ? 'bg-white/20' : 'bg-white/5'}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{sound.label}</div>
                    {sound.desc && <div className="text-xs text-zinc-500">{sound.desc}</div>}
                  </div>
                </div>

                {isSelected && sound.id !== 'none' && (
                  <span className="flex h-2.5 w-2.5 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Volume Slider */}
        {activeSound !== 'none' && (
          <div className="mt-6 pt-4 border-t border-white/10">
            <div className="flex items-center justify-between text-xs text-zinc-400 mb-2 font-mono">
              <span>Volume</span>
              <span>{Math.round(volume * 100)}%</span>
            </div>
            <div className="flex items-center gap-3">
              <Volume2 className="w-4 h-4 text-zinc-500" />
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={handleVolumeChange}
                className="w-full h-1.5"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
