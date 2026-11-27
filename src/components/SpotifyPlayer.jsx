import React, { useState, useEffect } from 'react';
import { Music2, X, ExternalLink, Sparkles, ChevronDown, ChevronUp, Plus, Disc } from 'lucide-react';
import { THEMES } from './BackgroundMesh';
import { playClickSound } from '../utils/sound';

const CURATED_PLAYLISTS = [
  {
    id: '37i9dQZF1DX8Uebhn9wzrS',
    name: 'Deep Focus',
    genre: 'Ambient / Drone',
    desc: 'Keep calm and focus with ambient study beats.'
  },
  {
    id: '0vvXsWCC9xrXsKd4FyS8kM',
    name: 'Lofi Beats',
    genre: 'Chilled Hip-Hop',
    desc: 'The classic cozy lofi study session.'
  },
  {
    id: '37i9dQZF1DXdLEN7aqioXM',
    name: 'Cyberpunk & Synth',
    genre: 'Synthwave Flow',
    desc: 'Atmospheric retro-futuristic beats.'
  },
  {
    id: '37i9dQZF1DX4sWSpwq3LiO',
    name: 'Peaceful Piano',
    genre: 'Solo Piano',
    desc: 'Peaceful piano music for deep work.'
  },
  {
    id: '37i9dQZF1DX3rxVfibe1L0',
    name: 'Mood Booster',
    genre: 'Uplifting Flow',
    desc: 'Upbeat focus energy to power through.'
  }
];

export default function SpotifyPlayer({ themeKey, isOpen, onClose, isZenMode }) {
  const [currentUri, setCurrentUri] = useState(() => {
    return localStorage.getItem('flow_spotify_uri') || 'playlist/37i9dQZF1DX8Uebhn9wzrS';
  });
  const [customInput, setCustomInput] = useState('');
  const [isMinimized, setIsMinimized] = useState(false);
  const [showPlaylists, setShowPlaylists] = useState(false);

  const theme = THEMES[themeKey] || THEMES.cyberpunk;

  // Parse any regular Spotify link into an embed path
  const handleSetCustomUrl = (e) => {
    e.preventDefault();
    if (!customInput.trim()) return;

    playClickSound();
    let url = customInput.trim();
    let embedPath = '';

    try {
      if (url.includes('spotify.com/')) {
        const parts = url.split('spotify.com/')[1].split('?')[0];
        embedPath = parts; // e.g. "playlist/37i9dQZF1DX8Uebhn9wzrS" or "track/..." or "album/..."
      } else if (url.startsWith('spotify:')) {
        embedPath = url.replace('spotify:', '').replace(/:/g, '/');
      } else {
        embedPath = `playlist/${url}`;
      }

      setCurrentUri(embedPath);
      localStorage.setItem('flow_spotify_uri', embedPath);
      setCustomInput('');
    } catch (err) {
      console.error('Invalid Spotify URL', err);
    }
  };

  const selectPlaylist = (playlistId) => {
    playClickSound();
    const uri = `playlist/${playlistId}`;
    setCurrentUri(uri);
    localStorage.setItem('flow_spotify_uri', uri);
  };

  if (!isOpen || isZenMode) return null;

  const embedSrc = `https://open.spotify.com/embed/${currentUri}?utm_source=generator&theme=0`;

  return (
    <div 
      className={`fixed z-50 transition-all duration-300 ${
        isMinimized 
          ? 'bottom-6 right-6 w-72' 
          : 'bottom-6 right-6 w-[380px] sm:w-[420px]'
      }`}
    >
      <div className="bg-zinc-950/95 border border-white/15 rounded-3xl shadow-2xl backdrop-blur-2xl overflow-hidden flex flex-col">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between px-4 py-3 bg-white/[0.03] border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-xl bg-[#1DB954]/20 border border-[#1DB954]/40">
              <Disc className="w-4 h-4 text-[#1DB954] animate-spin-slow" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-white tracking-wider">SPOTIFY</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#1DB954] animate-pulse"></span>
              </div>
              <p className="text-[10px] text-zinc-400">Flow State Audio</p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            {/* Playlist switcher dropdown button */}
            <button
              onClick={() => setShowPlaylists(!showPlaylists)}
              className="px-2.5 py-1 rounded-xl text-[11px] font-semibold text-zinc-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/5 transition-all"
            >
              Playlists
            </button>

            {/* Minimize / Expand */}
            <button
              onClick={() => setIsMinimized(!isMinimized)}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
              title={isMinimized ? "Expand" : "Minimize"}
            >
              {isMinimized ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {/* Close */}
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
              title="Close player"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Playlist selection drawer */}
        {showPlaylists && !isMinimized && (
          <div className="p-3 bg-black/60 border-b border-white/10 max-h-56 overflow-y-auto space-y-1.5 text-xs animate-in slide-in-from-top-2 duration-200">
            <div className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 px-2 py-1">
              Curated Focus Channels
            </div>
            {CURATED_PLAYLISTS.map((pl) => (
              <button
                key={pl.id}
                onClick={() => {
                  selectPlaylist(pl.id);
                  setShowPlaylists(false);
                }}
                className={`w-full flex items-center justify-between p-2 rounded-xl text-left transition-all ${
                  currentUri.includes(pl.id)
                    ? 'bg-[#1DB954]/20 border border-[#1DB954]/40 text-white'
                    : 'hover:bg-white/5 text-zinc-300'
                }`}
              >
                <div>
                  <div className="font-semibold text-white">{pl.name}</div>
                  <div className="text-[10px] text-zinc-500">{pl.desc}</div>
                </div>
                <span className="text-[10px] font-mono text-zinc-500">{pl.genre}</span>
              </button>
            ))}

            {/* Custom Playlist / Track Link Input */}
            <form onSubmit={handleSetCustomUrl} className="pt-2 border-t border-white/10 flex items-center gap-1.5">
              <input
                type="text"
                placeholder="Paste any Spotify playlist or track URL..."
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                className="flex-1 bg-black/40 border border-white/10 rounded-xl px-2.5 py-1.5 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-white/30"
              />
              <button
                type="submit"
                className="shiny-bling px-3 py-1.5 rounded-xl bg-[#1DB954] text-black font-bold text-xs hover:bg-[#1ed760] transition-colors"
              >
                Load
              </button>
            </form>
          </div>
        )}

        {/* Spotify Official Embed Player */}
        {!isMinimized && (
          <div className="p-3 bg-black/40">
            <iframe
              key={embedSrc}
              src={embedSrc}
              width="100%"
              height="280"
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="rounded-2xl shadow-lg border border-white/5"
            />
            
            <div className="flex items-center justify-between px-2 pt-2 text-[10px] text-zinc-500">
              <span>💡 Click <strong>Log In</strong> inside the player for your full library</span>
              <a 
                href="https://open.spotify.com" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-1 text-zinc-400 hover:text-white transition-colors"
              >
                <span>Spotify Web</span>
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
            </div>
          </div>
        )}

        {/* Compact Bar when Minimized */}
        {isMinimized && (
          <div 
            onClick={() => setIsMinimized(false)}
            className="p-3 flex items-center justify-between cursor-pointer hover:bg-white/[0.04] transition-colors"
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#1DB954] animate-ping" />
              <span className="text-xs font-semibold text-zinc-300">Spotify Playing</span>
            </div>
            <span className="text-[10px] text-zinc-500 font-mono">Click to expand</span>
          </div>
        )}

      </div>
    </div>
  );
}
