import React, { useState } from 'react';
import { Rocket, ExternalLink, Settings2, Check, Sparkles } from 'lucide-react';
import { playClickSound } from '../utils/sound';

const DEFAULT_URLS = [
  'https://missionjeet.com',
  'https://gemini.google.com',
  'https://youtube.com'
];

export default function OneClickLauncher({ isZenMode }) {
  const [urls, setUrls] = useState(() => {
    try {
      const saved = localStorage.getItem('flow_workspace_urls');
      return saved ? JSON.parse(saved) : DEFAULT_URLS;
    } catch (e) {
      return DEFAULT_URLS;
    }
  });
  const [showConfig, setShowConfig] = useState(false);
  const [tempUrls, setTempUrls] = useState(urls.join('\n'));

  if (isZenMode) return null;

  const launch = () => {
    playClickSound();
    if (window.electronAPI?.launchWorkspace) {
      window.electronAPI.launchWorkspace(urls);
    } else {
      urls.forEach(url => window.open(url, '_blank'));
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    const split = tempUrls
      .split('\n')
      .map(u => u.trim())
      .filter(u => u.length > 0)
      .map(u => (u.startsWith('http') ? u : `https://${u}`));

    setUrls(split);
    localStorage.setItem('flow_workspace_urls', JSON.stringify(split));
    setShowConfig(false);
  };

  return (
    <div className="relative">
      <div className="flex items-center gap-1 bg-black/40 border border-white/10 rounded-2xl p-1 backdrop-blur-xl shadow-lg">
        <button
          onClick={launch}
          className="shiny-bling flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500/20 to-blue-600/20 hover:from-cyan-500/30 hover:to-blue-600/30 text-cyan-300 hover:text-white border border-cyan-500/30 text-xs font-bold transition-all hover:scale-105 active:scale-95"
          title="Open Mission JEET, Gemini & YouTube at once"
        >
          <Rocket className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span>Launch Workspace</span>
        </button>

        <button
          onClick={() => {
            setTempUrls(urls.join('\n'));
            setShowConfig(!showConfig);
          }}
          className="p-1.5 rounded-xl text-zinc-500 hover:text-white hover:bg-white/10 transition-colors"
          title="Configure workspace links"
        >
          <Settings2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {showConfig && (
        <div className="absolute top-full mt-2 left-0 w-72 bg-zinc-950/95 border border-white/15 rounded-2xl p-3 shadow-2xl backdrop-blur-2xl z-50 animate-in fade-in zoom-in-95">
          <div className="text-xs font-bold text-white mb-1">Study Workspace Links</div>
          <p className="text-[10px] text-zinc-400 mb-2">One URL per line. These open simultaneously on launch.</p>
          
          <form onSubmit={handleSave}>
            <textarea
              rows={4}
              value={tempUrls}
              onChange={(e) => setTempUrls(e.target.value)}
              className="w-full bg-black/50 border border-white/10 rounded-xl p-2 text-xs text-white font-mono focus:outline-none focus:border-cyan-500 mb-2"
              placeholder="https://missionjeet.com&#10;https://gemini.google.com&#10;https://youtube.com"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowConfig(false)}
                className="px-2.5 py-1 text-xs text-zinc-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="shiny-bling px-3 py-1 rounded-lg bg-cyan-500 text-black text-xs font-bold hover:bg-cyan-400"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
