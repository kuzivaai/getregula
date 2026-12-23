// Inspect interaction states absent from the initial axe snapshot. This is
// deliberately limited to controls on solid surfaces. Fail explicitly if the
// palette starts using images, transparency or other unsupported backgrounds.
async function controls(page) {
  await page.keyboard.press('Tab');
  return page.evaluate(() => {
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
}

module.exports = controls;
