// A build made on Windows writes __next.a/b.txt where the browser asks for __next.a.b.txt (serve.py bridges this locally).
// Adds copies under the asked-for names, so the live site can load the next page ahead of the tap.
import { readdirSync, copyFileSync } from 'node:fs';
import { join, sep } from 'node:path';
let n = 0;
for (const f of readdirSync('out', { recursive: true })) {
  const parts = f.split(sep), i = parts.findIndex((p) => p.startsWith('__next.'));
  if (i < 0 || i === parts.length - 1 || !f.endsWith('.txt')) continue;
  copyFileSync(join('out', f), join('out', ...parts.slice(0, i), parts.slice(i).join('.')));
  n++;
}
console.log(n, 'files named for the live site');
