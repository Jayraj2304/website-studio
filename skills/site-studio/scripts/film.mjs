// Every state a thumb can stop at: node film.mjs <name> <address> <from> <to> <step in svh> [WxH]
import { sheet, start, touch } from './browser.mjs';

const [, , name, url, from, to, step, size = '390x780'] = process.argv;
const browser = await start(), page = await (await touch(browser, size)).newPage(), shots = [];
await page.goto(url);
await page.evaluate(() => document.querySelectorAll('img').forEach((i) => { i.loading = 'eager'; }));
await page.waitForLoadState('networkidle').catch(() => {});
await page.waitForTimeout(+(process.env.WAIT ?? 0));
const end = await page.evaluate(() => (document.documentElement.scrollHeight / innerHeight - 1) * 100);
for (let y = +from; y <= Math.min(+to, end); y += +step) {
  await page.evaluate((v) => scrollTo({ top: (v * innerHeight) / 100, behavior: 'instant' }), y);
  await page.waitForTimeout(+(process.env.DWELL ?? 130));
  shots.push([y, await page.screenshot({ type: 'jpeg', quality: 78 })]);
}
await sheet(browser, shots, `film-${name}.jpg`, 152, 12);
console.log(name, 'page ends at', end.toFixed(0), `-> film-${name}.jpg`);
await browser.close();
