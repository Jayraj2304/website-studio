'use client';

import { useEffect, useRef, useState } from 'react';
import { slowDrag } from './slowDrag';

/**
 * Touch screens only (hidden elsewhere): the list marked data-swipe in the same section is moved sideways by the finger, one
 * step a swipe. --x tells the section's picture how far the finger has come, so the picture moves with it. Styles: swipe.css.
 */
export default function Swipe({ say, steps }: { say: string; steps: string[] }) {
  const me = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(0);
  const list = () => me.current!.closest('section')!.querySelector<HTMLElement>('[data-swipe]')!;
  useEffect(() => {
    const el = list(), section = el.closest('section')!;
    let raf = 0, step = 0;
    const move = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const x = Math.max(0, Math.min(steps.length - 1, el.scrollLeft / el.clientWidth));
        section.style.setProperty('--x', x.toFixed(4));
        if (Math.abs(x - Math.round(x)) < 0.02) step = Math.round(x); // where the row last stood still
        setOn(Math.round(x));
      });
    };
    el.addEventListener('scroll', move, { passive: true });
    const drag = slowDrag(el, (n) => el.scrollTo({ left: Math.max(0, Math.min(steps.length - 1, step + n)) * el.clientWidth, behavior: 'smooth' }));
    return () => { cancelAnimationFrame(raf); el.removeEventListener('scroll', move); drag(); };
  }, [steps.length]);
  return (
    <div className="swipe" ref={me}>
      <p aria-hidden="true">{say}</p>
      <div>{steps.map((s, i) => <button key={s} type="button" aria-label={s} aria-current={i === on || undefined} onClick={() => list().scrollTo({ left: i * list().clientWidth, behavior: 'smooth' })} />)}</div>
    </div>
  );
}
