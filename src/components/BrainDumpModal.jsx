import React, { useState } from 'react';
import { PenTool, X, Plus, Check, Trash2, CheckCircle2 } from 'lucide-react';
import { playClickSound } from '../utils/sound';

export default function BrainDumpModal({ isOpen, onClose }) {
  const [notes, setNotes] = useState(() => {
    try {
      const saved = localStorage.getItem('flow_brain_dump_notes');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });
  const [input, setInput] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    playClickSound();
    const newNote = {
      id: Date.now(),
      text: input.trim(),
      completed: false,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updated = [newNote, ...notes];
    setNotes(updated);
    localStorage.setItem('flow_brain_dump_notes', JSON.stringify(updated));
    setInput('');
  };

  const toggleComplete = (id) => {
    playClickSound();
    const updated = notes.map(n => n.id === id ? { ...n, completed: !n.completed } : n);
    setNotes(updated);
    localStorage.setItem('flow_brain_dump_notes', JSON.stringify(updated));
  };

  const handleDelete = (id) => {
    playClickSound();
    const updated = notes.filter(n => n.id !== id);
    setNotes(updated);
    localStorage.setItem('flow_brain_dump_notes', JSON.stringify(updated));
  };

  const handleClearAll = () => {
    playClickSound();
    setNotes([]);
    localStorage.setItem('flow_brain_dump_notes', JSON.stringify([]));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-zinc-950/95 border border-white/15 rounded-3xl p-6 shadow-2xl backdrop-blur-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400">
              <PenTool className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-wide">Brain Dump Scratchpad</h3>
              <p className="text-xs text-zinc-400">Jot thoughts down in 2 seconds & stay in flow</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Input Form */}
        <form onSubmit={handleAdd} className="flex items-center gap-2 mb-4">
          <input
            type="text"
            placeholder="Intrusive thought / task to handle later..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            autoFocus
            className="flex-1 bg-black/50 border border-white/15 rounded-2xl px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-amber-500"
          />
          <button
            type="submit"
            className="shiny-bling px-3.5 py-2.5 rounded-2xl bg-amber-500 text-black font-bold text-xs hover:bg-amber-400 transition-colors"
          >
            Dump
          </button>
        </form>

        {/* Notes List */}
        <div className="max-h-60 overflow-y-auto space-y-2 pr-1">
          {notes.length === 0 ? (
            <div className="text-center py-8 text-xs text-zinc-500">
              No pending thoughts. Your mind is clear! 🧘
            </div>
          ) : (
            notes.map((note) => (
              <div
                key={note.id}
                className={`flex items-center justify-between p-3 rounded-2xl border transition-all ${
                  note.completed
                    ? 'bg-white/[0.01] border-white/5 opacity-50'
                    : 'bg-white/[0.04] border-white/10 hover:border-white/20'
                }`}
              >
                <div
                  onClick={() => toggleComplete(note.id)}
                  className="flex items-center gap-2.5 flex-1 cursor-pointer"
                >
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                    note.completed ? 'bg-emerald-500 border-emerald-500' : 'border-zinc-600 hover:border-zinc-400'
                  }`}>
                    {note.completed && <Check className="w-3 h-3 text-black stroke-[3]" />}
                  </div>
                  <span className={`text-xs text-white ${note.completed ? 'line-through text-zinc-500' : ''}`}>
                    {note.text}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-zinc-600">{note.timestamp}</span>
                  <button
                    onClick={() => handleDelete(note.id)}
                    className="p-1 rounded-lg text-zinc-600 hover:text-rose-400 hover:bg-white/5 transition-colors"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {notes.length > 0 && (
          <div className="mt-4 pt-3 border-t border-white/10 flex justify-end">
            <button
              onClick={handleClearAll}
              className="text-[11px] text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              Clear all notes
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
