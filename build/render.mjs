// Screenshot build/page.html into entry.png at 1024x1024 with Playwright.
// Run from ~/workspace/makefun/micro-meme/entry, with node_modules
// symlinked to the shot tool's copy:
//   ln -s ~/workspace/makefun/token-radar/shot-tool/node_modules node_modules
//   node build/render.mjs
import { chromium } from 'playwright-core';
import { statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
const root = join(dir, '..');
const shell = '/home/hatch/.cache/ms-playwright/chromium_headless_shell-1187/chrome-linux/headless_shell';

const browser = await chromium.launch({ executablePath: shell, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1024, height: 1024 }, deviceScaleFactor: 1 });
page.on('pageerror', (err) => console.log('PAGE ERROR:', String(err).slice(0, 300)));
await page.goto('file://' + join(root, 'build', 'page.html'), { waitUntil: 'load' });
await page.waitForTimeout(400);
const box = await page.evaluate(() => {
  const sheet = document.querySelector('.sheet');
  return { scrollH: sheet.scrollHeight, clientH: sheet.clientHeight,
           scrollW: sheet.scrollWidth, clientW: sheet.clientWidth };
});
console.log('sheet box:', JSON.stringify(box));
await page.screenshot({ path: join(root, 'entry.png') });
await browser.close();
console.log('entry.png', statSync(join(root, 'entry.png')).size, 'bytes');
