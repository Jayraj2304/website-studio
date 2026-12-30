// Does one thumb movement on a swiped row move exactly one step?
//   node flick.mjs quick|slow <address> <WxH> <part of the width> "<path>|<section>" ...
// The section holds a .swipe with one button per step, the current one marked aria-current (assets/Swipe.tsx does this).
import { start, touch } from './browser.mjs';

const [, , kind, base, size, part, ...jobs] = process.argv;
if (!['quick', 'slow'].includes(kind) || !jobs.length) { console.error('Use: flick.mjs quick|slow <address> <WxH> <part> "<path>|<section>" ...'); process.exit(2); }
const [W, H] = size.split('x').map(Number), slow = kind === 'slow', browser = await start(), ctx = await touch(browser, size);
let bad = 0;
for (const job of jobs) {
  const [path, section] = job.split('|'), page = await ctx.newPage(), cdp = await ctx.newCDPSession(page);
  await page.goto(base + path);
  await page.waitForTimeout(400);
  await page.evaluate((s) => scrollTo(0, document.querySelector(s).getBoundingClientRect().top + scrollY), section);
  await page.waitForTimeout(1600);
  const step = () => page.evaluate((s) => { const b = [...document.querySelectorAll(`${s} .swipe button`)]; return [b.findIndex((x) => x.getAttribute('aria-current')) + 1, b.length]; }, section);
  const seen = [await step()];
  for (let i = 0; i < 4; i++) {
    let x = W * 0.75, t = Date.now() / 1000;
    const send = (type, dt) => cdp.send('Input.dispatchTouchEvent', { type, timestamp: (t += dt), touchPoints: type === 'touchEnd' ? [] : [{ x, y: H * +(process.env.Y ?? 0.55) }] });
    await send('touchStart', 0);
    for (let k = 0; k < 8; k++) { x -= (W * part) / 8; await send('touchMove', slow ? 0.09 : 0.016); await page.waitForTimeout(slow ? 88 : 14); }
    if (slow) await page.waitForTimeout(160);
    await send('touchEnd', slow ? 0.16 : 0.004);
    await page.waitForTimeout(800);
    seen.push(await step());
  }
  const ok = seen.every(([at, all], i) => all > 0 && (!i || at === Math.min(all, seen[i - 1][0] + 1)));
  bad += !ok;
  console.log(ok ? 'ok ' : 'BAD', size, job, seen.map(([a, n]) => `${a}/${n}`).join(' -> '));
  await page.close();
}
await browser.close();
process.exit(bad ? 1 : 0);
