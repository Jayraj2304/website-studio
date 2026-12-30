// Photos of a swiped row after each hard swipe: node side.mjs <address> <section> <swipes> <name> [WxH]   (Y=.38 starts the finger higher)
import { sheet, start, touch } from './browser.mjs';

const [, , url, section, n, name, size = '390x780'] = process.argv;
const [W, H] = size.split('x').map(Number), browser = await start(), ctx = await touch(browser, size);
const page = await ctx.newPage(), cdp = await ctx.newCDPSession(page), shots = [];
await page.goto(url);
await page.waitForTimeout(700);
await page.evaluate((s) => scrollTo(0, document.querySelector(s).getBoundingClientRect().top + scrollY), section);
await page.waitForTimeout(1900);
const at = () => page.evaluate((s) => { const row = document.querySelector(`${s} [data-swipe]`); return Math.round((row.scrollLeft / row.clientWidth) * 100) / 100; }, section);
const shot = async (text) => shots.push([`${text} ${await at()}`, await page.screenshot({ type: 'jpeg', quality: 75 })]);
const send = (type, x) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y: H * +(process.env.Y ?? 0.66) }] });
await shot('start');
for (let i = 1; i <= +n; i++) {
  await send('touchStart', W * 0.88);
  for (let k = 1; k <= 10; k++) { await send('touchMove', W * (0.88 - 0.074 * k)); await page.waitForTimeout(8); if (i === 1 && k === 6) await shot('finger down'); }
  await send('touchEnd');
  await page.waitForTimeout(800);
  await shot(`swipe ${i}`);
}
await sheet(browser, shots, `side-${name}.jpg`, 230, 8);
console.log(name, shots.map((s) => s[0]).join(' | '), `-> side-${name}.jpg`);
await browser.close();
