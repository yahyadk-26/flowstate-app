import React, { useState, useEffect, useCallback, useRef } from 'react';
import BackgroundMesh, { THEMES } from './components/BackgroundMesh';
import CosmicStarfield from './components/CosmicStarfield';
import CursorGlowTrail from './components/CursorGlowTrail';
import FuturisticHudOverlay from './components/FuturisticHudOverlay';
import TopBar from './components/TopBar';
import SideDock from './components/SideDock';
import TimerView from './components/TimerView';
import StopwatchView from './components/StopwatchView';
import ClockView from './components/ClockView';
import AmbientSoundModal from './components/AmbientSoundModal';
import ThemeSelectorModal from './components/ThemeSelectorModal';
import SpotifyPlayer from './components/SpotifyPlayer';
import ShieldModal from './components/ShieldModal';
import FormulaDrawer from './components/FormulaDrawer';
import BrainDumpModal from './components/BrainDumpModal';
import DeskLampMode from './components/DeskLampMode';
import SplashScreen from './components/SplashScreen';
import MiniPipHud from './components/MiniPipHud';
import RedJohnTransition from './components/RedJohnTransition';
import DoorsTransition from './components/DoorsTransition';
import SonicTransition from './components/SonicTransition';
import { playZenChime, playClickSound, playMentalistIntroTheme, playDoorsThemeSound, playSonicActClear, playSonicThemeSong, playSonicRingSound } from './utils/sound';
import confetti from 'canvas-confetti';

const DEFAULT_ALLOWED = [
  'missionjeet.com',
  'gemini.google.com',
  'youtube.com',
  'youtu.be',
  'googlevideo.com',
  'ytimg.com',
  'accounts.google.com',
  'google.com',
  'gstatic.com'
];

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [activeTab, setActiveTab] = useState('timer');
  const [themeKey, setThemeKey] = useState(() => localStorage.getItem('flow_theme') || 'cyberpunk');
  const [isZenMode, setIsZenMode] = useState(false);
  const [isPipMode, setIsPipMode] = useState(false);
  const [showRedJohnTransition, setShowRedJohnTransition] = useState(false);
  const [showDoorsTransition, setShowDoorsTransition] = useState(false);
  const [showSonicTransition, setShowSonicTransition] = useState(false);

  // Centralized Timer State (Persists across Fullscreen & PiP mode seamlessly)
  const [totalSeconds, setTotalSeconds] = useState(25 * 60);
  const [remainingSeconds, setRemainingSeconds] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const timerRef = useRef(null);

  // Centralized Question Solved Tracker (Syncs with PiP HUD)
  const [solvedCount, setSolvedCount] = useState(() => {
    return parseInt(localStorage.getItem('flow_problems_solved') || '0', 10);
  });

  // Modals / Drawers state
  const [isSoundModalOpen, setIsSoundModalOpen] = useState(false);
  const [isThemeModalOpen, setIsThemeModalOpen] = useState(false);
  const [isSpotifyOpen, setIsSpotifyOpen] = useState(false);
  const [isShieldModalOpen, setIsShieldModalOpen] = useState(false);
  const [isFormulaDrawerOpen, setIsFormulaDrawerOpen] = useState(false);
  const [isBrainDumpOpen, setIsBrainDumpOpen] = useState(false);
  const [isDeskLampOpen, setIsDeskLampOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [deflectedCount, setDeflectedCount] = useState(0);

  const [activeSubject, setActiveSubject] = useState(() => {
    return localStorage.getItem('flow_active_subject') || 'physics';
  });

  // Study Shield state
  const [shieldEnabled, setShieldEnabled] = useState(() => {
    const saved = localStorage.getItem('flow_shield_enabled');
    return saved !== null ? saved === 'true' : true;
  });
  const [allowedDomains, setAllowedDomains] = useState(() => {
    try {
      const saved = localStorage.getItem('flow_allowed_domains');
      return saved ? JSON.parse(saved) : DEFAULT_ALLOWED;
    } catch (e) {
      return DEFAULT_ALLOWED;
    }
  });
  const [isBlocking, setIsBlocking] = useState(false);

  // Master Timer Loop: Never unmounts, runs flawlessly across PiP and Full mode
  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setRemainingSeconds(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            setIsRunning(false);
            setIsFinished(true);
            if (themeKey === 'redjohn') {
              playMentalistIntroTheme();
            } else if (themeKey === 'doors') {
              playDoorsThemeSound();
            } else if (themeKey === 'sonic') {
              playSonicActClear();
            } else {
              playZenChime();
            }
            confetti({
              particleCount: 80,
              spread: 70,
              origin: { y: 0.6 }
            });
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isRunning]);

  const toggleTimer = () => {
    playClickSound();
    if (isFinished) {
      resetTimer();
      setIsRunning(true);
      return;
    }
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    playClickSound();
    setIsRunning(false);
    setIsFinished(false);
    setRemainingSeconds(totalSeconds);
  };

  const setPreset = (mins) => {
    playClickSound();
    setIsRunning(false);
    setIsFinished(false);
    const secs = mins * 60;
    setTotalSeconds(secs);
    setRemainingSeconds(secs);
  };

  const addMinutes = (mins) => {
    playClickSound();
    const addSecs = mins * 60;
    setIsFinished(false);
    setRemainingSeconds(prev => {
      const nextRemaining = prev + addSecs;
      setTotalSeconds(tot => Math.max(tot, nextRemaining));
      return nextRemaining;
    });
  };

  const incrementSolved = () => {
    const next = solvedCount + 1;
    setSolvedCount(next);
    localStorage.setItem('flow_problems_solved', next.toString());
  };

  // Sync shield status to Electron and local bridge server (only when shield/running state changes)
  useEffect(() => {
    const blocking = isRunning && shieldEnabled;
    setIsBlocking(blocking);

    const payload = {
      isBlocking: blocking,
      allowedDomains
    };

    if (window.electronAPI?.updateShield) {
      window.electronAPI.updateShield(payload);
    } else {
      fetch('http://127.0.0.1:5174/api/status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).catch(() => {});
    }
  }, [isRunning, shieldEnabled, allowedDomains]);

  // Poll deflection count from bridge only during active study
  useEffect(() => {
    if (!isRunning || !shieldEnabled) return;

    const pollDeflections = async () => {
      try {
        if (window.electronAPI?.getDeflections) {
          const count = await window.electronAPI.getDeflections();
          setDeflectedCount(count || 0);
        } else {
          const res = await fetch('http://127.0.0.1:5174/api/status');
          if (res.ok) {
            const data = await res.json();
            setDeflectedCount(data.deflectedCount || 0);
          }
        }
      } catch (e) {}
    };

    const interval = setInterval(pollDeflections, 3000);
    pollDeflections();
    return () => clearInterval(interval);
  }, [isRunning, shieldEnabled]);

  // Toggle PiP mode
  const handleTogglePip = (forceVal) => {
    const nextVal = typeof forceVal === 'boolean' ? forceVal : !isPipMode;
    setIsPipMode(nextVal);
    if (window.electronAPI?.togglePip) {
      window.electronAPI.togglePip(nextVal);
    }
  };

  // Sync theme changes to localStorage
  const handleSelectTheme = (newTheme) => {
    if (newTheme === 'redjohn' && themeKey !== 'redjohn') {
      setShowRedJohnTransition(true);
      playMentalistIntroTheme();
    } else if (newTheme === 'doors' && themeKey !== 'doors') {
      setShowDoorsTransition(true);
      playDoorsThemeSound();
    } else if (newTheme === 'sonic' && themeKey !== 'sonic') {
      setShowSonicTransition(true);
      playSonicThemeSong();
    }
    setThemeKey(newTheme);
    localStorage.setItem('flow_theme', newTheme);
  };

  // Toggle Fullscreen helper
  const handleToggleFullscreen = () => {
    if (window.electronAPI?.toggleFullscreen) {
      window.electronAPI.toggleFullscreen();
      setIsFullscreen(prev => !prev);
    } else {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
        setIsFullscreen(true);
      } else {
        document.exitFullscreen().catch(() => {});
        setIsFullscreen(false);
      }
    }
  };

  // Global keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      if (e.code === 'Space') {
        e.preventDefault();
        toggleTimer();
      } else if (e.key === 'F11' || e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        handleToggleFullscreen();
      } else if (e.key === 'z' || e.key === 'Z') {
        setIsZenMode(prev => !prev);
      } else if (e.key === 'p' || e.key === 'P') {
        handleTogglePip();
      } else if (e.key === 'm' || e.key === 'M') {
        setIsSpotifyOpen(prev => !prev);
      } else if (e.key === 'b' || e.key === 'B') {
        setIsBrainDumpOpen(prev => !prev);
      } else if (e.key === 'l' || e.key === 'L') {
        setIsDeskLampOpen(prev => !prev);
      } else if (e.key === '1') {
        setActiveTab('timer');
      } else if (e.key === '2') {
        setActiveTab('stopwatch');
      } else if (e.key === '3') {
        setActiveTab('clock');
      } else if (e.key === 't' || e.key === 'T') {
        const keys = Object.keys(THEMES);
        const nextIdx = (keys.indexOf(themeKey) + 1) % keys.length;
        handleSelectTheme(keys[nextIdx]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [themeKey, isPipMode, isRunning, isFinished]);

  // If in PiP Floating Mode, render only the compact floating HUD
  if (isPipMode) {
    return (
      <MiniPipHud
        remainingSeconds={remainingSeconds}
        isRunning={isRunning}
        onToggleTimer={toggleTimer}
        onResetTimer={resetTimer}
        onAddMinutes={addMinutes}
        themeKey={themeKey}
        activeSubject={activeSubject}
        setActiveSubject={setActiveSubject}
        onExitPip={() => handleTogglePip(false)}
        shieldEnabled={shieldEnabled}
        onToggleShield={() => setShieldEnabled(prev => !prev)}
        onIncrementSolved={incrementSolved}
        solvedCount={solvedCount}
      />
    );
  }

  return (
    <div className="relative w-screen h-screen flex flex-col justify-between overflow-hidden">
      {/* 5-Second Cinematic Splash Screen on Launch */}
      {showSplash && (
        <SplashScreen onFinish={() => setShowSplash(false)} />
      )}

      {/* Cinematic Red John Theme Intro Transition */}
      {showRedJohnTransition && (
        <RedJohnTransition onComplete={() => setShowRedJohnTransition(false)} />
      )}

      {/* Cinematic Roblox DOORS Theme Transition */}
      {showDoorsTransition && (
        <DoorsTransition onComplete={() => setShowDoorsTransition(false)} />
      )}

      {/* Cinematic Sonic the Hedgehog Green Hill Zone Transition */}
      {showSonicTransition && (
        <SonicTransition onComplete={() => setShowSonicTransition(false)} />
      )}

      {/* Dynamic Animated Ambient Background Blobs */}
      <BackgroundMesh themeKey={themeKey} />

      {/* 3D Cosmic Starfield Warp Effect (120Hz smooth) */}
      <CosmicStarfield isTimerRunning={isRunning} themeKey={themeKey} />

      {/* Glowing Neon Cursor Stardust Trail (120Hz smooth) */}
      <CursorGlowTrail themeKey={themeKey} />

      {/* Futuristic Sci-Fi Telemetry & Bracket Framing */}
      <FuturisticHudOverlay themeKey={themeKey} isZenMode={isZenMode} isTimerRunning={isRunning} />

      {/* Floating Centered Top Navigation Bar with Big Launch Workspace Button */}
      <TopBar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        themeKey={themeKey}
        isZenMode={isZenMode}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
        isTimerRunning={isRunning}
      />

      {/* Floating Vertical Side Dock for Tools */}
      <SideDock
        themeKey={themeKey}
        onOpenFormulaDrawer={() => setIsFormulaDrawerOpen(true)}
        onOpenBrainDump={() => setIsBrainDumpOpen(true)}
        onOpenDeskLamp={() => setIsDeskLampOpen(true)}
        onOpenShieldModal={() => setIsShieldModalOpen(true)}
        shieldEnabled={shieldEnabled}
        isBlocking={isBlocking}
        deflectedCount={deflectedCount}
        onToggleSpotify={() => setIsSpotifyOpen(prev => !prev)}
        isSpotifyOpen={isSpotifyOpen}
        onOpenSoundModal={() => setIsSoundModalOpen(true)}
        onOpenThemeModal={() => setIsThemeModalOpen(true)}
        onTogglePip={() => handleTogglePip(true)}
        isZenMode={isZenMode}
        setIsZenMode={setIsZenMode}
        isTimerRunning={isRunning}
      />

      {/* Main Center Stage - Responsive & Scroll-safe */}
      <main className="flex-1 flex flex-col items-center justify-start sm:justify-center relative z-10 w-full max-w-3xl mx-auto overflow-y-auto px-2 pt-16 sm:pt-20 pb-6 min-h-0">
        {activeTab === 'timer' && (
          <TimerView
            themeKey={themeKey}
            isZenMode={isZenMode}
            shieldEnabled={shieldEnabled}
            deflectedCount={deflectedCount}
            activeSubject={activeSubject}
            setActiveSubject={setActiveSubject}
            totalSeconds={totalSeconds}
            remainingSeconds={remainingSeconds}
            isRunning={isRunning}
            isFinished={isFinished}
            toggleTimer={toggleTimer}
            resetTimer={resetTimer}
            setPreset={setPreset}
            addMinutes={addMinutes}
            solvedCount={solvedCount}
            setSolvedCount={setSolvedCount}
            incrementSolved={incrementSolved}
          />
        )}
        {activeTab === 'stopwatch' && (
          <StopwatchView themeKey={themeKey} isZenMode={isZenMode} />
        )}
        {activeTab === 'clock' && (
          <ClockView themeKey={themeKey} isZenMode={isZenMode} />
        )}
      </main>

      {/* Minimal Footer with Hotkey Hints (hidden on small windows to preserve vertical space) */}
      <footer className={`hidden md:block w-full py-2 text-center text-[10px] sm:text-[11px] font-mono tracking-wider text-zinc-500 transition-opacity duration-300 shrink-0 ${
        isZenMode || isRunning ? 'opacity-0' : 'opacity-60 hover:opacity-100'
      }`}>
        <span>HOTKEYS: </span>
        <span className="mx-1.5"><kbd className="text-zinc-300">Space</kbd> Start/Pause</span>
        <span className="mx-1.5"><kbd className="text-zinc-300">P</kbd> PiP HUD</span>
        <span className="mx-1.5"><kbd className="text-zinc-300">B</kbd> Brain Dump</span>
        <span className="mx-1.5"><kbd className="text-zinc-300">L</kbd> Desk Lamp</span>
        <span className="mx-1.5"><kbd className="text-zinc-300">M</kbd> Spotify</span>
        <span className="mx-1.5"><kbd className="text-zinc-300">T</kbd> Theme</span>
        <span className="mx-1.5"><kbd className="text-zinc-300">Z</kbd> Zen</span>
      </footer>

      {/* Formula & Reaction Cheat-Sheet Drawer */}
      <FormulaDrawer
        isOpen={isFormulaDrawerOpen}
        onClose={() => setIsFormulaDrawerOpen(false)}
      />

      {/* Brain Dump Scratchpad Modal */}
      <BrainDumpModal
        isOpen={isBrainDumpOpen}
        onClose={() => setIsBrainDumpOpen(false)}
      />

      {/* Desk Lamp Ambient Backlight Mode */}
      <DeskLampMode
        isOpen={isDeskLampOpen}
        onClose={() => setIsDeskLampOpen(false)}
      />

      {/* Study Shield Settings Modal */}
      <ShieldModal
        isOpen={isShieldModalOpen}
        onClose={() => setIsShieldModalOpen(false)}
        themeKey={themeKey}
        shieldEnabled={shieldEnabled}
        setShieldEnabled={setShieldEnabled}
        allowedDomains={allowedDomains}
        setAllowedDomains={setAllowedDomains}
        isBlocking={isBlocking}
      />

      {/* Spotify Music Player Widget */}
      <SpotifyPlayer
        themeKey={themeKey}
        isOpen={isSpotifyOpen}
        onClose={() => setIsSpotifyOpen(false)}
        isZenMode={isZenMode}
      />

      {/* Ambient Audio Modal */}
      <AmbientSoundModal
        themeKey={themeKey}
        isOpen={isSoundModalOpen}
        onClose={() => setIsSoundModalOpen(false)}
      />

      {/* Theme Palette Modal */}
      <ThemeSelectorModal
        currentTheme={themeKey}
        onSelectTheme={handleSelectTheme}
        isOpen={isThemeModalOpen}
        onClose={() => setIsThemeModalOpen(false)}
      />
    </div>
  );
}
