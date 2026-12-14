const { chromium, webkit, devices } = require('playwright');
const assert = require('node:assert/strict');
(async () => {
  for (const [engine, options] of [[chromium,{viewport:{width:1440,height:900}}],[webkit,devices['iPhone 13']]]) {
    const browser = await engine.launch();
    try {
      const page = await browser.newPage(options);
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.goto('http://127.0.0.1:8000/index.html', {waitUntil:'load'});
      assert.match(await page.title(), /Toscana/i);
      assert.ok(await page.locator('body').innerText());
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'Horizontal overflow');
      assert.deepEqual(errors, []);
      console.log(engine.name(), 'smoke checks passed');
    } finally { await browser.close(); }
  }
})().catch(e => { console.error(e); process.exitCode = 1; });
