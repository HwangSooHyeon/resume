// Korean font files are 1-2 MB per weight. This keeps only the glyphs the site actually uses
// (every character found under src/, plus printable ASCII) and writes small woff2 files
// to src/assets/fonts/. Runs before dev and build.
import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import subsetFont from 'subset-font';

const root = fileURLToPath(new URL('..', import.meta.url));
const out = join(root, 'src/assets/fonts');

async function collect(dir) {
  let text = '';
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) text += await collect(p);
    else if (['.ts', '.astro', '.json', '.md'].includes(extname(entry.name)) && entry.name !== 'contributions.json') text += await readFile(p, 'utf8');
  }
  return text;
}

let chars = await collect(join(root, 'src'));
for (let c = 0x20; c < 0x7f; c++) chars += String.fromCharCode(c);
chars += '“”‘’…·→↗~0123456789월';
const text = [...new Set(chars)].join('');

const fonts = [
  ['@kfonts/maruburi/MaruBuri-Regular.woff2', 'MaruBuri-Regular.woff2'],
  ['@kfonts/maruburi/MaruBuri-SemiBold.woff2', 'MaruBuri-SemiBold.woff2'],
  ['pretendard/dist/web/static/woff2/Pretendard-Regular.woff2', 'Pretendard-Regular.woff2'],
  ['pretendard/dist/web/static/woff2/Pretendard-SemiBold.woff2', 'Pretendard-SemiBold.woff2'],
];

await mkdir(out, { recursive: true });
for (const [src, name] of fonts) {
  const buf = await readFile(join(root, 'node_modules', src));
  const sub = await subsetFont(buf, text, { targetFormat: 'woff2' });
  await writeFile(join(out, name), sub);
  console.log(`${name}: ${(buf.length / 1024).toFixed(0)} KB -> ${(sub.length / 1024).toFixed(0)} KB`);
}
