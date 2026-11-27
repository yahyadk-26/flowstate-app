import React, { useState } from 'react';
import { ChevronDown, BookOpen } from 'lucide-react';
import { playClickSound } from '../utils/sound';

export const SUBJECTS = [
  { id: 'physics', label: 'Physics', icon: '⚛️', color: 'from-blue-500/20 to-cyan-500/20 text-cyan-300 border-cyan-500/30' },
  { id: 'chemistry', label: 'Chemistry', icon: '🧪', color: 'from-emerald-500/20 to-teal-500/20 text-emerald-300 border-emerald-500/30' },
  { id: 'math', label: 'Mathematics', icon: '📐', color: 'from-purple-500/20 to-fuchsia-500/20 text-purple-300 border-purple-500/30' },
  { id: 'general', label: 'General Study', icon: '📚', color: 'from-zinc-500/20 to-zinc-700/20 text-zinc-300 border-zinc-500/30' }
];

export default function SubjectPicker({ activeSubject, setActiveSubject, isZenMode }) {
  const [isOpen, setIsOpen] = useState(false);

  if (isZenMode) return null;

  const current = SUBJECTS.find(s => s.id === activeSubject) || SUBJECTS[0];

  const handleSelect = (id) => {
    playClickSound();
    setActiveSubject(id);
    localStorage.setItem('flow_active_subject', id);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`shiny-bling flex items-center gap-2 px-3.5 py-1.5 rounded-2xl border text-xs font-semibold backdrop-blur-xl shadow-lg transition-all hover:scale-105 bg-gradient-to-r ${current.color}`}
      >
        <span>{current.icon}</span>
        <span>{current.label}</span>
        <ChevronDown className="w-3.5 h-3.5 opacity-60 ml-0.5" />
      </button>

      {isOpen && (
        <div className="absolute top-full mt-2 left-0 w-44 bg-zinc-950/95 border border-white/15 rounded-2xl p-1.5 shadow-2xl backdrop-blur-2xl z-50 animate-in fade-in zoom-in-95 duration-150">
          <div className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 px-2 py-1">
            Tag Subject
          </div>
          {SUBJECTS.map((sub) => (
            <button
              key={sub.id}
              onClick={() => handleSelect(sub.id)}
              className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-left transition-all ${
                activeSubject === sub.id
                  ? 'bg-white/10 text-white'
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <span>{sub.icon}</span>
              <span>{sub.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
