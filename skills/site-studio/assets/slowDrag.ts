/**
 * The browser itself carries a quick flick to the next step, but lets a slow drag fall back until it has passed the
 * middle, which is a long way on a tablet. Here a slow drag of 15% is enough. Returns the clean-up.
 */
export function slowDrag(el: HTMLElement, go: (steps: number) => void) {
  let from = 0, x = 0, t = 0, speed = 0;
  const down = () => { from = x = el.scrollLeft; t = performance.now(); speed = 0; };
  const move = () => { const now = performance.now(); if (now - t < 40) return; speed = Math.abs(el.scrollLeft - x) / (now - t); x = el.scrollLeft; t = now; };
  const up = (e: TouchEvent) => {
    const way = (el.scrollLeft - from) / el.clientWidth, still = performance.now() - t > 120;
    if (!e.touches.length && Math.abs(way) > 0.15 && Math.abs(way) < 0.6 && (still || speed < 0.3)) go(Math.sign(way));
  };
  const on = { passive: true } as const;
  el.addEventListener('touchstart', down, on); el.addEventListener('touchmove', move, on); el.addEventListener('touchend', up, on);
  return () => { el.removeEventListener('touchstart', down); el.removeEventListener('touchmove', move); el.removeEventListener('touchend', up); };
}
