import { RadioTrack } from '../data/otakuData';

class RetroMidiSynth {
  private ctx: AudioContext | null = null;
  private timer: number | null = null;
  private isPlaying = false;
  private noteIndex = 0;
  private volume = 0.14;
  private currentTrack: RadioTrack | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public setVolume(val: number): void {
    this.volume = Math.max(0, Math.min(0.4, val));
  }

  public play(track: RadioTrack): void {
    this.stop();
    this.currentTrack = track;
    this.isPlaying = true;
    this.noteIndex = 0;
    this.scheduleNext();
  }

  private scheduleNext(): void {
    if (!this.isPlaying || !this.currentTrack) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const note = this.currentTrack.notes[this.noteIndex % this.currentTrack.notes.length];
    this.noteIndex = (this.noteIndex + 1) % this.currentTrack.notes.length;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = this.currentTrack.waveform;
    osc.frequency.setValueAtTime(note.freq, now);

    // Classic MIDI/chiptune envelope
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.01, this.volume), now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + note.dur * 0.9);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + note.dur * 0.95);

    this.timer = window.setTimeout(() => {
      this.scheduleNext();
    }, note.dur * 1000);
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.timer !== null) {
      window.clearTimeout(this.timer);
      this.timer = null;
    }
  }
}

export const midiSynth = new RetroMidiSynth();
