import introAudioUrl from '../assets/mentalist-intro.m4a';
import sonicThemeUrl from '../assets/sonic-theme.mp3';
import sonicQuestionDoneUrl from '../assets/sonic-question-done.mp3';
import sonicActClearUrl from '../assets/sonic-act-clear.mp3';

// Web Audio API Synthesizer - Self-contained, zero external files required

let audioCtx = null;
let currentMentalistAudio = null;
let currentDoorsAudio = null;
let currentSonicAudio = null;

function getAudioContext() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) {
      audioCtx = new AudioContext();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Plays the iconic intro of The Mentalist from 0:04 to the end
 */
export function playMentalistIntroTheme() {
  try {
    if (!currentMentalistAudio) {
      currentMentalistAudio = new Audio(introAudioUrl);
      currentMentalistAudio.preload = 'auto';
    }

    currentMentalistAudio.pause();
    currentMentalistAudio.volume = 0.85;

    const startAtFour = () => {
      try {
        currentMentalistAudio.currentTime = 4.0;
        currentMentalistAudio.play().catch(() => {
          playRedJohnChime();
        });
      } catch (e) {
        playRedJohnChime();
      }
    };

    if (currentMentalistAudio.readyState >= 1) {
      startAtFour();
    } else {
      currentMentalistAudio.addEventListener('loadedmetadata', startAtFour, { once: true });
      currentMentalistAudio.load();
    }
  } catch (err) {
    console.warn('Mentalist intro audio error:', err);
    playRedJohnChime();
  }
}

/**
 * Plays a resonant, calming meditation chime / bowl sound
 */
export function playZenChime() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    
    // Fundamental frequencies for a soothing harmonic chord
    const freqs = [528, 792, 1056]; // 528Hz "Miracle/Transformation" tone + harmonics
    
    freqs.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = index === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      
      // Smooth bell envelope
      const volume = 0.25 / (index + 1);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.5);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(now);
      osc.stop(now + 3.6);
    });
  } catch (err) {
    console.warn('Audio playback error:', err);
  }
}

/**
 * Plays a subtle modern tactile click
 */
export function playClickSound() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, now);
    osc.frequency.exponentialRampToValueAtTime(200, now + 0.04);
    
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.05);
  } catch (err) {
    // Ignore audio autoplay restrictions
  }
}

/**
 * Special Red John eerie cello / minor suspense chord
 * Triggers when activating the Red John theme or finishing a session
 */
export function playRedJohnChime() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    // D Minor triad in low-mid octave (D3, F3, A3, D4)
    const freqs = [146.83, 174.61, 220.00, 293.66];

    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = idx === 0 ? 'sawtooth' : 'sine';
      osc.frequency.setValueAtTime(freq, now);
      // Subtle pitch bend downward for ominous eerie signature
      osc.frequency.exponentialRampToValueAtTime(freq * 0.985, now + 2.5);

      const vol = idx === 0 ? 0.07 : 0.12;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(vol, now + 0.4);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 3.3);
    });
  } catch (err) {
    console.warn('Red John audio error:', err);
  }
}

/**
 * Roblox Doors - Eerie Hotel Elevator Bell Chime & Seek Sub-bass
 */
export function playDoorsThemeSound() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // 1. Hotel Elevator Bell / Guiding Light Harmonic Arpeggio (D5, F#5, A5, D6)
    const elevatorBellNotes = [587.33, 739.99, 880.00, 1174.66];
    elevatorBellNotes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.12);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.12);
      gain.gain.linearRampToValueAtTime(0.12, now + idx * 0.12 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.12 + 2.0);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + idx * 0.12);
      osc.stop(now + idx * 0.12 + 2.1);
    });

    // 2. Low Ominous Seek Heartbeat / Rumble
    const subOsc = ctx.createOscillator();
    const subGain = ctx.createGain();
    subOsc.type = 'sawtooth';
    subOsc.frequency.setValueAtTime(55, now);
    subOsc.frequency.exponentialRampToValueAtTime(40, now + 2.2);

    subGain.gain.setValueAtTime(0.001, now);
    subGain.gain.linearRampToValueAtTime(0.15, now + 0.35);
    subGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);

    subOsc.connect(subGain);
    subGain.connect(ctx.destination);
    subOsc.start(now);
    subOsc.stop(now + 2.5);
  } catch (err) {
    console.warn('Doors sound error:', err);
  }
}

/**
 * Plays the iconic Roblox Doors "Elevator Jam" ending music sequence
 */
export function playDoorsElevatorMusic() {
  try {
    if (!currentDoorsAudio) {
      currentDoorsAudio = new Audio('/doors-elevator.mp3');
      currentDoorsAudio.preload = 'auto';
    }
    currentDoorsAudio.volume = 0.85;
    currentDoorsAudio.play().catch(() => {
      playSynthesizedDoorsElevatorJam();
    });
  } catch (e) {
    playSynthesizedDoorsElevatorJam();
  }
}

export function stopDoorsElevatorMusic() {
  if (currentDoorsAudio) {
    try {
      currentDoorsAudio.pause();
      currentDoorsAudio.currentTime = 0;
    } catch (e) {}
  }
}

/**
 * Pure Web Audio API Synthesizer:
 * Recreates the mellow Rhodes jazz bossa-nova chords & ending resolve of "Elevator Jam"
 */
function playSynthesizedDoorsElevatorJam() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Helper: Play a warm mellow Rhodes electric piano note
    const playRhodesNote = (freq, startTime, duration = 0.8, volume = 0.08) => {
      const osc = ctx.createOscillator();
      const oscHarmonic = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);

      oscHarmonic.type = 'triangle';
      oscHarmonic.frequency.setValueAtTime(freq * 2, startTime);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(volume, startTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(gain);
      oscHarmonic.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startTime);
      oscHarmonic.start(startTime);
      osc.stop(startTime + duration + 0.05);
      oscHarmonic.stop(startTime + duration + 0.05);
    };

    // 1. Mellow Jazz Rhodes Chord Sequence
    const chords = [
      { time: 0.00, notes: [220.00, 261.63, 329.63, 392.00], dur: 0.85 }, // Am7
      { time: 0.80, notes: [146.83, 220.00, 277.18, 329.63], dur: 0.85 }, // D9
      { time: 1.60, notes: [196.00, 246.94, 293.66, 369.99], dur: 0.85 }, // Gmaj7
      { time: 2.40, notes: [130.81, 196.00, 246.94, 329.63], dur: 0.85 }, // Cmaj7
      { time: 3.20, notes: [185.00, 220.00, 261.63, 329.63], dur: 0.75 }, // F#m7b5
      { time: 3.90, notes: [246.94, 311.13, 369.99, 440.00], dur: 0.85 }, // B7b9
      { time: 4.60, notes: [164.81, 196.00, 246.94, 293.66, 369.99], dur: 2.50 }, // Em9 Final Resolve
    ];

    chords.forEach(({ time, notes, dur }) => {
      notes.forEach((freq) => {
        playRhodesNote(freq, now + time, dur, 0.045);
      });
    });

    // 2. Iconic Doors Elevator Melody Lead (Mellow Vibraphone/Rhodes)
    const melody = [
      { t: 0.10, f: 659.25, d: 0.35, v: 0.09 }, // E5
      { t: 0.45, f: 587.33, d: 0.35, v: 0.09 }, // D5
      { t: 0.80, f: 493.88, d: 0.35, v: 0.08 }, // B4
      { t: 1.15, f: 392.00, d: 0.40, v: 0.08 }, // G4
      { t: 1.60, f: 440.00, d: 0.35, v: 0.09 }, // A4
      { t: 1.95, f: 493.88, d: 0.35, v: 0.09 }, // B4
      { t: 2.40, f: 587.33, d: 0.45, v: 0.09 }, // D5
      { t: 3.20, f: 659.25, d: 0.40, v: 0.09 }, // E5
      { t: 3.90, f: 739.99, d: 0.45, v: 0.10 }, // F#5
      { t: 4.60, f: 659.25, d: 2.40, v: 0.11 }, // E5 (Long Sustained Ending Note)
    ];

    melody.forEach(({ t, f, d, v }) => {
      playRhodesNote(f, now + t, d, v);
    });

    // 3. Iconic Elevator Arrival "Ding" Bell on the ending chord (at 4.7s)
    const bellOsc = ctx.createOscillator();
    const bellGain = ctx.createGain();
    bellOsc.type = 'sine';
    bellOsc.frequency.setValueAtTime(1174.66, now + 4.7); // D6
    bellGain.gain.setValueAtTime(0.0001, now + 4.7);
    bellGain.gain.linearRampToValueAtTime(0.14, now + 4.72);
    bellGain.gain.exponentialRampToValueAtTime(0.0001, now + 6.8);

    bellOsc.connect(bellGain);
    bellGain.connect(ctx.destination);
    bellOsc.start(now + 4.7);
    bellOsc.stop(now + 6.9);

  } catch (err) {
    console.warn('Doors elevator jam error:', err);
  }
}

/**
 * Sonic the Hedgehog - Iconic Gold Ring Pickup Chime
 */
export function playSonicRingSound() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const ringFreqs = [2093.00, 2637.02]; // C7 and E7 rapid arpeggio
    ringFreqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.05);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.05);
      gain.gain.linearRampToValueAtTime(0.12, now + idx * 0.05 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.05 + 0.5);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + idx * 0.05);
      osc.stop(now + idx * 0.05 + 0.55);
    });
  } catch (e) {
    console.warn('Ring chime error:', e);
  }
}

let currentSonicQuestionAudio = null;
let currentSonicActClearAudio = null;

/**
 * Sonic the Hedgehog - Theme Song ("Endless Possibilities")
 * Plays from 0:55 (55s) to 1:14 (74s).
 * If loading screen finishes, volume is reduced to 0.35 and allowed to finish.
 */
export function playSonicThemeSong() {
  try {
    if (!currentSonicAudio) {
      currentSonicAudio = new Audio(sonicThemeUrl);
      currentSonicAudio.preload = 'auto';
    }

    currentSonicAudio.pause();
    currentSonicAudio.volume = 0.85;

    const startAtFiftyFive = () => {
      try {
        currentSonicAudio.currentTime = 55.0; // 0:55
      } catch (e) {}
      currentSonicAudio.play().catch((err) => {
        console.warn('Sonic theme play err:', err);
      });
    };

    // Auto-stop at 1:14 (74.0s)
    currentSonicAudio.ontimeupdate = () => {
      if (currentSonicAudio && currentSonicAudio.currentTime >= 74.0) {
        currentSonicAudio.pause();
        currentSonicAudio.ontimeupdate = null;
      }
    };

    if (currentSonicAudio.readyState >= 1) {
      startAtFiftyFive();
    } else {
      currentSonicAudio.addEventListener('loadedmetadata', startAtFiftyFive, { once: true });
      currentSonicAudio.addEventListener('canplay', startAtFiftyFive, { once: true });
      currentSonicAudio.load();
    }
  } catch (err) {
    console.warn('Sonic theme audio error:', err);
  }
}

/**
 * When the loading screen finishes loading, reduce the volume a bit and let it finish playing
 */
export function reduceSonicThemeVolume() {
  if (currentSonicAudio && !currentSonicAudio.paused) {
    currentSonicAudio.volume = 0.35; // reduced volume
  }
}

export function stopSonicThemeSong() {
  if (currentSonicAudio) {
    try {
      currentSonicAudio.pause();
      currentSonicAudio.currentTime = 55.0;
      currentSonicAudio.ontimeupdate = null;
    } catch (e) {}
  }
}

/**
 * Plays the 1-second sound effect upon clicking the question's done button
 */
export function playSonicQuestionDone() {
  try {
    if (!currentSonicQuestionAudio) {
      currentSonicQuestionAudio = new Audio(sonicQuestionDoneUrl);
      currentSonicQuestionAudio.preload = 'auto';
    }
    currentSonicQuestionAudio.currentTime = 0;
    currentSonicQuestionAudio.volume = 0.9;
    currentSonicQuestionAudio.play().catch((e) => {});
  } catch (e) {
    console.warn('Question done sound error:', e);
  }
}

/**
 * Plays the level act finishing music (~7 seconds) upon the timer finishing
 */
export function playSonicActClear() {
  try {
    if (!currentSonicActClearAudio) {
      currentSonicActClearAudio = new Audio(sonicActClearUrl);
      currentSonicActClearAudio.preload = 'auto';
    }
    currentSonicActClearAudio.currentTime = 0;
    currentSonicActClearAudio.volume = 0.9;
    currentSonicActClearAudio.play().catch((e) => {});
  } catch (e) {
    console.warn('Act clear sound error:', e);
  }
}

/**
 * Legacy aliases for backwards compatibility
 */
export const playGreenHillZoneMusic = playSonicThemeSong;
export const stopGreenHillZoneMusic = stopSonicThemeSong;

/**
 * Pure Web Audio API Synthesizer:
 * Recreates the cheerful, iconic 16-bit Sega Genesis Green Hill Zone opening theme!
 */
function playSynthesizedGreenHillZone() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Helper for 16-bit Genesis FM style square/pulse lead
    const playGenesisLead = (freq, startTime, duration = 0.2, volume = 0.08) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'square';
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(volume, startTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + duration + 0.02);
    };

    // Helper for bouncy 16-bit slap bass
    const playBassNote = (freq, startTime, duration = 0.22, volume = 0.12) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(volume, startTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + duration + 0.03);
    };

    // 1. Initial 16-bit Gold Ring Sparkle Chime
    playSonicRingSound();

    // 2. Green Hill Zone Iconic Opening Melody (~138 BPM, eighth note = ~0.22s)
    const melody = [
      // Measure 1
      { t: 0.25, f: 523.25, d: 0.20 }, // C5
      { t: 0.47, f: 659.25, d: 0.20 }, // E5
      { t: 0.69, f: 783.99, d: 0.20 }, // G5
      { t: 0.91, f: 659.25, d: 0.20 }, // E5
      { t: 1.13, f: 523.25, d: 0.20 }, // C5
      { t: 1.35, f: 587.33, d: 0.20 }, // D5
      { t: 1.57, f: 659.25, d: 0.20 }, // E5
      { t: 1.79, f: 587.33, d: 0.35 }, // D5

      // Measure 2
      { t: 2.20, f: 523.25, d: 0.20 }, // C5
      { t: 2.42, f: 440.00, d: 0.20 }, // A4
      { t: 2.64, f: 349.23, d: 0.20 }, // F4
      { t: 2.86, f: 440.00, d: 0.20 }, // A4
      { t: 3.08, f: 523.25, d: 0.20 }, // C5
      { t: 3.30, f: 493.88, d: 0.20 }, // B4
      { t: 3.52, f: 440.00, d: 0.20 }, // A4
      { t: 3.74, f: 493.88, d: 0.35 }, // B4

      // Measure 3
      { t: 4.15, f: 392.00, d: 0.20 }, // G4
      { t: 4.37, f: 493.88, d: 0.20 }, // B4
      { t: 4.59, f: 587.33, d: 0.20 }, // D5
      { t: 4.81, f: 698.46, d: 0.20 }, // F5
      { t: 5.03, f: 659.25, d: 0.20 }, // E5
      { t: 5.25, f: 587.33, d: 0.20 }, // D5
      { t: 5.47, f: 523.25, d: 0.80 }, // C5 (holding triumphant!)
    ];

    melody.forEach(({ t, f, d }) => {
      playGenesisLead(f, now + t, d, 0.075);
    });

    // 3. Cheerful Bouncy Bassline
    const bass = [
      { t: 0.25, f: 130.81 }, // C3
      { t: 0.69, f: 196.00 }, // G3
      { t: 1.13, f: 130.81 }, // C3
      { t: 1.57, f: 146.83 }, // D3
      { t: 2.20, f: 174.61 }, // F3
      { t: 2.64, f: 220.00 }, // A3
      { t: 3.08, f: 174.61 }, // F3
      { t: 3.52, f: 196.00 }, // G3
      { t: 4.15, f: 196.00 }, // G3
      { t: 4.59, f: 246.94 }, // B3
      { t: 5.03, f: 196.00 }, // G3
      { t: 5.47, f: 130.81 }, // C3
    ];

    bass.forEach(({ t, f }) => {
      playBassNote(f, now + t, 0.28, 0.09);
    });

  } catch (err) {
    console.warn('Green Hill Zone music error:', err);
  }
}
