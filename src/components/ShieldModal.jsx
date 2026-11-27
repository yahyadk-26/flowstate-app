import React, { useState } from 'react';
import { Shield, ShieldAlert, Check, Plus, Trash2, ExternalLink, HelpCircle, Laptop } from 'lucide-react';
import { THEMES } from './BackgroundMesh';
import { playClickSound } from '../utils/sound';

export default function ShieldModal({
  isOpen,
  onClose,
  themeKey,
  shieldEnabled,
  setShieldEnabled,
  allowedDomains,
  setAllowedDomains,
  isBlocking
}) {
  const [newDomain, setNewDomain] = useState('');
  const [showGuide, setShowGuide] = useState(false);

  const theme = THEMES[themeKey] || THEMES.cyberpunk;

  const handleAddDomain = (e) => {
    e.preventDefault();
    if (!newDomain.trim()) return;

    let clean = newDomain.trim().toLowerCase();
    try {
      if (clean.includes('://')) {
        clean = new URL(clean).hostname;
      }
    } catch (e) {}

    if (!allowedDomains.includes(clean)) {
      playClickSound();
      const updated = [...allowedDomains, clean];
      setAllowedDomains(updated);
      localStorage.setItem('flow_allowed_domains', JSON.stringify(updated));
      setNewDomain('');
    }
  };

  const handleRemoveDomain = (domain) => {
    playClickSound();
    const updated = allowedDomains.filter(d => d !== domain);
    setAllowedDomains(updated);
    localStorage.setItem('flow_allowed_domains', JSON.stringify(updated));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
      <div className="w-full max-w-lg bg-zinc-950/95 border border-white/15 rounded-3xl p-6 shadow-2xl backdrop-blur-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
          <div className="flex items-center gap-2.5">
            <div className={`p-2 rounded-xl ${shieldEnabled ? 'bg-cyan-500/20 text-cyan-400' : 'bg-white/5 text-zinc-500'}`}>
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-wide flex items-center gap-2">
                Study Shield
                <span className={`text-[10px] uppercase font-mono px-2 py-0.5 rounded-full border ${
                  isBlocking
                    ? 'bg-rose-500/20 border-rose-500/40 text-rose-300'
                    : shieldEnabled
                    ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300'
                    : 'bg-zinc-800 border-zinc-700 text-zinc-400'
                }`}>
                  {isBlocking ? 'Active (Restricting)' : shieldEnabled ? 'Armed (Auto-Lock on Timer)' : 'Disabled'}
                </span>
              </h3>
              <p className="text-xs text-zinc-400">Blocks non-whitelisted websites while your timer is running</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-zinc-500 hover:text-white text-xs font-semibold px-2 py-1 rounded-lg hover:bg-white/10 transition-colors"
          >
            Done
          </button>
        </div>

        {/* Master Toggle */}
        <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 mb-4">
          <div>
            <div className="text-sm font-semibold text-white">Enable Website Lockdown</div>
            <div className="text-xs text-zinc-400">Automatically restrict Chrome/Edge when you press Start Flow</div>
          </div>
          <button
            onClick={() => {
              playClickSound();
              setShieldEnabled(!shieldEnabled);
              localStorage.setItem('flow_shield_enabled', (!shieldEnabled).toString());
            }}
            className={`w-12 h-6 flex items-center rounded-full p-1 duration-300 cursor-pointer ${
              shieldEnabled ? 'bg-cyan-500 justify-end' : 'bg-zinc-700 justify-start'
            }`}
          >
            <div className="bg-white w-4 h-4 rounded-full shadow-md transform" />
          </button>
        </div>

        {/* Setup Helper Banner */}
        <div className="mb-4 p-3 rounded-2xl bg-cyan-950/30 border border-cyan-500/30 flex items-start justify-between gap-3 text-xs">
          <div>
            <span className="font-bold text-cyan-300">Chrome / Edge Companion Extension: </span>
            <span className="text-zinc-300">Requires the free 1-click companion extension loaded in your browser.</span>
          </div>
          <button
            onClick={() => setShowGuide(!showGuide)}
            className="underline text-cyan-400 font-semibold whitespace-nowrap hover:text-cyan-300"
          >
            {showGuide ? 'Hide guide' : 'How to install (10s)'}
          </button>
        </div>

        {/* 10-second installation guide */}
        {showGuide && (
          <div className="mb-4 p-4 rounded-2xl bg-black/60 border border-white/10 space-y-2 text-xs text-zinc-300 animate-in slide-in-from-top-2">
            <div className="font-bold text-white mb-1">Quick 3-step setup in Chrome / Edge:</div>
            <ol className="list-decimal list-inside space-y-1.5 text-zinc-400">
              <li>Open <code className="text-cyan-300 bg-white/5 px-1 rounded">chrome://extensions</code> in your browser.</li>
              <li>Toggle <strong className="text-white">Developer mode</strong> in the top-right corner.</li>
              <li>Click <strong className="text-white">Load unpacked</strong> and select this folder:
                <div className="mt-1 font-mono text-[11px] p-2 bg-black/80 rounded-lg text-cyan-400 break-all select-all border border-white/10">
                  C:\Users\yahya\.gemini\antigravity\scratch\flow-app\extension
                </div>
              </li>
            </ol>
          </div>
        )}

        {/* Allowed Whitelist */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-zinc-400 px-1">
            <span>Whitelisted Study Websites</span>
            <span>{allowedDomains.length} allowed</span>
          </div>

          <div className="max-h-48 overflow-y-auto space-y-1.5 pr-1">
            {allowedDomains.map((domain) => (
              <div
                key={domain}
                className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/5 text-sm"
              >
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="font-mono text-zinc-200">{domain}</span>
                </div>
                {/* Don't remove core ones unless user wants to */}
                <button
                  onClick={() => handleRemoveDomain(domain)}
                  className="p-1 rounded-lg text-zinc-600 hover:text-rose-400 hover:bg-white/5 transition-colors"
                  title="Remove from whitelist"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          {/* Add custom domain */}
          <form onSubmit={handleAddDomain} className="flex items-center gap-2 pt-2">
            <input
              type="text"
              placeholder="Add another study site (e.g. wikipedia.org)..."
              value={newDomain}
              onChange={(e) => setNewDomain(e.target.value)}
              className="flex-1 bg-black/50 border border-white/15 rounded-xl px-3 py-2 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-cyan-500"
            />
            <button
              type="submit"
              className="shiny-bling px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
