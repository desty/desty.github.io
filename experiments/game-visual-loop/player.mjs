// Runs a game folder in Chrome with a key script. No network: only files in the folder are served.
import { chromium } from 'playwright-core';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
const TYPES = { '.html':'text/html', '.js':'text/javascript', '.mjs':'text/javascript', '.css':'text/css', '.json':'application/json' };
export async function play(dir, steps, { shots = true, video } = {}) {
  const root = path.resolve(dir);
  const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required', '--mute-audio'] });
  const out = [], errors = [];
  try {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, ...(video ? { recordVideo: { dir: video, size: { width: 1280, height: 720 } } } : {}) });
    const page = await ctx.newPage();
    page.on('pageerror', e => errors.push('pageerror: ' + e.message));
    page.on('console', m => { if (['error', 'warning'].includes(m.type())) errors.push(m.type() + ': ' + m.text()); });
    await page.route('**/*', async r => {
      const u = new URL(r.request().url());
      if (u.host !== 'game.local') return r.abort();
      const f = path.resolve(root, '.' + decodeURIComponent(u.pathname === '/' ? '/index.html' : u.pathname));
      if (!f.startsWith(root + path.sep)) return r.fulfill({ status: 403 });
      try { await r.fulfill({ body: await readFile(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      catch { await r.fulfill({ status: 404, body: '' }); }
    });
    await page.addInitScript(() => { window.__f = 0; const t = () => { window.__f++; requestAnimationFrame(t); }; requestAnimationFrame(t); });
    await page.goto('http://game.local/');
    for (const s of steps) {
      const f0 = await page.evaluate(() => window.__f), t0 = Date.now();
      for (const k of s.keys) await page.keyboard.down(k);
      await page.waitForTimeout(s.ms);
      const fps = Math.round((await page.evaluate(() => window.__f) - f0) / (Date.now() - t0) * 1000);
      const shot = shots && s.screenshot !== false ? await page.screenshot({ type: 'jpeg', quality: 70 }) : null;
      const text = (await page.evaluate(() => document.body.innerText)).replace(/\s*\n\s*/g, ' | ').slice(0, 600);
      for (const k of s.keys) await page.keyboard.up(k);
      out.push({ keys: s.keys, ms: s.ms, fps, text, shot });
    }
    await ctx.close();
  } finally { await browser.close(); }
  return { steps: out, errors: [...new Set(errors)].slice(0, 20) };
}
