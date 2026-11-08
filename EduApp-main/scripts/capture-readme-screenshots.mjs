import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';

// Capture the running app with temporary accounts in an in-memory database.
// Requires a local Playwright installation and Chrome; no API responses are mocked.
const base = 'http://127.0.0.1:5193';
const outputDir = resolve('../docs/screenshots');
await mkdir(outputDir, { recursive: true });
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', '--host', '127.0.0.1', '--port', '5193', '--strictPort'], {
  env: { ...process.env, AUTH_DATABASE_PATH: ':memory:' }, windowsHide: true, stdio: 'pipe',
});
let output = '';
server.stdout.on('data', chunk => { output += chunk; });
server.stderr.on('data', chunk => { output += chunk; });
let browser;
async function capture(page, name) {
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => [...document.images].every(image => image.complete), { timeout: 15000 }).catch(() => {});
  await delay(1000);
  await page.screenshot({ path: resolve(outputDir, name), fullPage: false, animations: 'disabled' });
  console.log(`Captured ${name}`);
}
async function signup(page, role) {
  await page.goto(`${base}/connexion/${role}?mode=signup`);
  await page.locator('#auth-name').fill(role === 'parent' ? 'Demo Parent' : 'Demo Specialist');
  await page.locator('#auth-email').fill(`${role}@screenshots.example.test`);
  await page.locator('#auth-password').fill('Temporary screenshot account 2026!');
  await page.locator('#auth-confirm').fill('Temporary screenshot account 2026!');
  await page.locator('form button[type="submit"]').click();
  await page.waitForURL(`${base}/${role}`);
  await page.getByText('Peter', { exact: true }).first().waitFor();
  await delay(1000);
}
try {
  for (let i = 0; i < 200 && !output.includes(base); i++) {
    if (server.exitCode !== null) throw new Error(output);
    await delay(100);
  }
  assert.ok(output.includes(base), `Vite failed to start: ${output}`);
  browser = await chromium.launch({ channel: 'chrome', headless: true });
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto(base);
  await page.locator('.landing-page').waitFor().catch(() => page.locator('h1').waitFor());
  await capture(page, 'landing-desktop.png');
  await page.goto(`${base}/connexion`);
  await capture(page, 'choose-your-space.png');
  await signup(page, 'parent');
  await capture(page, 'parent-dashboard.png');
  const session = await (await context.request.get(`${base}/api/auth/session`)).json();
  await page.evaluate(id => sessionStorage.setItem(`boblii-account:${id}:bubliiRole`, 'enfant'), session.user.id);
  await page.goto(`${base}/enfant`);
  await page.getByText('Apprendre', { exact: true }).first().waitFor();
  await capture(page, 'child-home.png');
  await page.goto(`${base}/enfant/activite?module=learn&activity=compter-des-objets`);
  await page.locator('.activity-shell, .activity-screen, main').first().waitFor();
  await capture(page, 'counting-activity.png');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${base}/enfant`);
  await page.getByText('Apprendre', { exact: true }).first().waitFor();
  await capture(page, 'child-mobile.png');
  const specialistContext = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
  const specialistPage = await specialistContext.newPage();
  await signup(specialistPage, 'specialiste');
  await capture(specialistPage, 'specialist-dashboard.png');
} finally {
  await browser?.close();
  server.kill();
}