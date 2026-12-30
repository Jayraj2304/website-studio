// Checks a website the way a visitor uses it. Run from a project that has playwright or playwright-core installed.
//   node check.mjs links|steps|touch|speed|plain <address> [/page,/page] [WIDTHxHEIGHT] [output folder]
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { start } from './browser.mjs';

const [cmd, base, list = '/', size, out = '.checks'] = process.argv.slice(2);
if (!['links', 'steps', 'touch', 'speed', 'plain'].includes(cmd) || !/^https?:/.test(base ?? '')) { console.error('Use: check.mjs links|steps|touch|speed|plain <address> [/page,/page] [390x780] [folder]'); process.exit(2); }
const [w, h] = (size ?? (cmd === 'touch' || cmd === 'links' ? '390x780' : '1440x800')).split('x').map(Number);
// Git Bash turns "/about/" into a Windows path: take what follows the Git folder back out
const pages = list.split(/[,;]/).map((p) => p.replace(/^[A-Za-z]:.*?[\\/]Git(?=[\\/]|$)/, '').replaceAll('\\', '/') || '/');
const url = (p) => new URL(p, base).href;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const phone = w < 800;
const problems = [];

const browser = await start();
const open = async (p, extra = {}) => {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: phone, hasTouch: phone, ...extra });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => problems.push(`${p} error: ${e.message}`));
  page.on('response', (r) => r.status() >= 400 && problems.push(`${p} ${r.status()} ${r.url().split('?')[0]}`));
  await page.goto(url(p));
  return { ctx, page };
};
/** Waits until an opening animation has let go of the page, 9 seconds at most. */
const settle = async (page) => { await wait(1500); await page.waitForFunction(() => document.getAnimations().every((a) => a.playState !== 'running' || a.effect?.getTiming().iterations === Infinity || a.timeline !== document.timeline), null, { timeout: 7500 }).catch(() => {}); };
const sheet = async (shots, name, tile, cols) => {
  mkdirSync(out, { recursive: true });
  const ctx = await browser.newContext({ viewport: { width: cols * (tile + 6), height: 600 } });
  const page = await ctx.newPage();
  await page.setContent(`<body style="margin:0;background:#f00;display:grid;grid-template-columns:repeat(${cols},${tile}px);gap:6px">${shots.map((s) => `<img width="${tile}" src="data:image/jpeg;base64,${s.toString('base64')}">`).join('')}`);
  await page.waitForFunction(() => [...document.images].every((i) => i.complete));
  const file = join(out, `${name}.jpg`);
  writeFileSync(file, await page.screenshot({ fullPage: true, type: 'jpeg', quality: 82 }));
  await ctx.close();
  return file;
};
const label = (p) => `${cmd}-${w}x${h}-${p.replace(/\W+/g, '_').replace(/^_|_$/g, '') || 'home'}`;
const quantile = (a, k) => a.sort((x, y) => x - y)[Math.floor((a.length - 1) * k)] ?? 0;

if (cmd === 'links') {
  const seen = new Set(['/']), todo = ['/'];
  while (todo.length) {
    const p = todo.shift(), { ctx, page } = await open(p);
    await wait(500);
    const m = await page.evaluate(() => ({
      over: document.documentElement.scrollWidth - innerWidth,
      alt: [...document.images].filter((i) => !i.hasAttribute('alt')).length,
      h1: document.querySelectorAll('h1').length,
      links: [...document.querySelectorAll('a[href]')].map((a) => a.href).filter((x) => new URL(x).origin === location.origin).map((x) => new URL(x).pathname),
    }));
    if (m.over > 0) problems.push(`${p} is ${m.over}px too wide`);
    if (m.alt) problems.push(`${p} has ${m.alt} pictures without a description`);
    if (m.h1 !== 1) problems.push(`${p} has ${m.h1} main headings`);
    for (const l of m.links) if (!seen.has(l) && !/\.\w{2,5}$/.test(l)) { seen.add(l); todo.push(l); }
    await ctx.close();
  }
  console.log(seen.size, 'pages opened');
}

if (cmd === 'steps' || cmd === 'plain') await Promise.all(pages.map(async (p) => {
  const { ctx, page } = await open(p, cmd === 'plain' ? { reducedMotion: 'reduce' } : {});
  await settle(page);
  const full = await page.evaluate(() => document.documentElement.scrollHeight), n = Math.min(60, Math.ceil((full - h) / (h / 2)) + 1), shots = [];
  for (let i = 0; i < n; i++) {
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), (i * h) / 2);
    await wait(300);
    shots.push(await page.screenshot({ type: 'jpeg', quality: 78 }));
  }
  console.log(p, `${(full / h).toFixed(1)} screens ->`, await sheet(shots, label(p), phone ? 200 : 420, phone ? 9 : 4));
  await ctx.close();
}));

if (cmd === 'touch') await Promise.all(pages.flatMap((p) => [['small drags', 5], ['flicks', 40]].map(async ([kind, step]) => {
  const { ctx, page } = await open(p), cdp = await ctx.newCDPSession(page), rests = [];
  await settle(page);
  const at = () => page.evaluate(() => scrollY / innerHeight), end = await page.evaluate(() => (document.documentElement.scrollHeight - innerHeight) / innerHeight);
  const stops = await page.evaluate(() => [...document.querySelectorAll('.stop')].map((e) => (e.getBoundingClientRect().top + scrollY) / innerHeight).sort((a, b) => a - b));
  // a plain page may glide freely; a pinned scene without stops gets skipped
  const pinned = await page.evaluate(() => [...document.querySelectorAll('main *')].some((e) => e.offsetHeight > innerHeight * 0.8 && getComputedStyle(e).position === 'sticky'));
  for (let i = 0; i < (kind === 'flicks' ? 12 : 5) && (rests.at(-1) ?? 0) < end - 0.05; i++) {
    let y = h * 0.78; const sent = [];
    // sent without waiting for each one, or the browser sees no speed and no momentum
    const send = (type) => sent.push(cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: w / 2, y }] }));
    send('touchStart'); for (let k = 0; k < 8; k++) { await wait(16); y -= step; send('touchMove'); } send('touchEnd');
    await Promise.all(sent); await wait(kind === 'flicks' ? 1900 : 1100);
    const from = rests.at(-1) ?? 0, to = await at();
    if (kind !== 'flicks' && to - from > 0.35) problems.push(`${p} a small drag moved ${(to - from).toFixed(2)} screens`);
    const passed = stops.filter((s) => s > from + 0.03 && s < to - 0.03);
    if (kind === 'flicks' && passed.length) problems.push(`${p} a flick went past the stop at ${passed.map((s) => s.toFixed(2))}`);
    if (kind === 'flicks' && !stops.length && pinned && to - from > 1.6) problems.push(`${p} one flick moved ${(to - from).toFixed(2)} screens`);
    rests.push(to);
  }
  console.log(p, kind, rests.map((x) => x.toFixed(2)).join(' '));
  await ctx.close();
})));

if (cmd === 'speed') for (const p of pages) { // one at a time: anything else running spoils the numbers
  const { ctx, page } = await open(p);
  await settle(page);
  await page.evaluate(() => { window.__f = []; let a = 0; const t = (x) => { if (a) window.__f.push([x - a, scrollY / innerHeight]); a = x; requestAnimationFrame(t); }; requestAnimationFrame(t); });
  await page.mouse.move(w / 2, h / 2);
  const n = Math.min(130, Math.ceil((await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)) / 100));
  for (let i = 0; i < n; i++) { await page.mouse.wheel(0, 100); await wait(i % 12 === 11 ? 380 : 85); }
  const f = await page.evaluate(() => window.__f), ms = f.map((x) => x[0]), p95 = quantile([...ms], 0.95), by = {};
  for (const [t, y] of f) (by[Math.floor(y)] ??= []).push(t);
  console.log(p, `half of frames under ${quantile([...ms], 0.5).toFixed(0)} ms, 95% under ${p95.toFixed(0)} ms, slowest ${Math.max(...ms).toFixed(0)} ms`);
  const slow = Object.entries(by).filter(([, a]) => quantile([...a], 0.95) > 25).map(([k]) => k);
  if (slow.length) problems.push(`${p} is slow at screen ${slow.join(', ')}`);
  await ctx.close();
}

await browser.close();
console.log(problems.length ? `PROBLEMS\n- ${[...new Set(problems)].join('\n- ')}` : 'No problems found.');
process.exit(problems.length ? 1 : 0);
