// What rests on screen after each swipe down, and whether the page moved by itself: node skip.mjs <address> <px per swipe> <swipes> <name> [WxH]
import { sheet, start, touch } from './browser.mjs';

const [, , url, px, n, name, size = '390x780'] = process.argv;
const [W, H] = size.split('x').map(Number), browser = await start(), ctx = await touch(browser, size);
await ctx.addInitScript(() => { window.shifts = []; new PerformanceObserver((l) => l.getEntries().forEach((e) => window.shifts.push([Math.round(scrollY), e.value.toFixed(3)]))).observe({ type: 'layout-shift', buffered: true }); });
const page = await ctx.newPage(), cdp = await ctx.newCDPSession(page), shots = [];
await page.goto(url);
await page.waitForTimeout(1200);
const height = () => page.evaluate(() => document.documentElement.scrollHeight), before = await height();
const send = (type, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: W / 2, y }] });
let last = 0;
for (let i = 0; i < +n; i++) {
  await send('touchStart', H * 0.8);
  for (let k = 1; k <= 10; k++) { await send('touchMove', H * 0.8 - (px / 10) * k); await page.waitForTimeout(10); }
  await send('touchEnd');
  await page.waitForTimeout(800);
  const y = await page.evaluate(() => (scrollY / innerHeight) * 100);
  shots.push([`${y.toFixed(0)} (+${(y - last).toFixed(0)})`, await page.screenshot({ type: 'jpeg', quality: 75 })]);
  last = y;
}
await sheet(browser, shots, `skip-${name}.jpg`, 152, 12);
console.log(name, 'page height before/after', before, await height(), 'layout shifts', JSON.stringify(await page.evaluate(() => window.shifts.slice(0, 12))), `-> skip-${name}.jpg`);
await browser.close();
