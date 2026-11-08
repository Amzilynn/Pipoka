import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';

const base = process.env.DEMO_URL || 'http://127.0.0.1:5194';
const server = process.env.DEMO_URL ? null : spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--mode', 'presentation', '--host', '127.0.0.1', '--port', '5194', '--strictPort'], {
  env: { ...process.env, AUTH_DATABASE_PATH: ':memory:' }, windowsHide: true, stdio: 'pipe',
});
let output = '';
server?.stdout.on('data', chunk => { output += chunk; });
server?.stderr.on('data', chunk => { output += chunk; });
let browser;
const failures = [];
try {
  if (server) {
    for (let i = 0; i < 200 && !output.includes(base); i++) {
      if (server.exitCode !== null) throw new Error(output);
      await delay(100);
    }
    assert.ok(output.includes(base), output);
  }
  browser = await chromium.launch({ channel: 'chrome', headless: true });
  for (const role of ['enfant', 'parent', 'specialiste']) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
    const page = await context.newPage();
    page.on('pageerror', error => failures.push(error.message));
    const accountRequests = [];
    page.on('request', request => { if (/\/api\/(auth|children)/.test(request.url())) accountRequests.push(request.url()); });
    await page.goto(`${base}/connexion/${role}`);
    await page.getByRole('button', { name: 'Explorer la démo' }).waitFor();
    assert.equal(await page.locator('input[type="password"]').count(), 0);
    await page.getByRole('button', { name: 'Explorer la démo' }).click();
    await page.waitForURL(`${base}/${role}`);
    await page.getByText(role === 'enfant' ? 'Apprendre' : 'Peter', { exact: true }).first().waitFor();
    if (role === 'enfant') {
      await page.goto(`${base}/enfant/activite?module=learn&activity=compter-des-objets`);
      await page.getByText('Touche chaque objet pour compter :', { exact: true }).waitFor();
      await page.reload();
      await page.getByText('Touche chaque objet pour compter :', { exact: true }).waitFor();
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(`${base}/enfant`);
      await page.getByText('Apprendre', { exact: true }).first().waitFor();
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Child page should fit a mobile viewport');
    }
    if (role === 'parent') {
      await page.getByRole('button', { name: 'Son profil', exact: true }).click();
      await page.getByRole('button', { name: 'Modifier le profil', exact: true }).click();
      await page.locator('input[name="firstName"]').fill('Peter Demo');
      await page.getByRole('button', { name: 'Enregistrer le profil', exact: true }).click();
      await page.getByText('Profil de Peter Demo', { exact: true }).waitFor();
      await page.reload();
      await page.getByRole('button', { name: 'Explorer la démo' }).click();
      await page.waitForURL(url => url.pathname === '/parent');
      await page.getByRole('button', { name: 'Son profil', exact: true }).click();
      await page.getByText('Profil de Peter Demo', { exact: true }).waitFor();
    }
    if (role === 'specialiste') {
      for (const name of ['Peter', 'Emma', 'Noah', 'Amir']) await page.getByText(name, { exact: true }).first().waitFor();
      await page.reload();
      await page.getByText(role === 'enfant' ? 'Apprendre' : 'Peter', { exact: true }).first().waitFor();
    }
    assert.deepEqual(accountRequests, [], 'Presentation mode must not call the account server');
    console.log(`PASS: ${role} demo entry, real screens, and persistence`);
    await context.close();
  }
  assert.deepEqual(failures, [], 'No uncaught browser errors');
} finally {
  await browser?.close();
  server?.kill();
}