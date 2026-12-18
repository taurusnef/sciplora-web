class SciPloraAudio {
  private ctx: AudioContext | null = null;
  public muted = false;

  private ensureCtx(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtor) return null;
      this.ctx = new AudioCtor();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playTone(freq: number, endFreq: number, duration: number, type: OscillatorType, gainVal: number) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  playJump() {
    const jitter = 0.94 + Math.random() * 0.12;
    this.playTone(320 * jitter, 580 * jitter, 0.12, 'sine', 0.08);
  }

  playCollect() {
    const jitter = 0.95 + Math.random() * 0.1;
    this.playTone(587 * jitter, 880 * jitter, 0.14, 'triangle', 0.09);
  }

  playShield() {
    this.playTone(440, 660, 0.16, 'sine', 0.09);
    setTimeout(() => this.playTone(660, 990, 0.18, 'sine', 0.07), 70);
  }

  playHurt() {
    this.playTone(220, 95, 0.2, 'sawtooth', 0.08);
  }

  playVictory() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      setTimeout(() => this.playTone(n, n * 1.02, 0.18, 'triangle', 0.09), idx * 90);
    });
  }
}

export const gameAudio = new SciPloraAudio();
