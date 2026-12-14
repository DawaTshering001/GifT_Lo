/**
 * Gentle Web Audio API romantic music-box & warm pad synthesizer.
 * Used as a soothing built-in melody when no custom MP3/audioUrl is provided.
 * Strictly triggered only by explicit user interaction.
 */

const MELODY_NOTES = [
  // Gentle waltz-like arpeggio in F major / D minor (warm & dreamy)
  { freq: 349.23, dur: 0.9 }, // F4
  { freq: 440.0, dur: 0.9 },  // A4
  { freq: 523.25, dur: 1.2 }, // C5
  { freq: 659.25, dur: 1.5 }, // E5
  { freq: 587.33, dur: 0.9 }, // D5
  { freq: 523.25, dur: 1.2 }, // C5
  { freq: 440.0, dur: 1.5 },  // A4
  { freq: 392.0, dur: 0.9 },  // G4
  { freq: 440.0, dur: 0.9 },  // A4
  { freq: 523.25, dur: 1.2 }, // C5
  { freq: 587.33, dur: 1.5 }, // D5
  { freq: 523.25, dur: 0.9 }, // C5
  { freq: 440.0, dur: 1.2 },  // A4
  { freq: 349.23, dur: 1.8 }, // F4
];

export class RomanticMelodySynth {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.timerId = null;
    this.noteIndex = 0;
  }

  initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : 0.14;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return true;
  }

  playNote(freq, duration) {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    const harmonicGain = this.ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.12, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(0.35, now + 0.06);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 1.15);

    osc.connect(noteGain);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + duration * 1.2);
    harmonic.stop(now + duration * 1.2);
  }

  scheduleNext = () => {
    if (!this.isPlaying) return;
    const note = MELODY_NOTES[this.noteIndex % MELODY_NOTES.length];
    this.playNote(note.freq, note.dur);
    this.noteIndex += 1;
    this.timerId = window.setTimeout(this.scheduleNext, note.dur * 680);
  };

  start() {
    if (!this.initContext()) return false;
    if (this.isPlaying) return true;
    this.isPlaying = true;
    this.scheduleNext();
    return true;
  }

  pause() {
    this.isPlaying = false;
    if (this.timerId) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  setMuted(muted) {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        muted ? 0 : 0.14,
        this.ctx.currentTime,
        0.08
      );
    }
  }

  destroy() {
    this.pause();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}
