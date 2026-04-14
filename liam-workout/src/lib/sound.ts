// Web Audio API tone generator for rest timer
let audioCtx: AudioContext | null = null;

const getCtx = (): AudioContext | null => {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      audioCtx = new AC();
    } catch {
      return null;
    }
  }
  return audioCtx;
};

const playTone = (freq: number, duration = 0.15, type: OscillatorType = 'sine', volume = 0.25) => {
  const ctx = getCtx();
  if (!ctx) return;
  if (ctx.state === 'suspended') {
    ctx.resume();
  }
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, ctx.currentTime);
  gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + duration);
};

export const playBeep = () => playTone(880, 0.12);
export const playTick = () => playTone(660, 0.08, 'triangle', 0.15);
export const playDone = () => {
  playTone(880, 0.15, 'sine', 0.3);
  setTimeout(() => playTone(1320, 0.25, 'sine', 0.3), 120);
};
export const playCountdown = () => playTone(1200, 0.08, 'triangle', 0.2);

// Call once on first user interaction to unlock audio
export const unlockAudio = () => {
  const ctx = getCtx();
  if (ctx && ctx.state === 'suspended') {
    ctx.resume();
  }
};
