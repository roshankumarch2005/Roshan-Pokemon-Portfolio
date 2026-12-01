// Original Web Audio 8-bit chiptune synth effects (no copyrighted audio assets)

let audioCtx = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      audioCtx = new AudioCtx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, duration, type = 'square', gainLevel = 0.045, delay = 0) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(gainLevel, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playBlip(enabled) {
  if (!enabled) return;
  playTone(680, 0.055, 'square', 0.035);
}

export function playConfirm(enabled) {
  if (!enabled) return;
  playTone(523.25, 0.06, 'square', 0.04, 0);
  playTone(783.99, 0.1, 'square', 0.04, 0.055);
}

export function playEvolve(enabled) {
  if (!enabled) return;
  const notes = [440, 554.37, 659.25, 880];
  notes.forEach((n, idx) => {
    playTone(n, 0.08, 'triangle', 0.05, idx * 0.06);
  });
}

export function playHit(enabled) {
  if (!enabled) return;
  playTone(220, 0.07, 'sawtooth', 0.04, 0);
  playTone(146.83, 0.09, 'square', 0.04, 0.05);
}
