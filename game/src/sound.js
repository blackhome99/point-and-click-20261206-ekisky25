// sound.js — tiny synthesized sounds for The Keeper's Lantern. No audio
// files: every sound is an oscillator through WebAudio, made when the player
// acts, so the game ships no media at all.

let audioCtx = null;

function ctx() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audioCtx = new AC();
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

// One soft tone: frequency, seconds, shape, and how loud.
function tone(freq, seconds, type, gainValue, when = 0) {
  const ac = ctx();
  if (!ac) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type || 'sine';
  osc.frequency.value = freq;
  const t = ac.currentTime + when;
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(gainValue || 0.08, t + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + seconds);
  osc.connect(gain);
  gain.connect(ac.destination);
  osc.start(t);
  osc.stop(t + seconds + 0.05);
}

export const sound = {
  click() {
    tone(660, 0.08, 'triangle', 0.05);
  },
  hover() {
    tone(880, 0.05, 'sine', 0.02);
  },
  pickup() {
    tone(520, 0.1, 'triangle', 0.06);
    tone(780, 0.12, 'triangle', 0.05, 0.07);
  },
  unlock() {
    tone(320, 0.1, 'square', 0.04);
    tone(480, 0.14, 'square', 0.04, 0.09);
  },
  light() {
    tone(392, 0.5, 'sine', 0.07);
    tone(523, 0.6, 'sine', 0.06, 0.08);
    tone(659, 0.8, 'sine', 0.05, 0.16);
  },
  radio() {
    tone(220, 0.12, 'sawtooth', 0.02);
    tone(233, 0.12, 'sawtooth', 0.02, 0.1);
  },
  win() {
    const notes = [523, 659, 784, 1047];
    notes.forEach((f, i) => tone(f, 0.5, 'sine', 0.07, i * 0.14));
  },
};
