"use client";
import { videos } from "@/components/video/videoManager";

/*
 * Procedural WebAudio ambient pad + YouTube mute coordination.
 * OFF by default. Never starts until the visitor clicks the sound toggle.
 * Two softly detuned sine/triangle oscillators routed through a warm low-pass filter (gain <= 0.05).
 */
class AmbientAudio {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private osc1: OscillatorNode | null = null;
  private osc2: OscillatorNode | null = null;
  private enabled = false;

  isOn() {
    return this.enabled;
  }

  private ensureGraph() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 420;
    filter.Q.value = 0.7;

    const master = ctx.createGain();
    master.gain.value = 0;

    // Gentle tonic + fifth drone in D minor/Dorian mood
    const osc1 = ctx.createOscillator();
    osc1.type = "sine";
    osc1.frequency.value = 146.83; // D3

    const osc2 = ctx.createOscillator();
    osc2.type = "triangle";
    osc2.frequency.value = 220.0; // A3
    osc2.detune.value = 4;

    const g2 = ctx.createGain();
    g2.gain.value = 0.38;

    osc1.connect(filter);
    osc2.connect(g2);
    g2.connect(filter);
    filter.connect(master);
    master.connect(ctx.destination);

    osc1.start();
    osc2.start();

    this.ctx = ctx;
    this.master = master;
    this.osc1 = osc1;
    this.osc2 = osc2;
  }

  toggle(): boolean {
    return this.set(!this.enabled);
  }

  set(on: boolean): boolean {
    this.enabled = on;
    videos.setSound(on);

    if (on) {
      this.ensureGraph();
      if (this.ctx && this.master) {
        if (this.ctx.state === "suspended") void this.ctx.resume();
        const now = this.ctx.currentTime;
        const targetGain = videos.hasActive() ? 0.015 : 0.045;
        this.master.gain.cancelScheduledValues(now);
        this.master.gain.setTargetAtTime(targetGain, now, 0.35);
      }
    } else if (this.ctx && this.master) {
      const now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setTargetAtTime(0, now, 0.2);
    }

    return this.enabled;
  }

  syncVideoState() {
    if (!this.enabled || !this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    const targetGain = videos.hasActive() ? 0.012 : 0.045;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setTargetAtTime(targetGain, now, 0.4);
  }

  destroy() {
    try {
      this.osc1?.stop();
      this.osc2?.stop();
      void this.ctx?.close();
    } catch {
      /* ignore teardown issues */
    }
    this.ctx = null;
    this.master = null;
    this.osc1 = null;
    this.osc2 = null;
  }
}

export const ambient = new AmbientAudio();
