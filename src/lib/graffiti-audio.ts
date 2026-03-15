/**
 * GraffitiAudio — procedural spray-can sound via Web Audio API.
 *
 * White noise → BiquadFilter (highpass) → GainNode
 * Distance closer = higher cutoff + more gain = sharper, louder hiss.
 */

export class GraffitiAudio {
  private ctx: AudioContext | null = null;
  private noiseSource: AudioBufferSourceNode | null = null;
  private gainNode: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private muted = false;

  // ── Lazy AudioContext (browsers require user gesture first) ──
  private getCtx(): AudioContext {
    if (!this.ctx) {
      this.ctx = new AudioContext();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  // ── Generate a short white-noise AudioBuffer ──
  private createNoiseBuffer(ctx: AudioContext, durationSec = 2): AudioBuffer {
    const rate = ctx.sampleRate;
    const frames = Math.ceil(rate * durationSec);
    const buffer = ctx.createBuffer(1, frames, rate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < frames; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  /**
   * Start spray hiss.
   * @param distance — simulated can distance (5–30). Closer = sharper sound.
   */
  startSpray(distance: number): void {
    if (this.muted) return;
    this.stopSpray();

    const ctx = this.getCtx();

    // Noise source (looping)
    const src = ctx.createBufferSource();
    src.buffer = this.createNoiseBuffer(ctx);
    src.loop = true;

    // High-pass filter: closer distance → higher cutoff (harsher hiss)
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = this.distanceToCutoff(distance);
    filter.Q.value = 0.8;

    // Gain envelope
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(
      this.distanceToGain(distance),
      ctx.currentTime + 0.04
    );

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start();

    this.noiseSource = src;
    this.gainNode = gain;
    this.filter = filter;
  }

  /** Fade out and disconnect. */
  stopSpray(): void {
    const ctx = this.ctx;
    if (!ctx || !this.gainNode || !this.noiseSource) return;

    const gain = this.gainNode;
    const src = this.noiseSource;

    gain.gain.cancelScheduledValues(ctx.currentTime);
    gain.gain.setValueAtTime(gain.gain.value, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.08);

    setTimeout(() => {
      try {
        src.stop();
        src.disconnect();
        gain.disconnect();
        this.filter?.disconnect();
      } catch {
        // already disconnected
      }
    }, 100);

    this.noiseSource = null;
    this.gainNode = null;
    this.filter = null;
  }

  /** Update filter/gain while spray is active (e.g. distance changes). */
  setDistance(distance: number): void {
    if (!this.filter || !this.gainNode || !this.ctx) return;
    const t = this.ctx.currentTime;
    this.filter.frequency.linearRampToValueAtTime(this.distanceToCutoff(distance), t + 0.05);
    this.gainNode.gain.linearRampToValueAtTime(this.distanceToGain(distance), t + 0.05);
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
    if (muted) {
      this.gainNode?.gain.setValueAtTime(0, this.ctx?.currentTime ?? 0);
    } else if (this.gainNode && this.ctx) {
      // Resume at current distance gain if spray is ongoing
      this.gainNode.gain.setValueAtTime(0.15, this.ctx.currentTime);
    }
  }

  /** Short rattle burst — for can-shake animation. */
  playShake(): void {
    if (this.muted) return;
    const ctx = this.getCtx();
    const src = ctx.createBufferSource();
    src.buffer = this.createNoiseBuffer(ctx, 0.15);

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 3000;
    filter.Q.value = 2;

    const gain = ctx.createGain();
    const t = ctx.currentTime;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.25, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.14);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start();
    src.stop(t + 0.15);
  }

  // ── Private helpers ──

  /** Map distance (5–30) to highpass cutoff (4000–1500 Hz). Closer = higher. */
  private distanceToCutoff(d: number): number {
    const t = (d - 5) / 25; // 0 at 5cm, 1 at 30cm
    return 4000 - t * 2500;  // 4000Hz → 1500Hz
  }

  /** Map distance to gain (closer = louder). */
  private distanceToGain(d: number): number {
    const t = (d - 5) / 25;
    return 0.22 - t * 0.10; // 0.22 at 5cm, 0.12 at 30cm
  }
}
