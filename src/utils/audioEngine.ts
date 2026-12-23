/**
 * Lightweight Web Audio preview synthesizer so audio deck buttons
 * produce a subtle, pleasant studio tone without external audio dependencies.
 */
class StudioAudioEngine {
  private ctx: AudioContext | null = null;
  private timer: number | null = null;
  private gainNode: GainNode | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public start(mode: 'narration' | 'song' | 'jingle'): void {
    this.stop();
    const ctx = this.ensureContext();
    if (!ctx) return;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.06, ctx.currentTime);
    master.connect(ctx.destination);
    this.gainNode = master;

    const patterns: Record<typeof mode, number[]> = {
      narration: [196, 220, 246.94, 220],
      song: [261.63, 329.63, 392.0, 493.88, 392.0, 329.63],
      jingle: [349.23, 440.0, 523.25, 659.25],
    };

    const notes = patterns[mode];
    const tempoMs = mode === 'narration' ? 750 : mode === 'song' ? 420 : 340;
    let step = 0;

    const playNote = () => {
      if (!this.ctx || !this.gainNode) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = mode === 'song' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(notes[step % notes.length], now);

      env.gain.setValueAtTime(0.001, now);
      env.gain.exponentialRampToValueAtTime(mode === 'narration' ? 0.35 : 0.65, now + 0.04);
      env.gain.exponentialRampToValueAtTime(0.001, now + tempoMs / 1000);

      osc.connect(env);
      env.connect(this.gainNode);
      osc.start(now);
      osc.stop(now + tempoMs / 1000 + 0.05);
      step += 1;
    };

    playNote();
    this.timer = window.setInterval(playNote, tempoMs);
  }

  public stop(): void {
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
    if (this.gainNode && this.ctx) {
      try {
        this.gainNode.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.04);
      } catch {
        // ignore closed context
      }
      this.gainNode = null;
    }
  }
}

export const audioEngine = new StudioAudioEngine();
