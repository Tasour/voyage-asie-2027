import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

export async function loadPlaywright() {
  try { return await import('playwright'); }
  catch (e) {
    const p = process.env.PLAYWRIGHT_PATH || path.join(process.env.HOME || '', '.config/opencode/node_modules/playwright/index.mjs');
    return await import(p);
  }
}

export function startServer(port) {
  const child = spawn('python3', ['-m', 'http.server', String(port), '--bind', '127.0.0.1'], { cwd: ROOT, stdio: 'ignore' });
  return new Promise((resolve) => setTimeout(() => resolve({
    url: `http://127.0.0.1:${port}/index.html`,
    stop() { try { child.kill('SIGTERM'); } catch (e) {} }
  }), 700));
}

export function makeT(suite) {
  const results = [];
  return {
    results,
    ok(name, cond, detail = '') {
      results.push({ suite, name, ok: !!cond, detail: String(detail || '').slice(0, 300) });
      console.log(`${cond ? 'PASS' : 'FAIL'} [${suite}] ${name}${detail && !cond ? ' :: ' + detail : ''}`);
    },
    skip(name, why) {
      results.push({ suite, name, ok: true, skipped: true, detail: why });
      console.log(`SKIP [${suite}] ${name} :: ${why}`);
    }
  };
}

export async function openApp(browser, url, opts = {}) {
  const ctx = await browser.newContext(Object.assign({ viewport: { width: 1280, height: 900 } }, opts.context || {}));
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', e => errs.push(e.message));
  await page.goto(url, { waitUntil: 'load' });
  const gate = await page.locator('#gateI').count();
  if (gate) {
    await page.fill('#gateI', 'verdi');
    await page.click('#gateB');
    await page.waitForTimeout(800);
  }
  return { ctx, page, errs };
}

export function pngSafe(name) {
  return String(name).replace(/[^a-z0-9_-]+/gi, '-');
}
