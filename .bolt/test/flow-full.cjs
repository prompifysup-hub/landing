// Full click-through of the Landing template (local preview: saveLead only logs).
// usage: node flow-full.cjs <baseUrl> <outPrefix>   (needs puppeteer-core and Edge)
const puppeteer = require('puppeteer-core');
const [base, out] = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let failures = 0;

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    headless: 'new',
    defaultViewport: { width: 1400, height: 900 },
  });
  const page = await browser.newPage();
  const logs = [];
  page.on('pageerror', (e) => { failures++; console.log('[pageerror]', e.message); });
  page.on('console', (m) => logs.push(m.text()));
  const check = (name, ok) => { if (!ok) failures++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}`); };
  const step = async (name, fn) => {
    try { await fn(); } catch (e) {
      failures++; console.log(`FAIL ${name}: ${e.message.slice(0, 160)}`);
      await page.screenshot({ path: `${out}-fail-${name.replace(/\W+/g, '_')}.png` });
    }
  };
  const text = () => page.evaluate(() => document.body.innerText);
  const contact = '#contact';

  await page.goto(base, { waitUntil: 'networkidle2' }); await sleep(800);

  await step('no third-party brands or real people', async () => {
    // Visible text plus every image / video address and aria-label (the MIT credit comment in index.html is fine).
    const html = await page.evaluate(() => document.body.innerText + ' ' + [...document.querySelectorAll('[src],[aria-label],[alt]')].map((e) => `${e.getAttribute('src')} ${e.getAttribute('aria-label')} ${e.getAttribute('alt')}`).join(' '));
    const banned = ['Vercel', 'Supabase', 'Spotify', 'Hulu', 'Trustpilot', 'G2', 'OpenAI', 'Openai', 'Claude', 'Gemini', 'Perplexity', 'Théo', 'Balick', 'Shadcn', 'Shekinah', 'Tailark', 'avatars.githubusercontent', 'pexels'];
    const found = banned.filter((w) => new RegExp(`\\b${w}\\b`).test(html));
    check(`none of the removed names appear (${found.join(', ') || 'none'})`, found.length === 0);
    check('the map / uptime section is gone', !(await text()).includes('99.99%'));
  });

  await step('every link goes somewhere', async () => {
    const links = await page.$$eval('a', (as) => as.map((a) => a.getAttribute('href')));
    const ids = await page.$$eval('[id]', (els) => els.map((e) => e.id));
    const bad = links.filter((h) => !h || h === '#' || (h.startsWith('#') && !ids.includes(h.slice(1))) || (!h.startsWith('#') && !/^(mailto:|tel:|https?:)/.test(h)));
    check(`${links.length} links, all to an existing section, mailto, tel or http (bad: ${bad.join(', ') || 'none'})`, bad.length === 0);
  });

  await step('menu and buttons scroll to their sections', async () => {
    for (const [label, id] of [['Pricing', 'pricing'], ['FAQ', 'faq'], ['Contact us', 'contact']]) {
      await page.evaluate(() => window.scrollTo(0, 0)); await sleep(300);
      const link = (await page.$$(`xpath/.//nav//a[normalize-space(.)='${label}']`))[0];
      await link.click(); await sleep(1200);
      const top = await page.$eval(`#${id}`, (e) => e.getBoundingClientRect().top);
      check(`"${label}" scrolls to #${id} (top ${Math.round(top)}px)`, top > -5 && top < 200);
    }
    await page.evaluate(() => window.scrollTo(0, 0)); await sleep(300);
    await (await page.$$("xpath/.//main//a[normalize-space(.)='Contact us']"))[0].click(); await sleep(1200);
    check('hero "Contact us" reaches the form', (await page.$eval(contact, (e) => e.getBoundingClientRect().top)) < 200);
  });

  await step('contact form', async () => {
    const send = async () => { await (await page.$(`${contact} button[type=submit]`)).click(); await sleep(400); };
    await send();
    const t1 = await page.$eval(contact, (e) => e.innerText);
    check('empty form shows name, email and message errors', ['Please enter your name.', 'Please enter a valid email address.', 'Please write a short message.'].every((m) => t1.includes(m)));
    await page.type(`${contact} input[name=name]`, 'Test Visitor');
    await page.type(`${contact} input[name=email]`, 'not-an-email');
    await page.type(`${contact} textarea[name=message]`, 'Hello there');
    await send();
    const t2 = await page.$eval(contact, (e) => e.innerText);
    check('a bad email is refused, other errors cleared', t2.includes('Please enter a valid email address.') && !t2.includes('Please enter your name.'));
    await page.$eval(`${contact} input[name=email]`, (e) => { e.select(); });
    await page.type(`${contact} input[name=email]`, 'visitor@example.com');
    await send(); await sleep(400);
    check('valid form shows the thank-you message', (await page.$eval(contact, (e) => e.innerText)).includes('Thank you!'));
    check('the lead was passed to saveLead', logs.some((l) => l.includes('Lead (not saved, preview mode)')));
    await (await page.$$(`xpath/.//section[@id='contact']//button[normalize-space(.)='Send another message']`))[0].click(); await sleep(300);
    check('"Send another message" shows an empty form', (await page.$eval(`${contact} input[name=name]`, (e) => e.value)) === '');
  });

  await step('FAQ accordion', async () => {
    const trigger = (await page.$$('#faq button[aria-expanded]'))[0];
    await trigger.click(); await sleep(400);
    check('a question opens', (await trigger.evaluate((e) => e.getAttribute('aria-expanded'))) === 'true');
    check('the page has exactly one h1', (await page.$$('h1')).length === 1);
  });

  await step('contact form when saving fails', async () => {
    // Point saveLead at an address that refuses the request, as if Prompify's data proxy were down.
    await page.evaluate(() => { window.__PROMPIFY_CONFIG = { apiUrl: 'http://127.0.0.1:9', chatId: 'test', token: '' }; });
    await page.type(`${contact} input[name=name]`, 'Offline Visitor');
    await page.type(`${contact} input[name=email]`, 'offline@example.com');
    await page.type(`${contact} textarea[name=message]`, 'Are you there?');
    await (await page.$(`${contact} button[type=submit]`)).click(); await sleep(1500);
    const t = await page.$eval(contact, (e) => e.innerText);
    check('a failed save shows the error message', t.includes('could not be sent'));
    check('the typed values are kept', (await page.$eval(`${contact} input[name=name]`, (e) => e.value)) === 'Offline Visitor');
    await page.evaluate(() => { delete window.__PROMPIFY_CONFIG; });
  });

  await step('mobile menu', async () => {
    await page.setViewport({ width: 390, height: 844 });
    await page.goto(base, { waitUntil: 'networkidle2' }); await sleep(600);
    await (await page.$('button[aria-label="Open Menu"]')).click(); await sleep(500);
    const link = (await page.$$("xpath/.//nav//a[normalize-space(.)='Pricing']")).find(Boolean);
    let visible = null;
    for (const l of await page.$$("xpath/.//nav//a[normalize-space(.)='Pricing']")) { const b = await l.boundingBox(); if (b && b.width) visible = l; }
    check('the menu opens', !!visible || !!link);
    await visible.click(); await sleep(1200);
    check('tapping a link closes the menu', !!(await page.$('button[aria-label="Open Menu"]')));
  });

  await browser.close();
  console.log(failures ? `\n${failures} FAILED` : '\nall passed');
  process.exit(failures ? 1 : 0);
})();
