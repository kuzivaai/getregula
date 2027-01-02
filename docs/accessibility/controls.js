// Inspect interaction states absent from the initial axe snapshot. This is
// deliberately limited to controls on solid surfaces. Fail explicitly if the
// palette starts using images, transparency or other unsupported backgrounds.
async function controls(page) {
  await page.keyboard.press('Tab');
  const toggle = page.locator('.nav-toggle');
  if (await toggle.isVisible()) {
    // Finish with keyboard interaction so :focus-visible reflects the
    // modality under test when we measure the radio outline below.
    await toggle.click();
    await page.locator('#nav-menu').waitFor({ state: 'visible', timeout: 3000 });
    await toggle.click();
    if (await page.locator('#nav-menu').isVisible() || await toggle.getAttribute('aria-expanded') !== 'false') {
      throw Error('Pointer did not close navigation');
    }
    await toggle.press('Enter');
    if (!(await toggle.evaluate(b => b === document.activeElement && b.getAttribute('aria-expanded') === 'true'))) {
      throw Error('Opening navigation should keep focus on the expanded button');
    }
    await page.keyboard.press('Tab');
    await page.locator('#nav-menu a:focus').waitFor({ timeout: 3000 });
    if (!(await page.locator('#nav-menu a').first().evaluate(a => a === document.activeElement))) {
      throw Error('Tab did not reach the first navigation link');
    }
    if (await page.locator('#nav-menu').evaluate(e => !!e.closest('dialog, [role=dialog]'))) {
      throw Error('Navigation links must stay in their navigation landmark');
    }
    await page.keyboard.press('Escape');
    if (await page.locator('#nav-menu').isVisible() || !(await toggle.evaluate(b =>
      b.getAttribute('aria-expanded') === 'false' && b === document.activeElement))) {
      throw Error('Navigation did not close and restore focus');
    }
  }
  const checks = await page.evaluate(() => {
    const checks = [];
    const style = element => getComputedStyle(element);
    const required = selector => {
      const element = document.querySelector(selector);
      if (!element || !element.getClientRects().length) throw Error('Missing visible control ' + selector);
      return element;
    };
    const color = value => {
      const rgb = value.match(/^rgb\((\d+), (\d+), (\d+)\)$/);
      if (!rgb) throw Error('Expected opaque sRGB, got ' + value);
      return rgb.slice(1).map(Number);
    };
    const surface = element => {
      for (let node = element; node; node = node.parentElement) {
        const s = style(node);
        if (s.backgroundImage !== 'none' || s.opacity !== '1') break;
        if (s.backgroundColor !== 'rgba(0, 0, 0, 0)') return s.backgroundColor;
      }
      throw Error('Review complex surface for ' + element.tagName);
    };
    function luminance(value) {
      const [r, g, b] = color(value).map(v => v / 255)
        .map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
      return .2126 * r + .7152 * g + .0722 * b;
    }
    function compare(target, foreground, background, minimum) {
      const a = luminance(foreground), b = luminance(background);
      const ratio = (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
      checks.push({ target, foreground, background, minimum, ratio, pass: ratio >= minimum });
    }
    function boundary(selector) {
      const element = required(selector);
      const s = style(element);
      if (parseFloat(s.borderTopWidth) < 1) throw Error('Missing boundary ' + selector);
      compare(selector, s.borderTopColor, surface(element.parentElement), 3);
    }
    const skip = required('.skip-link');
    skip.focus();
    if (document.activeElement !== skip || skip.getBoundingClientRect().left < 0) {
      throw Error('Skip link hidden on focus');
    }
    compare('focus .skip-link', style(skip).color, surface(skip), 4.5);
    if (innerWidth <= 390) {
      const menu = required('.nav-toggle');
      compare('menu icon', style(menu).color, surface(menu), 3);
    }
    if (['/', '/locales/de.html', '/locales/pt-br.html'].includes(location.pathname)) {
      boundary('.qual-face');
      const radio = required('#qual-q1-yes');
      radio.focus();
      const face = radio.nextElementSibling;
      if (style(face).outlineStyle === 'none') throw Error('Missing radio focus');
      compare('radio focus', style(face).outlineColor, surface(face.parentElement), 3);
      radio.click();
      compare('checked radio', style(face).color, surface(face), 4.5);
    }
    if (location.pathname.startsWith('/assess/')) {
      boundary('.jurisdiction-btn[aria-pressed=false]');
      // A retained scroll offset can leave the focused editor underneath
      // the sticky menu when the scanner replaces the region picker.
      const openScanner = required('.region-other button');
      openScanner.scrollIntoView({ block: 'center', behavior: 'instant' });
      openScanner.click();
      const input = required('#codeInput');
      const bounds = input.getBoundingClientRect();
      const header = required('nav').getBoundingClientRect();
      const ring = parseFloat(style(input).outlineWidth) + parseFloat(style(input).outlineOffset);
      if (document.activeElement !== input || bounds.top - ring < header.bottom ||
          bounds.bottom + ring > innerHeight) {
        throw Error('Scanner focus is missing or obscured');
      }
      const placeholder = getComputedStyle(input, '::placeholder');
      if (placeholder.opacity !== '1') throw Error('Review placeholder opacity');
      compare('code placeholder', placeholder.color, surface(input), 4.5);
      boundary('#codeInput');
      boundary('#scanLang');
      boundary('#chooseFile');
      required('#scannerSection .q-help button').click();
      required('.region-choice .btn-primary').click();
      boundary('.ans-btn');
    }
    return checks;
  });
  if (new URL(page.url()).pathname.startsWith('/assess/')) {
    await checkResultAnnouncements(page);
    const direct = await page.context().browser().newPage();
    try {
      // A deep link must keep editor focus after native fragment navigation.
      await direct.setViewportSize(page.viewportSize().width > 1000 ?
        { width: 844, height: 390 } : { width: 320, height: 568 });
      await direct.goto(new URL('#scanner', page.url()).href);
      await direct.evaluate(() => document.fonts.ready);
      await direct.locator('#codeInput:focus').waitFor({ timeout: 3000 });
      await direct.locator('#codeInput').evaluate(editor => {
        const rect = editor.getBoundingClientRect();
        const header = document.querySelector('nav').getBoundingClientRect();
        if (rect.top - 6 < header.bottom || rect.bottom + 6 > innerHeight) {
          throw Error('Scanner link obscures the editor');
        }
      });
    } finally {
      await direct.close();
    }
  }
  // Check in both directions. A page can publish FAQ markup without showing a FAQ.
  await page.evaluate(() => {
    const schemas = [...document.querySelectorAll('script[type="application/ld+json"]')]
      .map(tag => JSON.parse(tag.textContent)).filter(obj => obj['@type'] === 'FAQPage');
    const rows = [...document.querySelectorAll('#faq .faq details')];
    if (!schemas.length && !rows.length) return;
    const answers = schemas[0]?.mainEntity;
    const text = node => node.textContent.trim().replace(/\s+/g, ' ');
    const matches = (q, p, entry) => q && p && text(q) === entry.name &&
      text(p) === entry.acceptedAnswer.text;
    if (schemas.length !== 1 || !Array.isArray(answers) || !answers.length) {
      throw Error('Missing, duplicate or empty FAQ metadata');
    }
    if (rows.length) {
      if (answers.length !== rows.length || rows.some((row, i) =>
        !matches(row.querySelector('summary'), row.querySelector('p'), answers[i]))) {
        throw Error('FAQ metadata disagrees with visible answers');
      }
    } else {
      // Some articles use question headings followed by a direct answer.
      const headings = [...document.querySelectorAll('main section > h2')];
      for (const answer of answers) {
        if (!headings.some(h => {
          const p = h.nextElementSibling;
          return p?.matches('p') && h.getClientRects().length && p.getClientRects().length &&
            matches(h, p, answer);
        })) throw Error('FAQ metadata has no corresponding article answer');
      }
    }
  });
  if (await page.locator('#qual-form').count()) {
    const viewport = page.viewportSize();
    try {
      await checkAnswerVisibility(page);
    } finally {
      await page.setViewportSize(viewport);
      await page.emulateMedia({ reducedMotion: null });
    }
  }
  await checkCopyActions(page);
  return checks;
}

// Exercise the keyboard and both permission outcomes without touching a real clipboard.
async function checkCopyActions(page) {
  const path = new URL(page.url()).pathname;
  const product = /^\/product(?:-de|-pt-br)?\.html$/.test(path);
  const uae = path === '/regions/uae.html';
  const blog = /^\/blog\/blog-(?:article-5-prohibited-practices|omnibus-decision-framework|omnibus-delay|omnibus-trilogue-failed|risk-tiers-in-code)\.html$/.test(path);
  if (!product && !uae && !blog) return;
  if (uae && !await page.locator('a.cta-pill[href="/assess/#scanner"]').isVisible()) {
    throw Error('The scanner link must open the browser scanner');
  }
  const blocks = page.locator('.copy-block');
  if (await blocks.count() !== (product ? 2 : 1)) throw Error('Missing copy action');
  await page.evaluate(() => {
    window.copyAttempts = [];
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: async text => {
        window.copyAttempts.push(text);
        if (window.denyCopy) throw new DOMException('Denied', 'NotAllowedError');
      } },
    });
  });
  for (const block of await blocks.all()) {
    const source = block.locator('code');
    const button = block.getByRole('button');
    const status = block.getByRole('status');
    await button.scrollIntoViewIfNeeded();
    const value = await source.innerText();
    if (!await source.isVisible() || !value || await button.getAttribute('aria-describedby') !== await source.getAttribute('id')) {
      throw Error('Missing visible copy value');
    }
    if (product && value !== (await source.getAttribute('id') === 'product-link'
        ? 'https://getregula.com' + path : 'regula conform --sign .')) {
      throw Error('Unexpected product link or signing command');
    }
    // Reproduce tabbing to a button aligned with the bottom of the viewport.
    await button.evaluate(b => b.scrollIntoView({ block: 'end', behavior: 'instant' }));
    await page.evaluate(() => { window.copyAttempts = []; window.denyCopy = false; });
    await button.press('Enter');
    const success = await status.innerText();
    const attempts = await page.evaluate(() => window.copyAttempts);
    if (!success || attempts.length !== 1 || attempts[0] !== value) throw Error('Copy mismatch');
    await page.evaluate(() => { window.denyCopy = true; });
    await button.press('Space');
    const failure = await status.innerText();
    if (!failure || failure === success || !await button.evaluate(b => b === document.activeElement)) {
      throw Error('Missing clipboard recovery');
    }
    if (!await status.evaluate(s => {
      const r = s.getBoundingClientRect();
      return r.top >= document.querySelector('nav').getBoundingClientRect().bottom && r.bottom <= innerHeight;
    })) throw Error('Copy instructions are outside the viewport');
  }
}

// The browser scrolls the native radio into view. The adjacent label is what
// a sighted keyboard user actually sees, including its focus outline.
async function checkAnswerVisibility(page) {
  if (await page.locator('.faq summary').evaluateAll(rows =>
    rows.some(row => row.getBoundingClientRect().height < 44))) {
    throw Error('FAQ tap target shorter than 44px');
  }
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const landscape = page.viewportSize().width > 1000;
  await page.setViewportSize(landscape ? { width: 844, height: 390 } : { width: 360, height: 740 });
  await page.locator('.brief-copy .brief-primary').press('Enter');
  await page.keyboard.press('Tab');
  for (const group of await page.locator('.qual-opts').all()) {
    await page.keyboard.press('Tab');
    const options = await group.locator('input[type=radio]').all();
    for (const [index, input] of options.entries()) {
      if (index) await page.keyboard.press('ArrowRight');
      await input.evaluate(radio => {
        const face = radio.nextElementSibling;
        const bounds = face.getBoundingClientRect();
        const header = document.querySelector('nav').getBoundingClientRect();
        const style = getComputedStyle(face);
        const ring = parseFloat(style.outlineWidth) + parseFloat(style.outlineOffset);
        if (radio !== document.activeElement || style.outlineStyle === 'none' || ring <= 0 ||
            bounds.top - ring < header.bottom || bounds.bottom + ring > innerHeight) {
          throw Error('Missing or obscured keyboard focus: ' + radio.id);
        }
      });
    }
    await page.keyboard.press('Space');
  }
  await page.locator('.qual-go').press('Enter');
  const link = page.locator('.brief-handoff a');
  await link.waitFor({ timeout: 3000 });
  if (!(await link.evaluate(a => {
    const note = document.getElementById(a.getAttribute('aria-describedby'));
    return note?.innerText.trim() && a.href === document.querySelector('.brief-link[href^="/assess/"]').href &&
      !a.search && !a.hash;
  }))) throw Error('Expected a separate, localised regional review with no answers in the URL');
}

// Focus is the announcement for both reports. A second live region repeats
// the result, and a generic container can be read as one very long utterance.
async function checkResultAnnouncements(page) {
  async function checkReport(selector, heading) {
    const report = page.locator(selector);
    await report.waitFor({ state: 'visible', timeout: 5000 });
    await page.waitForFunction(sel => document.activeElement.matches(sel), selector, { timeout: 3000 });
    await report.evaluate((element, heading) => {
      if (document.activeElement !== element || element.getAttribute('role') !== 'region' ||
          element.closest('[aria-live], [role=status]') || element.querySelector('[aria-live], [role=status]')) {
        throw Error('Expected a single focused result region');
      }
      const references = attribute => (element.getAttribute(attribute) || '').split(/\s+/)
        .map(id => document.getElementById(id));
      const label = references('aria-labelledby');
      const description = references('aria-describedby');
      if (!label.includes(element.querySelector(heading)) ||
          ![...label, ...description].every(node => node && element.contains(node) &&
            node.textContent.trim() && node.getClientRects().length)) {
        throw Error('Missing result heading or description');
      }
    }, heading);
  }

  await page.locator('#questionContainer h1:focus').waitFor({ timeout: 3000 });
  const completed = () => page.locator('#progressWrap').getAttribute('aria-valuenow');
  if (await completed() !== '0') throw Error('Progress must start at zero');
  await page.locator('.ans-btn').first().press('Space');
  if (await completed() !== '8') throw Error('Expected one of thirteen EU answers');
  await page.locator('#earlyExit button').press('Enter');
  await checkReport('#tierResult .result-tier', 'h1');
  const suggestion = page.locator('.review-next [data-review-answer="is_ai_system"]');
  await suggestion.press('Enter');
  await page.locator('#q-is_ai_system-text:focus').waitFor({ timeout: 3000 });
  await page.locator('.ans-btn').last().press('Space');
  await page.locator('#prevBtn').press('Enter');
  await checkReport('#tierResult .result-tier', 'h1');
  // Cancelling restores the same suggestion. Confirming an unknown answer
  // must leave the scope open without repeatedly asking that question.
  await suggestion.press('Enter');
  await page.locator('#q-is_ai_system-text:focus').waitFor({ timeout: 3000 });
  if (await page.locator('.ans-btn[aria-pressed=true]').count()) throw Error('Cancelled answer leaked');
  await page.locator('.ans-btn').last().press('Space');
  await page.locator('#nextBtn').press('Enter');
  await checkReport('#tierResult .result-tier', 'h1');
  if (await suggestion.count() || await page.evaluate(() => calculateResults().result_type !== 'insufficient_information')) {
    throw Error('An uncertain scope answer was treated as decisive or asked again');
  }
  const counts = await page.locator('.answer-stats').evaluate(element =>
    element.textContent === [...element.children].map(item => item.textContent).join(' '));
  if (!counts) throw Error('Adjacent answer counts run together');
  await page.locator('#resultsSection [onclick="resetAssessment()"]').press('Enter');
  await page.locator('#jur-eu:focus').waitFor({ timeout: 3000 });
  await page.locator('.region-other button').press('Enter');
  await page.locator('#codeInput:focus').waitFor({ timeout: 3000 });
  await page.locator('#codeInput').fill('print("example")');
  await page.locator('#scanBtn').press('Space');
  await checkReport('#scanResults', 'h2');
  if (await page.locator('#scanBtn[aria-busy=true], #scanProgress[aria-live], #scanProgress:visible').count()) {
    throw Error('Stale scan progress announcement');
  }

  // A rejected replacement and a cancelled exit must retain the same result.
  await page.locator('#fileUpload').setInputFiles({
    name: 'empty.py', mimeType: 'text/plain', buffer: Buffer.alloc(0),
  });
  await page.locator('#fileName:focus').waitFor({ timeout: 3000 });
  const review = page.locator('#scanDecisionNext button');
  await review.press('Enter');
  await page.locator('#scanExit [autofocus]:focus').waitFor({ timeout: 3000 });
  if (!(await page.locator('#saveBeforeExit').isVisible())) throw Error('Missing result download');
  await page.keyboard.press('Escape');
  await page.locator('#scanDecisionNext button:focus').waitFor({ timeout: 3000 });
  if ((await page.locator('#codeInput').inputValue()) !== 'print("example")' ||
      !await page.locator('#scanResults').isVisible()) throw Error('Lost scan without consent');
  await review.press('Enter');
  await page.locator('#discardScan').press('Enter');
  await page.locator('#jur-eu:focus').waitFor({ timeout: 3000 });
  if (await page.locator('#codeInput').inputValue() || await page.locator('#scanResults').textContent()) {
    throw Error('Confirmed exit retained code or results');
  }
}

module.exports = controls;
