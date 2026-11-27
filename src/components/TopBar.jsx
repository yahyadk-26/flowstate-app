import React, { useState } from 'react';
import { Timer, Clock, StopCircle, Maximize, Minimize2, Minus, X, Sparkles, Rocket, Settings2 } from 'lucide-react';
import { THEMES } from './BackgroundMesh';
import { playClickSound } from '../utils/sound';
import RedJohnSmiley from './RedJohnSmiley';
import SeekEye from './SeekEye';
import SonicRing from './SonicRing';

const DEFAULT_URLS = [
  'https://missionjeet.com',
  'https://gemini.google.com',
  'https://youtube.com'
];

export default function TopBar({
  activeTab,
  setActiveTab,
  themeKey,
  isZenMode,
  isFullscreen,
  onToggleFullscreen,
  isTimerRunning
}) {
  const [isHoveringTop, setIsHoveringTop] = useState(false);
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

  const theme = THEMES[themeKey] || THEMES.cyberpunk;
  const isRedJohn = themeKey === 'redjohn';
  const isDoors = themeKey === 'doors';
  const isSonic = themeKey === 'sonic';

  const handleTabChange = (tab) => {
    playClickSound();
    setActiveTab(tab);
  };

  const handleLaunch = () => {
    playClickSound();
    if (window.electronAPI?.launchWorkspace) {
      window.electronAPI.launchWorkspace(urls);
    } else {
      urls.forEach(url => window.open(url, '_blank'));
    }
  };

  const handleSaveUrls = (e) => {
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

  const handleMinimize = () => {
    if (window.electronAPI?.minimize) window.electronAPI.minimize();
  };

  const handleClose = () => {
    if (window.electronAPI?.close) window.electronAPI.close();
  };

  const shouldHide = (isTimerRunning || isZenMode) && !isHoveringTop;

  return (
    <div 
      className="fixed top-0 left-0 right-0 z-50 pointer-events-none"
      onMouseEnter={() => setIsHoveringTop(true)}
      onMouseLeave={() => setIsHoveringTop(false)}
    >
      {/* Invisible hover trigger strip at top edge */}
      <div className="absolute top-0 left-0 right-0 h-6 pointer-events-auto" />

      {/* Main Top Header Bar */}
      <header className={`pointer-events-auto w-full px-2 sm:px-6 py-2 sm:py-3 titlebar-drag transition-all duration-500 ease-out flex items-center justify-between ${
        shouldHide ? '-translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
      }`}>
        
        {/* Brand (Left Column) */}
        <div className="flex items-center gap-2 sm:gap-3 titlebar-nodrag group cursor-default w-auto sm:w-64 shrink-0">
          {isSonic ? (
            <div className="w-5 h-5 flex items-center justify-center shrink-0">
              <SonicRing className="w-5 h-5" glowing={true} />
            </div>
          ) : isDoors ? (
            <div className="w-5 h-5 flex items-center justify-center shrink-0">
              <SeekEye className="w-5 h-5 text-amber-500 animate-pulse" color="#f59e0b" glowing={true} />
            </div>
          ) : isRedJohn ? (
            <div className="w-5 h-5 flex items-center justify-center shrink-0">
              <RedJohnSmiley className="w-5 h-5 text-red-500 animate-pulse" color="#ef4444" glowing={true} />
            </div>
          ) : (
            <div 
              className="w-2.5 h-2.5 rounded-full animate-ping shadow-lg transition-transform group-hover:scale-125"
              style={{ backgroundColor: theme.accent }}
            />
          )}
          <span className="text-xs sm:text-sm font-extrabold tracking-widest uppercase text-white/90 hidden xs:inline">
            {isSonic ? (
              <>SONIC <span className="text-yellow-400">SPEED</span></>
            ) : isDoors ? (
              <>ROBLOX <span style={{ color: theme.accent }}>DOORS</span></>
            ) : isRedJohn ? (
              <>RED <span style={{ color: theme.accent }}>JOHN</span></>
            ) : (
              <>FLOW<span style={{ color: theme.accent }}>STATE</span></>
            )}
          </span>
          {isSonic ? (
            <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-blue-950/80 border border-yellow-400/40 text-yellow-300 font-bold hidden xs:inline">
              SEGA
            </span>
          ) : isDoors ? (
            <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-amber-950/80 border border-amber-500/40 text-amber-400 font-bold hidden xs:inline">
              HOTEL
            </span>
          ) : isRedJohn && (
            <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-red-950/80 border border-red-500/40 text-red-400 font-bold hidden xs:inline">
              CBI
            </span>
          )}
        </div>

        {/* Center Cluster: Main Tabs + BIG Launch Workspace Button (100% Centered) */}
        <div className="flex items-center gap-1.5 sm:gap-3 titlebar-nodrag mx-auto">
          {/* Main Navigation Tabs */}
          <div className="flex items-center bg-black/60 border border-white/10 rounded-full p-0.5 sm:p-1 backdrop-blur-2xl shadow-2xl">
            <button
              onClick={() => handleTabChange('timer')}
              className={`shiny-bling group flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-5 py-1.5 sm:py-2 rounded-full text-[10px] sm:text-xs font-bold tracking-wider transition-all duration-300 ${
                activeTab === 'timer'
                  ? `${theme.tagClass} shadow-[0_0_25px_rgba(255,255,255,0.2)] text-white scale-105`
                  : 'text-zinc-400 hover:text-white hover:bg-white/[0.08]'
              }`}
            >
              <Timer className="w-3.5 h-3.5" />
              <span>TIMER</span>
              {activeTab === 'timer' && (
                <Sparkles className="w-2.5 h-2.5 text-cyan-300 animate-twinkle ml-0.5 hidden xs:inline" />
              )}
            </button>

            <button
              onClick={() => handleTabChange('stopwatch')}
              className={`shiny-bling group flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-5 py-1.5 sm:py-2 rounded-full text-[10px] sm:text-xs font-bold tracking-wider transition-all duration-300 ${
                activeTab === 'stopwatch'
                  ? `${theme.tagClass} shadow-[0_0_25px_rgba(255,255,255,0.2)] text-white scale-105`
                  : 'text-zinc-400 hover:text-white hover:bg-white/[0.08]'
              }`}
            >
              <StopCircle className="w-3.5 h-3.5" />
              <span className="hidden xs:inline">STOPWATCH</span>
              <span className="xs:hidden">STOP</span>
              {activeTab === 'stopwatch' && (
                <Sparkles className="w-2.5 h-2.5 text-cyan-300 animate-twinkle ml-0.5 hidden xs:inline" />
              )}
            </button>

            <button
              onClick={() => handleTabChange('clock')}
              className={`shiny-bling group flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-5 py-1.5 sm:py-2 rounded-full text-[10px] sm:text-xs font-bold tracking-wider transition-all duration-300 ${
                activeTab === 'clock'
                  ? `${theme.tagClass} shadow-[0_0_25px_rgba(255,255,255,0.2)] text-white scale-105`
                  : 'text-zinc-400 hover:text-white hover:bg-white/[0.08]'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>CLOCK</span>
              {activeTab === 'clock' && (
                <Sparkles className="w-2.5 h-2.5 text-cyan-300 animate-twinkle ml-0.5 hidden xs:inline" />
              )}
            </button>
          </div>

          {/* BIG PROMINENT LAUNCH WORKSPACE BUTTON */}
          <div className={`relative flex items-center bg-black/60 border rounded-full p-0.5 sm:p-1 backdrop-blur-2xl ${
            isSonic
              ? 'border-yellow-400/50 shadow-[0_0_25px_rgba(250,204,21,0.35)]'
              : isDoors
                ? 'border-amber-500/50 shadow-[0_0_25px_rgba(217,119,6,0.35)]'
                : isRedJohn 
                  ? 'border-red-500/50 shadow-[0_0_25px_rgba(220,38,38,0.35)]' 
                  : 'border-cyan-500/30 shadow-[0_0_25px_rgba(6,182,212,0.2)]'
          }`}>
            <button
              onClick={handleLaunch}
              className={`shiny-bling bling-glow flex items-center gap-1.5 sm:gap-2 px-3 sm:px-6 py-1.5 sm:py-2 rounded-full text-[10px] sm:text-xs font-extrabold tracking-wider text-white bg-gradient-to-r ${theme.buttonAccent} hover:scale-105 active:scale-95 transition-all shadow-lg`}
              title={isSonic ? "Launch Green Hill Workspace" : isDoors ? "Open Hotel Study Workspace" : isRedJohn ? "Open Case Research Workspace" : "Open Mission JEET, Gemini & YouTube all at once"}
            >
              <Rocket className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-bounce shrink-0" />
              <span className="hidden sm:inline">{isSonic ? 'GREEN HILL ZONE' : isDoors ? 'ESCAPE THE HOTEL' : isRedJohn ? 'LAUNCH INVESTIGATION' : 'LAUNCH WORKSPACE'}</span>
              <span className="sm:hidden">{isSonic ? 'ACT 1' : isDoors ? 'DOOR 100' : isRedJohn ? 'INVESTIGATE' : 'WORKSPACE'}</span>
            </button>

            <button
              onClick={() => {
                setTempUrls(urls.join('\n'));
                setShowConfig(!showConfig);
              }}
              className="p-1.5 sm:p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors ml-0.5"
              title="Configure workspace links"
            >
              <Settings2 className="w-3.5 h-3.5" />
            </button>

            {/* Configure URLs Popover */}
            {showConfig && (
              <div className="absolute top-full mt-3 right-0 w-80 bg-zinc-950/95 border border-white/15 rounded-3xl p-4 shadow-2xl backdrop-blur-2xl z-50 text-left animate-in fade-in zoom-in-95">
                <div className="text-xs font-bold text-white mb-1">Study Workspace Links</div>
                <p className="text-[10px] text-zinc-400 mb-2.5">These open simultaneously when you click Launch Workspace.</p>
                <form onSubmit={handleSaveUrls}>
                  <textarea
                    rows={4}
                    value={tempUrls}
                    onChange={(e) => setTempUrls(e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-xl p-2.5 text-xs text-white font-mono focus:outline-none focus:border-cyan-500 mb-3"
                    placeholder="https://missionjeet.com&#10;https://gemini.google.com&#10;https://youtube.com"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowConfig(false)}
                      className="px-3 py-1.5 text-xs text-zinc-400 hover:text-white"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="shiny-bling px-4 py-1.5 rounded-xl bg-cyan-500 text-black text-xs font-bold hover:bg-cyan-400"
                    >
                      Save Links
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>

        {/* Window controls (Right Column) */}
        <div className="flex items-center justify-end gap-1 sm:gap-1.5 titlebar-nodrag w-auto sm:w-64 shrink-0">
          <button
            onClick={onToggleFullscreen}
            className="shiny-bling p-1.5 sm:p-2 rounded-full bg-white/[0.04] hover:bg-white/[0.12] text-zinc-400 hover:text-white border border-white/5 transition-all hover:scale-105"
            title={isFullscreen ? "Exit Fullscreen (F11)" : "Enter Fullscreen (F11)"}
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize className="w-3.5 h-3.5" />}
          </button>

          <div className="hidden sm:flex items-center pl-1 border-l border-white/10 gap-0.5">
            <button
              onClick={handleMinimize}
              className="p-1.5 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
              title="Minimize"
            >
              <Minus className="w-3 h-3" />
            </button>
            <button
              onClick={handleClose}
              className="p-1.5 rounded-lg hover:bg-rose-600/80 text-zinc-400 hover:text-white transition-colors"
              title="Close"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        </div>

      </header>
    </div>
  );
}
