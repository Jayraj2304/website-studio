import type Lenis from 'lenis';

type Glide = { value: number; to: number; isRunning: boolean; stop: () => void; onUpdate?: (value: number, done: boolean) => void; advance: (dt: number) => void };

/**
 * Lenis starts a new glide at every wheel click, so the page changes speed with a jolt. This spring keeps the speed it
 * already has and only bends it. Use: const lenis = new Lenis(); spring(lenis);
 * shortcut: replaces a private part of Lenis 1.3.11, pin that version and check this when upgrading.
 */
export function spring(lenis: Lenis) {
  const glide = (lenis as unknown as { animate: Glide }).animate;
  const w = 12; // higher follows the wheel more tightly
  let v = 0;
  glide.advance = function (dt) {
    if (!this.isRunning) { v = 0; return; }
    const x = this.value - this.to, k = v + w * x, e = Math.exp(-w * dt);
    const next = (x + k * dt) * e;
    v = (v - w * k * dt) * e;
    const done = Math.abs(next) < 0.5 && Math.abs(v) < 30;
    this.value = done ? this.to : this.to + next;
    if (done) this.stop();
    this.onUpdate?.(this.value, done);
  };
}
