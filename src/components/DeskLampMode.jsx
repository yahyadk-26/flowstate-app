import React, { useState, useEffect } from 'react';
import { Sun, X, Moon, Flame, Trees, Sparkles } from 'lucide-react';
import { playClickSound } from '../utils/sound';

const LAMP_PRESETS = [
  { id: 'candle', name: 'Candlelight Amber', temp: '2700K', bg: 'bg-[#2b1807]', color: '#f59e0b', text: 'text-amber-100', icon: Flame },
  { id: 'warm', name: 'Soft Warm White', temp: '3500K', bg: 'bg-[#241e17]', color: '#fde68a', text: 'text-amber-50', icon: Sun },
  { id: 'moon', name: 'Moonlight Glow', temp: '5000K', bg: 'bg-[#0f172a]', color: '#38bdf8', text: 'text-sky-100', icon: Moon },
  { id: 'zen', name: 'Forest Emerald', temp: 'Zen', bg: 'bg-[#06241a]', color: '#34d399', text: 'text-emerald-100', icon: Trees },
];

export default function DeskLampMode({ isOpen, onClose }) {
  const [activePreset, setActivePreset] = useState('warm');
  const [brightness, setBrightness] = useState(85);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const current = LAMP_PRESETS.find(p => p.id === activePreset) || LAMP_PRESETS[1];

  const hours = time.getHours() % 12 || 12;
  const minutes = String(time.getMinutes()).padStart(2, '0');
  const ampm = time.getHours() >= 12 ? 'PM' : 'AM';

  return (
    <div 
      className={`fixed inset-0 z-50 flex flex-col justify-between p-8 select-none transition-all duration-700 ${current.bg}`}
      style={{
        filter: `brightness(${brightness}%)`
      }}
    >
      {/* Top Controls Bar */}
      <div className="flex items-center justify-between z-10">
        <div className="flex items-center gap-2">
          {LAMP_PRESETS.map((preset) => {
            const Icon = preset.icon;
            const isSelected = activePreset === preset.id;
            return (
              <button
                key={preset.id}
                onClick={() => {
                  playClickSound();
                  setActivePreset(preset.id);
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-bold border transition-all ${
                  isSelected
                    ? 'bg-white/20 border-white/40 text-white shadow-lg scale-105'
                    : 'bg-black/30 border-white/10 text-white/60 hover:text-white hover:bg-black/40'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{preset.name}</span>
              </button>
            );
          })}
        </div>

        <button
          onClick={onClose}
          className="flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-black/40 border border-white/15 text-white/80 hover:text-white hover:bg-black/60 text-xs font-bold transition-all"
        >
          <X className="w-4 h-4" />
          <span>Exit Lamp Mode (Esc)</span>
        </button>
      </div>

      {/* Center Giant Ambient Glow & Clock */}
      <div className="flex flex-col items-center justify-center text-center my-auto">
        {/* Soft radial aura behind clock */}
        <div 
          className="w-[500px] h-[500px] rounded-full blur-[160px] opacity-70 transition-all duration-1000 -mb-[250px]"
          style={{ backgroundColor: current.color }}
        />

        <div className="flex items-baseline font-mono font-bold tracking-tighter drop-shadow-2xl z-10" style={{ color: current.color }}>
          <span className="text-[10rem] sm:text-[14rem] leading-none opacity-90">
            {String(hours).padStart(2, '0')}
          </span>
          <span className="text-[7rem] sm:text-[10rem] leading-none mx-3 opacity-60 animate-pulse">
            :
          </span>
          <span className="text-[10rem] sm:text-[14rem] leading-none opacity-90">
            {minutes}
          </span>
          <span className="text-2xl sm:text-4xl ml-4 font-normal uppercase opacity-70">
            {ampm}
          </span>
        </div>

        <p className="text-sm font-medium tracking-widest uppercase mt-4 opacity-50 z-10 text-white">
          Ambient Study Backlight • Perfect for paper notebooks & physical textbooks
        </p>
      </div>

      {/* Bottom Brightness Slider */}
      <div className="flex items-center justify-center gap-4 z-10 max-w-sm mx-auto w-full bg-black/40 border border-white/10 rounded-2xl p-3 px-5 backdrop-blur-md">
        <Sun className="w-4 h-4 text-white/60" />
        <input
          type="range"
          min="20"
          max="100"
          value={brightness}
          onChange={(e) => setBrightness(parseInt(e.target.value, 10))}
          className="flex-1 h-1.5"
        />
        <span className="text-xs font-mono text-white/70 w-8 text-right">{brightness}%</span>
      </div>
    </div>
  );
}
