// Elegant Ambient Startup Audio Synthesizer (Web Audio API)
// Warm, crystalline chord bloom designed to signal entering a deep focus state.

export function playStartupChime() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    if (ctx.state === 'suspended') ctx.resume();

    const now = ctx.currentTime;

    // 1. Warm Gentle Sub Bass Pad (Atmospheric ground)
    const subOsc = ctx.createOscillator();
    const subGain = ctx.createGain();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(55, now);
    subOsc.frequency.exponentialRampToValueAtTime(73.42, now + 1.2); // A1 -> D2
    subOsc.frequency.exponentialRampToValueAtTime(55, now + 2.6);

    subGain.gain.setValueAtTime(0.0001, now);
    subGain.gain.linearRampToValueAtTime(0.18, now + 0.8);
    subGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);

    subOsc.connect(subGain);
    subGain.connect(ctx.destination);
    subOsc.start(now);
    subOsc.stop(now + 2.9);

    // 2. Crystalline Ambient Chords (Fmaj9 / Am harmonic beauty)
    const notes = [
      { freq: 261.63, delay: 0.1 },  // C4
      { freq: 329.63, delay: 0.25 }, // E4
      { freq: 392.00, delay: 0.4 },  // G4
      { freq: 523.25, delay: 0.55 }, // C5
      { freq: 659.25, delay: 0.7 },  // E5
      { freq: 783.99, delay: 0.9 },  // G5
    ];

    notes.forEach(({ freq, delay }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const startTime = now + delay;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(0.045, startTime + 0.3);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 2.2);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + 2.3);
    });

    // 3. Shimmering Soft Harmonic Swell
    const shimmerOsc = ctx.createOscillator();
    const shimmerGain = ctx.createGain();
    shimmerOsc.type = 'triangle';
    shimmerOsc.frequency.setValueAtTime(1046.50, now + 0.8); // C6

    shimmerGain.gain.setValueAtTime(0.0001, now + 0.8);
    shimmerGain.gain.linearRampToValueAtTime(0.02, now + 1.2);
    shimmerGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.6);

    shimmerOsc.connect(shimmerGain);
    shimmerGain.connect(ctx.destination);

    shimmerOsc.start(now + 0.8);
    shimmerOsc.stop(now + 2.7);

  } catch (err) {
    console.warn('Startup chime error:', err);
  }
}
