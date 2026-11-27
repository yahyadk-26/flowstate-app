// Procedural Ambient Audio Engine using Web Audio API

class AmbientAudioEngine {
  constructor() {
    this.ctx = null;
    this.activeSource = null;
    this.gainNode = null;
    this.currentType = null;
    this.isPlaying = false;
    this.volume = 0.4;
  }

  init() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContext();
      this.gainNode = this.ctx.createGain();
      this.gainNode.gain.setValueAtTime(this.volume, this.ctx.currentTime);
      this.gainNode.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.gainNode && this.ctx) {
      this.gainNode.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
  }

  stop() {
    if (this.activeSource) {
      try {
        if (Array.isArray(this.activeSource)) {
          this.activeSource.forEach(s => s.stop());
        } else {
          this.activeSource.stop();
        }
      } catch (e) {}
      this.activeSource = null;
    }
    this.isPlaying = false;
    this.currentType = null;
  }

  play(type) {
    this.init();
    this.stop();

    if (!type || type === 'none') {
      return;
    }

    this.currentType = type;
    this.isPlaying = true;

    if (type === 'brown') {
      this.playBrownNoise();
    } else if (type === 'pink') {
      this.playPinkNoise();
    } else if (type === 'rain') {
      this.playRainNoise();
    } else if (type === 'binaural') {
      this.playBinauralBeat(216, 256); // 40Hz gamma focus difference
    }
  }

  playBrownNoise() {
    const bufferSize = 2 * this.ctx.sampleRate;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let lastOut = 0.0;
    
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + (0.02 * white)) / 1.02;
      lastOut = output[i];
      output[i] *= 3.5; // Gain compensation
    }

    const whiteNoise = this.ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    // Filter to give that warm, deep rumble
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(450, this.ctx.currentTime);

    whiteNoise.connect(filter);
    filter.connect(this.gainNode);
    whiteNoise.start();

    this.activeSource = whiteNoise;
  }

  playPinkNoise() {
    const bufferSize = 2 * this.ctx.sampleRate;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
      b6 = white * 0.115926;
    }

    const source = this.ctx.createBufferSource();
    source.buffer = noiseBuffer;
    source.loop = true;

    source.connect(this.gainNode);
    source.start();

    this.activeSource = source;
  }

  playRainNoise() {
    const bufferSize = 2 * this.ctx.sampleRate;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let lastOut = 0.0;

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + (0.02 * white)) / 1.02;
      lastOut = output[i];
      output[i] *= 2.8;
    }

    const source = this.ctx.createBufferSource();
    source.buffer = noiseBuffer;
    source.loop = true;

    // Bandpass + high-shelf for raindrops sizzle
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, this.ctx.currentTime);

    source.connect(filter);
    filter.connect(this.gainNode);
    source.start();

    this.activeSource = source;
  }

  playBinauralBeat(carrier = 200, beatFreq = 40) {
    const merger = this.ctx.createChannelMerger(2);

    const oscLeft = this.ctx.createOscillator();
    oscLeft.type = 'sine';
    oscLeft.frequency.setValueAtTime(carrier, this.ctx.currentTime);

    const oscRight = this.ctx.createOscillator();
    oscRight.type = 'sine';
    oscRight.frequency.setValueAtTime(carrier + beatFreq, this.ctx.currentTime);

    oscLeft.connect(merger, 0, 0); // left ear
    oscRight.connect(merger, 0, 1); // right ear

    merger.connect(this.gainNode);

    oscLeft.start();
    oscRight.start();

    this.activeSource = [oscLeft, oscRight];
  }
}

export const ambientAudio = new AmbientAudioEngine();
