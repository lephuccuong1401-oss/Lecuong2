class SoundEngine {
  private ctx: AudioContext | null = null;
  public enabled = true;

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    gainValue = 0.08,
    delay = 0
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainValue, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playCorrect(streak: number) {
    const base = streak >= 3 ? 587.33 : 523.25; // D5 or C5
    this.playTone(base, 0.14, 'triangle', 0.09, 0);
    this.playTone(base * 1.25, 0.18, 'triangle', 0.09, 0.07);
    if (streak >= 3) {
      this.playTone(base * 1.5, 0.22, 'sine', 0.08, 0.14);
    }
  }

  playWrong() {
    this.playTone(196, 0.16, 'sawtooth', 0.06, 0);
    this.playTone(146.83, 0.24, 'sawtooth', 0.05, 0.09);
  }

  playVictory() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.24, 'triangle', 0.08, idx * 0.09);
    });
  }

  playDefeat() {
    const notes = [329.63, 293.66, 246.94, 196.0];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.26, 'sine', 0.07, idx * 0.11);
    });
  }
}

export const soundEngine = new SoundEngine();
