// One place that finds playwright in the project the check is run from, and starts an installed Edge or Chrome.
import { createRequire } from 'node:module';
import { join } from 'node:path';

const need = createRequire(join(process.cwd(), 'package.json'));
let chromium;
for (const name of ['playwright-core', 'playwright']) { try { ({ chromium } = need(name)); break; } catch { /* try the next one */ } }
if (!chromium) { console.error('Run this from a project with playwright or playwright-core installed.'); process.exit(2); }

const args = ['--enable-gpu', '--ignore-gpu-blocklist', ...(process.platform === 'win32' ? ['--use-angle=d3d11'] : [])];
export const start = () => chromium.launch({ channel: 'msedge', args }).catch(() => chromium.launch({ channel: 'chrome', args })).catch(() => chromium.launch({ args }));

/** A touch screen of this size. SEEN=key1,key2 sets those sessionStorage keys, so an opening shown once per visit is skipped. */
export const touch = async (browser, size) => {
  const [width, height] = size.split('x').map(Number);
  const ctx = await browser.newContext({ viewport: { width, height }, isMobile: true, hasTouch: true });
  await ctx.addInitScript((keys) => { try { keys.forEach((k) => sessionStorage.setItem(k, '1')); } catch { /* blank page */ } }, (process.env.SEEN ?? '').split(',').filter(Boolean));
  return ctx;
};

/** Photos side by side with a line of text above each, saved as one picture. */
export const sheet = async (browser, shots, file, width, cols) => {
  const page = await browser.newPage({ viewport: { width: cols * (width + 3), height: 400 } });
  await page.setContent(`<body style="margin:0;display:grid;grid-template-columns:repeat(${cols},${width}px);gap:3px;background:#c0c;font:11px sans-serif;color:#fff">${shots.map(([t, d]) => `<div>${t}<img width="${width}" src="data:image/jpeg;base64,${d.toString('base64')}"></div>`).join('')}`);
  await page.waitForFunction(() => [...document.images].every((i) => i.complete));
  await page.screenshot({ path: file, type: 'jpeg', quality: 84, fullPage: true });
};
