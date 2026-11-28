import { SOUNDS } from "./gameData.js";

/**
 * Quản lý âm thanh giao diện (pop.wav gốc + hiệu ứng Web Audio API nhẹ).
 * Độc lập hoàn toàn với logic trò chơi; không bao giờ chặn hoặc làm lỗi luồng game.
 */
export class SoundManager {
  constructor() {
    this.muted = false;
    this.ctx = null;
    this.popAudio = null;
  }

  unlock() {
    try {
      if (!this.ctx && typeof window !== "undefined") {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      if (!this.popAudio && typeof Audio !== "undefined") {
        this.popAudio = new Audio(SOUNDS.pop);
        this.popAudio.preload = "auto";
      }
    } catch {
      // Bỏ qua lỗi trình duyệt chặn âm thanh
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  playPop() {
    if (this.muted) return;
    try {
      if (this.popAudio) {
        this.popAudio.currentTime = 0;
        this.popAudio.play().catch(() => {});
        return;
      }
      this.playTone(520, 0.06, "sine", 0.08);
    } catch {
      // Ignore
    }
  }

  playTap() {
    if (this.muted) return;
    this.playTone(440, 0.05, "triangle", 0.06);
  }

  playCorrect() {
    if (this.muted) return;
    this.playTone(523.25, 0.1, "sine", 0.09, 0);
    this.playTone(659.25, 0.12, "sine", 0.09, 0.08);
    this.playTone(783.99, 0.18, "sine", 0.1, 0.16);
  }

  playHint() {
    if (this.muted) return;
    this.playTone(392, 0.12, "sine", 0.06, 0);
    this.playTone(349.23, 0.16, "sine", 0.05, 0.1);
  }

  playReward() {
    if (this.muted) return;
    this.playTone(587.33, 0.1, "triangle", 0.08, 0);
    this.playTone(783.99, 0.12, "triangle", 0.09, 0.09);
    this.playTone(1046.5, 0.22, "triangle", 0.1, 0.18);
  }

  playVictory() {
    if (this.muted) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      this.playTone(freq, 0.22, "triangle", 0.1, idx * 0.11);
    });
  }

  playTone(freq, durationSec, type = "sine", volume = 0.08, delaySec = 0) {
    if (this.muted || !this.ctx) return;
    try {
      const now = this.ctx.currentTime + delaySec;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + durationSec + 0.02);
    } catch {
      // Ignore audio scheduling errors
    }
  }
}
