import React from 'react';
import { THEMES } from './BackgroundMesh';
import { Palette, Check, Flame } from 'lucide-react';
import RedJohnSmiley from './RedJohnSmiley';
import SeekEye from './SeekEye';
import SonicRing from './SonicRing';
import { playMentalistIntroTheme, playClickSound, playDoorsThemeSound, playGreenHillZoneMusic } from '../utils/sound';

export default function ThemeSelectorModal({ currentTheme, onSelectTheme, isOpen, onClose }) {
  if (!isOpen) return null;

  const handleSelect = (key) => {
    if (key === 'redjohn' || key === 'doors' || key === 'sonic') {
      onSelectTheme(key);
      onClose();
    } else {
      playClickSound();
      onSelectTheme(key);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-sm max-h-[85vh] flex flex-col bg-zinc-950/90 border border-white/10 rounded-3xl p-6 shadow-2xl backdrop-blur-2xl">
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4 shrink-0">
          <div className="flex items-center gap-2">
            <Palette className="w-5 h-5 text-zinc-400" />
            <h3 className="text-base font-bold text-white tracking-wide">Color Ambience</h3>
          </div>
          <button 
            onClick={onClose}
            className="text-zinc-500 hover:text-white text-xs font-semibold px-2 py-1 rounded-lg hover:bg-white/10"
          >
            Done
          </button>
        </div>

        <div className="space-y-2 overflow-y-auto pr-1">
          {Object.entries(THEMES).map(([key, theme]) => {
            const isSelected = currentTheme === key;
            const isRedJohn = key === 'redjohn';
            const isDoors = key === 'doors';
            const isSonic = key === 'sonic';

            let itemClass = 'border-white/5 bg-white/[0.02] hover:bg-white/[0.05] text-zinc-400 hover:text-white';
            if (isRedJohn) {
              itemClass = isSelected
                ? 'border-red-500/80 bg-red-950/40 shadow-[0_0_25px_rgba(220,38,38,0.35)] scale-[1.02] text-white'
                : 'border-red-500/20 bg-red-950/15 hover:bg-red-950/30 text-red-200/90 hover:border-red-500/40';
            } else if (isDoors) {
              itemClass = isSelected
                ? 'border-amber-500/80 bg-amber-950/40 shadow-[0_0_25px_rgba(217,119,6,0.35)] scale-[1.02] text-white'
                : 'border-amber-500/20 bg-amber-950/15 hover:bg-amber-950/30 text-amber-200/90 hover:border-amber-500/40';
            } else if (isSonic) {
              itemClass = isSelected
                ? 'border-blue-500/80 bg-blue-950/40 shadow-[0_0_25px_rgba(37,99,235,0.4)] scale-[1.02] text-white'
                : 'border-blue-500/20 bg-blue-950/15 hover:bg-blue-950/30 text-blue-200/90 hover:border-blue-500/40';
            } else if (isSelected) {
              itemClass = 'border-white/30 bg-white/[0.08] shadow-lg scale-[1.02] text-white';
            }

            return (
              <button
                key={key}
                onClick={() => handleSelect(key)}
                className={`w-full flex items-center justify-between p-3.5 rounded-2xl border transition-all ${itemClass}`}
              >
                <div className="flex items-center gap-3">
                  {isRedJohn ? (
                    <div className="w-6 h-6 flex items-center justify-center shrink-0">
                      <RedJohnSmiley className="w-5 h-5 text-red-500" color="#ef4444" glowing={true} />
                    </div>
                  ) : isDoors ? (
                    <div className="w-6 h-6 flex items-center justify-center shrink-0">
                      <SeekEye className="w-6 h-6 text-amber-500" color="#f59e0b" glowing={true} />
                    </div>
                  ) : isSonic ? (
                    <div className="w-6 h-6 flex items-center justify-center shrink-0">
                      <SonicRing className="w-6 h-6" glowing={true} />
                    </div>
                  ) : (
                    <div 
                      className="w-5 h-5 rounded-full border border-white/30 shadow-md shrink-0"
                      style={{ backgroundColor: theme.accent }}
                    />
                  )}

                  <div className="flex flex-col text-left">
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-semibold">{theme.name}</span>
                      {(isRedJohn || isDoors || isSonic) && (
                        <span className={`text-[9px] font-mono uppercase px-1.5 py-0.5 rounded-full font-bold ${
                          isRedJohn 
                            ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                            : isDoors
                              ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                              : 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30'
                        }`}>
                          Special
                        </span>
                      )}
                    </div>
                    {isRedJohn && (
                      <span className="text-[10px] text-red-400/70 font-mono tracking-wider">
                        "Tyger, Tyger..."
                      </span>
                    )}
                    {isDoors && (
                      <span className="text-[10px] text-amber-400/80 font-mono tracking-wider">
                        Seek // Reach Door 100
                      </span>
                    )}
                    {isSonic && (
                      <span className="text-[10px] text-yellow-400/90 font-mono tracking-wider">
                        Gotta Go Fast // Green Hill Zone
                      </span>
                    )}
                  </div>
                </div>

                {isSelected && (
                  <Check className={`w-4 h-4 ${isRedJohn ? 'text-red-400' : isDoors ? 'text-amber-400' : isSonic ? 'text-yellow-400' : 'text-white'}`} />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
