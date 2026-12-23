// Contract test, not a browser test: run the actual engine against the values and
// copy of each shipped page, then capture an actual loopback HTTP request.
// No credentials, external services, submitted data or browser dependencies.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { runInNewContext } from 'node:vm';

const engine = readFileSync('site/assets/answer-link.js', 'utf8') + '\n' + readFileSync('site/assets/qualifier.js', 'utf8');
const examples = ['yes', 'yes', 'built', 'yes', 'unsure'];

// Only the DOM primitives the qualifier uses for rendering and dispatch.
function visit(html, url) {
  const controls = new Map();
  const nodes = new Map();
  let shareButton, clipboard;
  const element = () => ({
    textContent: '', hidden: false, classList: { remove() {} },
    getAttribute(key) { return this[key]; },
    setAttribute(key, value) { this[key] = value; },
    focus() {}, appendChild() {},
    addEventListener(name, callback) { this[name] = callback; },
    querySelector(selector) {
      const match = selector.match(/name="(q[1-5])"(?:\]\[value="([^"]+)")?/);
      if (!match) return null;
      if (match[2]) return controls.get(match[1] + ':' + match[2]) ?? null;
      return [...controls.values()].find(input => input.name === match[1] && input.checked) ?? null;
    },
  });
  for (const [, name, value] of html.matchAll(/name="(q[1-5])" value="([^"]+)"/g)) {
    controls.set(name + ':' + value, { name, value, checked: false });
  }
  const document = {
    readyState: 'complete',
    getElementById(id) {
      if (!nodes.has(id)) {
        const node = element();
        if (id === 'qual-copy') node.textContent = html.match(/id="qual-copy">([\s\S]*?)<\/script>/)[1];
        if (id === 'qual-result') node.hidden = true;
        nodes.set(id, node);
      }
      return nodes.get(id);
    },
    createElement(tag) {
      const node = element();
      if (tag === 'button') shareButton = node;
      return node;
    },
  };
  runInNewContext(engine, {
    document, window: { location: new URL(url), addEventListener() {} }, URLSearchParams, CSS: { escape: value => value },
    navigator: { clipboard: { async writeText(value) { clipboard = value; } } },
  });
  return {
    restored: () => [...controls.values()].filter(input => input.checked).map(input => input.value),
    hasResult: () => document.getElementById('qual-result').hidden === false,
    edit() { document.getElementById("qual-form").change(); },
    share() {
      examples.forEach((value, i) => { controls.get('q' + (i + 1) + ':' + value).checked = true; });
      document.getElementById('qual-form').submit({ preventDefault() {} });
      shareButton.click();
      return clipboard;
    },
  };
}

const requests = [];
const server = createServer((request, response) => { requests.push(request.url); response.end('OK'); });
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
try {
  for (const page of ['site/index.html', 'site/locales/de.html', 'site/locales/pt-br.html']) {
    const html = readFileSync(page, 'utf8');
    const endpoint = 'http://127.0.0.1:' + server.address().port + '/' + page.replace(/^site\//, '');
    const link = visit(html, endpoint).share();
    const target = new URL(link);
    assert.equal(target.origin + target.pathname, endpoint);
    assert.equal(target.search, '', 'generated link must not put answers in the query');
    requests.length = 0;
    await (await fetch(link)).text();
    assert.deepEqual(requests, [target.pathname], 'HTTP receiver must see only the path');
    for (const validLink of [link, link.replace('#qual=', '?qual=')]) {
      const reader = visit(html, validLink);
      assert(reader.hasResult());
      assert.deepEqual(reader.restored(), examples);
      reader.edit();
      assert(!reader.hasResult(), "Editing answers must hide the old result");
    }
    const old = 'v1.' + examples.join('-');
    for (const sep of ['?', '#']) {
      const reader = visit(html, endpoint + sep + 'qual=' + old);
      assert(reader.hasResult());
      assert.deepEqual(reader.restored(), examples);
    }
    for (const bad of [link + '.extra', link.replace('-built-', '-using-'),
      link + '&qual=' + old, endpoint + '?qual=' + old + '#qual=' + old,
      endpoint + '#qual=v1.yes-yes-brand-yes-no', endpoint + '#qual=v1.yes-no']) {
      assert(!visit(html, bad).hasResult(), 'reject ambiguous or incompatible link');
    }
    const empty = visit(html, endpoint); assert(!empty.hasResult()); assert.deepEqual(empty.restored(), []);
    console.log(page + ': new link stays out of HTTP; new and legacy links restore choices.');
  }

  // Exercise copyShareLink itself, including the deployed positional order,
  // rather than testing a reimplementation of the URL builder.
  for (const page of ['index', 'de', 'pt-br']) {
    const html = readFileSync('site/assess/' + page + '.html', 'utf8');
    assert.match(html, /<meta name="referrer" content="no-referrer">/);
    assert.ok(html.includes('id="heroSection" hidden'), 'delay controls until handlers are installed');
    assert.ok(html.includes('id="assessFallback"'), 'keep static alternatives while loading');
    assert.ok(html.includes('id="shareNotice"'));
    assert.ok(html.indexOf('id="shareNotice"') < html.indexOf('onclick="copyShareLink()"'));
    assert.ok(!html.includes('review-feedback'));
    for (const j of ['eu', 'kr', 'co']) {
      const endpoint = 'http://127.0.0.1:' + server.address().port + '/assess/' + page + '.html';
      const location = new URL(endpoint + '?j=' + j);
      let link;
      const nodes = new Map();
      const timers = [];
      const capture = {};
      const document = {
        addEventListener(type, listener, capturing) { if (capturing) capture[type] = listener; },
        querySelectorAll() { return []; },
        getElementById(id) {
          if (!nodes.has(id)) {
            nodes.set(id, { style: {}, classList: { add() {}, remove() {} },
              isConnected: true, getClientRects() { return [{}]; },
              setAttribute() {}, removeAttribute() {}, focus() { document.activeElement = this; }, select() {} });
          }
          return nodes.get(id);
        },
      };
      const context = {
        URLSearchParams, document, location, addEventListener() {},
        requestAnimationFrame(callback) { callback(); },
        setTimeout(callback) { timers.push(callback); },
        navigator: { clipboard: { async writeText(url) { link = url; } } },
        history: { replaceState(_, unused, url) { location.href = new URL(url, location).href; } },
      };
      context.window = context;
      for (const file of ['assets/answer-link', 'assess/decision-model', 'assess/decision-kernel',
        'assess/decision-adapters', 'assess/review-context', 'assess/decision-ui', 'assess/assess-flow']) {
        runInNewContext(readFileSync('site/' + file + '.js', 'utf8'), context);
      }
      const config = html.slice(html.indexOf('const JURISDICTION_INFO'), html.indexOf('RegulaAssessFlow.install('));
      const questions = runInNewContext(config + '\n({eu: QUESTIONS, kr: QUESTIONS_KR, co: QUESTIONS_CO})', context);
      const first = questions[j][0].id;
      const options = {
        questions, jurisdictionInfo: { eu: {}, kr: {}, co: {} },
        scopeQuestionId: { [j]: first },
        copy: { jurisdictionMeta: () => '', earlyExit: {}, copied: 'OK' },
      };
      context.RegulaAssessFlow.install(options);
      context.answer('unsure', { parentElement: { querySelectorAll: () => [] }, setAttribute() {} });
      await context.copyShareLink();
      const target = new URL(link);
      assert.equal(target.search, '');
      assert.equal(target.origin + target.pathname, endpoint);
      assert.equal(nodes.get('shareUrl').value, link);
      requests.length = 0;
      await (await fetch(link)).text();
      assert.deepEqual(requests, [target.pathname]);
      const parsed = context.RegulaLinks.take(target, context.history, 'r');
      assert.equal(parsed.region, j);
      assert.equal(location.href, endpoint);
      const restored = context.RegulaDecisionAdapters.decodeAnswers(j, parsed.code, questions[j]);
      assert.deepEqual({ ...restored }, { [first]: 'unsure' });
      context.resetAssessment();
      assert.equal(nodes.get('shareUrl').value, '');
      timers.splice(0).forEach(callback => callback());
      assert.equal(document.activeElement, nodes.get('jur-eu'), 'reset restores region focus');
      context.resetAssessment();
      const next = document.getElementById('jur-kr');
      next.focus();
      timers.splice(0).forEach(callback => callback());
      assert.equal(document.activeElement, next, 'delayed focus respects a subsequent choice');
      context.resetAssessment();
      capture.pointerdown({ type: 'pointerdown' });
      timers.splice(0).forEach(callback => callback());
      assert.equal(document.activeElement, next, 'focus cannot scroll a tap target out from under a finger');
      capture.click({ type: 'click', detail: 1 });
      context.resetAssessment();
      assert.equal(document.activeElement, nodes.get('jur-eu'), 'pointer navigation focuses immediately');
    }
    console.log('Regional ' + page + ': all 3 regions transmit paths only, restore omissions and reset.');
  }
} finally {
  server.close();
}
