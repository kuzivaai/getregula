/* Regula qualifier engine.
 *
 * ONE engine, THREE string tables. This file contains no user-facing prose in
 * any language: every string is read from the <script type="application/json"
 * id="qual-copy"> block in the page that loads it. That is deliberate and it is
 * the project's own rule (AGENTS.md): a copy of the
 * logic in each locale page WILL drift silently, so there is one copy of the
 * logic and the locale pages carry only what differs, which is words.
 *
 * tests/test_qualifier.py enforces the consequences of that split: the three
 * string tables must have identical key structure, the form markup must expose
 * identical question ids and option values, and no regulatory date may be
 * hand-authored in prose. Dates arrive as ISO strings, are checked against
 * scripts/omnibus.py (the repository's single source of truth for them) and are
 * rendered here, so a deadline cannot drift between languages.
 *
 * WHAT THIS DOES NOT DO, and must never be changed to do. It does not classify,
 * score, rank or determine anything. It reports which parts of the law the
 * reader's own answers point at, and which facts remain unsettled. There is no
 * tier, no percentage and no compliance state anywhere in this file, because a
 * scanner and five questions cannot establish any of them.
 */
(function () {
  'use strict';

  var QIDS = ['q1', 'q2', 'q3', 'q4', 'q5'];

  /* The stateless encoding is versioned. If the meaning of any position or any
   * value changes, bump this and add a decoder for the old version; do not
   * reinterpret an old link under new rules. */
  var ENCODING_VERSION = 'v2';
  var legacy = false;

  var form, resultBox, errorBox, copy, resetBtn;

  function byId(id) { return document.getElementById(id); }

  function answers() {
    var out = {};
    QIDS.forEach(function (q) {
      var picked = form.querySelector('input[name="' + q + '"]:checked');
      out[q] = picked ? picked.value : null;
    });
    return out;
  }

  function missing(a) {
    return QIDS.filter(function (q) { return !a[q]; });
  }

  function fmtDate(iso) {
    var parts = String(iso).split('-');
    var day = String(parseInt(parts[2], 10));
    var month = copy.months[parseInt(parts[1], 10) - 1];
    return copy.dateFormat
      .replace('{d}', day)
      .replace('{month}', month)
      .replace('{y}', parts[0]);
  }

  function fill(text) {
    return String(text).replace(/\{(\w+)\}/g, function (whole, key) {
      return Object.prototype.hasOwnProperty.call(copy.dates, key)
        ? fmtDate(copy.dates[key])
        : whole;
    });
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) { node.className = className; }
    if (text !== undefined && text !== null) { node.textContent = fill(text); }
    return node;
  }

  /* Which pointers the answers raise. Deterministic, and deliberately generous:
   * "not sure" raises a pointer rather than clearing it, because the reader who
   * does not know is the reader this page is for, and silently treating an
   * unknown as a negative would be the tool answering a question it was just
   * told nobody can answer. */
  function pointerKeys(a) {
    var euReached = (a.q1 === 'yes' || a.q1 === 'unsure');
    var usesAi = (a.q2 === 'yes' || a.q2 === 'unsure');
    var keys = [];

    if (!euReached) { keys.push('noEu'); }
    else if (a.q1 === 'unsure') { keys.push('scopeUnsure'); }
    else { keys.push('scope'); }

    if (!usesAi && !conflict(a)) {
      keys.push('noAi');
      return keys;
    }

    keys.push('definition');

    keys.push('role');

    if (a.q4 === 'yes' || a.q4 === 'unsure') { keys.push('transparency'); }
    if (a.q5 === 'yes' || a.q5 === 'unsure') { keys.push('decisions'); }
    keys.push('prohibited');
    return keys;
  }

  function conflict(a) {
    return (a.q2 === 'no' && (a.q4 === 'yes' || a.q5 === 'yes' ||
        (!legacy && ['built', 'using', 'both', 'brand'].includes(a.q3)))) ||
      (a.q3 === 'none' && [a.q2, a.q4, a.q5].includes('yes'));
  }

  function ledeKey(a) {
    if (conflict(a)) { return 'conflict'; }
    if (a.q1 === 'no') { return 'ledeNoEu'; }
    if (a.q2 === 'no') { return 'ledeNoAi'; }
    return 'ledeIn';
  }

  /* Independent human review is emphasised only where an answer names a use
   * the law treats most strictly, or where the builder cannot place it. This
   * is a routing heuristic, not evidence that the legal category applies. */
  function consultantWarranted(a) {
    return a.q5 === 'yes' || (a.q3 === 'built' && a.q5 === 'unsure');
  }

  /* Only the guides and independent review still link to English pages. */
  function markLanguage(anchor) {
    if (copy.lang !== 'en' && anchor.getAttribute('href').charAt(0) === '/') {
      anchor.setAttribute('hreflang', 'en');
    }
  }

  function buildPoint(key) {
    var p = copy.points[key];
    var item = el('li', 'qual-point');
    item.appendChild(el('h4', null, p.title));
    item.appendChild(el('p', null, p.body));
    if (p.href) {
      var a = el('a', 'qual-point-link', p.linkText);
      a.href = p.href;
      markLanguage(a);
      item.appendChild(a);
    }
    if (p.cite) { item.appendChild(el('span', 'qual-cite', p.cite)); }
    return item;
  }

  function buildRoute(key, open) {
    var r = copy.routes[key];
    var card = el('div', 'qual-route' + (open ? ' is-open' : ''));
    card.appendChild(el('h4', null, r.title));
    card.appendChild(el('p', 'qual-price', r.price));
    card.appendChild(el('p', null, r.body));
    if (r.cmd) { card.appendChild(el('code', null, r.cmd)); }
    var cta = el('a', 'qual-route-cta', r.cta);
    cta.href = r.href;
    if (key === 'consultant') { markLanguage(cta); }
    card.appendChild(cta);
    return card;
  }

  function nextQuestion(a) {
    if (conflict(a)) { return copy.asks.conflict; }
    if (a.q1 !== 'yes') { return copy.asks.scope; }
    if (a.q2 !== 'yes') { return copy.asks.ai; }
    if (a.q5 !== 'no') { return copy.asks.decision; }
    if (['unsure', 'brand', 'using'].includes(a.q3) && a.q4 !== 'yes') { return copy.asks.role; }
    return a.q4 === 'no' ? copy.asks.purpose : copy.asks.chat;
  }

  function saveNote(a) {
    var lines = ['Regula · ' + copy.audience, copy.created + ' ' + new Date().toISOString(),
      copy.resultHeading, copy.meta, copy[ledeKey(a)], legacy ? copy.legacy : '', '', copy.ask, nextQuestion(a), '', copy.intro];
    copy.questions.forEach(function (q) {
      var answer = q.options.find(function (o) { return o.value === a[q.id]; });
      lines.push(q.legend + ' ' + answer.label);
    });
    lines.push('', copy.pointsHeading);
    pointerKeys(a).forEach(function (key) {
      var point = copy.points[key];
      lines.push('', point.title, fill(point.body), point.cite || '');
      if (point.href) { lines.push(new URL(point.href, 'https://getregula.com/').href); }
    });
    lines.push('', copy.unsettledHeading);
    copy.unsettled.forEach(function (text) { lines.push(fill(text)); });
    lines.push('', copy.sources + ' 2026-12-23',
      'https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng',
      'https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng', copy.shareHint);
    var link = el('a');
    var file = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    link.href = URL.createObjectURL(file);
    link.download = 'regula-' + copy.lang + '.txt';
    link.click();
    setTimeout(function () { URL.revokeObjectURL(link.href); }, 1000);
  }

  function updateProgress() {
    var count = QIDS.length - missing(answers()).length;
    byId('brief-progress').hidden = false;
    byId('brief-count').textContent = count + ' / ' + QIDS.length + ' ' + copy.progress;
    byId('brief-meter').value = count;
  }

  function editAnswer(id) {
    resultBox.hidden = true;
    resultBox.textContent = '';
    var question = byId('qual-' + id);
    question.scrollIntoView({ block: 'start', behavior: 'instant' });
    form.querySelector('input[name="' + id + '"]:checked').focus({ preventScroll: true });
  }

  function answerList(a) {
    var details = el('details', 'brief-answers');
    details.appendChild(el('summary', null, copy.checkAnswers));
    var list = el('ol');
    copy.questions.forEach(function (q) {
      var item = el('li');
      var option = q.options.find(function (o) { return o.value === a[q.id]; });
      var jump = el('button', null);
      jump.type = 'button';
      var label = el('span', null, q.topic);
      label.appendChild(el('strong', null, option.label));
      jump.appendChild(label);
      jump.appendChild(el('span', null, copy.change));
      jump.addEventListener('click', function () { editAnswer(q.id); });
      item.appendChild(jump);
      list.appendChild(item);
    });
    details.appendChild(list);
    return details;
  }

  function render(a) {
    resultBox.textContent = '';

    var h2 = el('h2', null, copy.resultHeading);
    h2.id = 'qual-result-h';
    resultBox.appendChild(h2);
    if (legacy) { resultBox.appendChild(el('p', 'qual-nojs', copy.legacy)); }
    resultBox.setAttribute('aria-labelledby', 'qual-result-h');
    resultBox.appendChild(el('p', 'qual-lede', copy[ledeKey(a)]));

    var task = el('div', 'brief-task');
    task.appendChild(el('h3', null, copy.ask));
    task.appendChild(el('p', null, nextQuestion(a)));
    var actions = el('div', 'brief-actions');
    var download = el('button', 'brief-primary', copy.download);
    download.type = 'button';
    download.addEventListener('click', function () { saveNote(a); });
    actions.appendChild(download);
    var edit = el('button', 'qual-quiet', copy.edit);
    edit.type = 'button';
    edit.addEventListener('click', function () {
      editAnswer('q1');
    });
    actions.appendChild(edit);
    task.appendChild(actions);
    // Offer the next check beside Save and Edit as well as after the long
    // reference list. Keep this a plain link. The questions have different
    // meanings, so no answers or query parameters belong in this handoff.
    var regional = copy.routes.free;
    var handoff = el('div', 'brief-handoff');
    var link = el('a', 'brief-link', regional.title);
    link.href = regional.href;
    link.setAttribute('aria-describedby', 'regional-note');
    var explanation = el('p', null, regional.body);
    explanation.id = 'regional-note';
    handoff.appendChild(link);
    handoff.appendChild(explanation);
    task.appendChild(handoff);
    resultBox.appendChild(task);
    resultBox.appendChild(answerList(a));
    resultBox.appendChild(el('h3', null, copy.pointsHeading));
    var list = el('ul', 'qual-points');
    pointerKeys(a).forEach(function (key) { list.appendChild(buildPoint(key)); });
    resultBox.appendChild(list);

    resultBox.appendChild(el('h3', null, copy.unsettledHeading));
    var unsettled = el('ul', 'qual-unsettled');
    copy.unsettled.forEach(function (line) { unsettled.appendChild(el('li', null, line)); });
    resultBox.appendChild(unsettled);

    resultBox.appendChild(el('h3', null, copy.routesHeading));
    var warranted = consultantWarranted(a);
    /* If neither the EU nor AI scope answer is positive, show only the free
     * route and make the uncertainty explicit. */
    var outsideScopeCandidate = !conflict(a) && (a.q1 === 'no' && a.q2 === 'no');
    if (warranted) { resultBox.appendChild(el('p', 'qual-lede', copy.consultantWarranted)); }
    if (outsideScopeCandidate) { resultBox.appendChild(el('p', 'qual-lede', copy.outsideScopeNote)); }
    var routes = el('div', 'qual-routes');
    routes.appendChild(buildRoute('free', true));
    if (!outsideScopeCandidate) {
      routes.appendChild(buildRoute('paid', false));
      routes.appendChild(buildRoute('consultant', warranted));
    }
    resultBox.appendChild(routes);

    var limits = el('div', 'qual-limits');
    limits.setAttribute('role', 'note');
    copy.limits.forEach(function (line) { limits.appendChild(el('p', null, line)); });
    resultBox.appendChild(limits);

    var share = el('div', 'qual-share');
    var shareBtn = el('button', 'qual-quiet', copy.shareLabel);
    shareBtn.type = 'button';
    shareBtn.addEventListener('click', function () { copyLink(a, shareBtn); });
    share.appendChild(el('p', 'qual-share-hint', copy.shareHint));
    share.setAttribute('role', 'status');
    if (!legacy) { share.appendChild(shareBtn); }
    resultBox.appendChild(share);

    resultBox.hidden = false;
    h2.setAttribute('tabindex', '-1');
    h2.focus({ preventScroll: true });
    if (h2.scrollIntoView) { h2.scrollIntoView({ block: 'start', behavior: 'instant' }); }
  }

  function encode(a) {
    var payload = QIDS.map(function (q) { return a[q]; }).join('-');
    return ENCODING_VERSION + '.' + payload + '.' + RegulaLinks.check(payload);
  }

  function decode(raw) {
    if (!raw) { return null; }
    var bits = String(raw).split('.');
    if (bits[0] !== ENCODING_VERSION && bits[0] !== 'v1') { return null; }
    if (bits[0] === 'v1') {
      if (bits.length !== 2 || !/^(yes|no|unsure)-(yes|no|unsure)-(using|built|both|unsure)-(yes|no|unsure)-(yes|no|unsure)$/.test(bits[1])) { return null; }
    } else if (bits.length !== 3 || bits[2] !== RegulaLinks.check(bits[1])) { return null; }
    var values = bits[1].split('-');
    if (values.length !== QIDS.length) { return null; }
    var out = {};
    for (var i = 0; i < QIDS.length; i += 1) {
      var input = form.querySelector('input[name="' + QIDS[i] + '"][value="' + CSS.escape(values[i]) + '"]');
      if (!input) { return null; }
      out[QIDS[i]] = values[i];
    }
    return out;
  }

  function copyLink(a, button) {
    var url = window.location.origin + window.location.pathname + '#qual=' + encodeURIComponent(encode(a));
    var done = function () { button.textContent = fill(copy.shareDone); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(done, function () { window.prompt(fill(copy.shareLabel), url); });
    } else {
      window.prompt(fill(copy.shareLabel), url);
    }
  }

  function showError(gaps) {
    /* Nothing answered is not five mistakes, it is a page nobody has started,
     * so it gets its own message and no red marking. Marking every question at
     * once reads as an accusation and is the state a first-time reader is most
     * likely to hit. Only a partial answer set marks the specific gaps. */
    var untouched = gaps.length === QIDS.length;
    var template = untouched ? copy.errorNone
                 : (gaps.length === 1 ? copy.errorOne : copy.errorMany);
    errorBox.textContent = fill(template).replace('{n}', String(gaps.length));
    /* Set explicitly rather than assumed: reset() restyles this element to
     * carry the neutral cleared-answers notice, and a submit straight after a
     * reset would otherwise show an error in the notice's colours. */
    errorBox.className = 'qual-err';
    errorBox.hidden = false;
    QIDS.forEach(function (q) {
      var block = byId('qual-' + q);
      if (block) { block.classList.toggle('is-missing', !untouched && gaps.indexOf(q) !== -1); }
    });

    /* Show the question with the missing answer, then focus its native
     * radio without scrolling a second time. */
    var block = byId('qual-' + gaps[0]);
    if (block && block.scrollIntoView) {
      var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      block.scrollIntoView({ block: 'center', behavior: still ? 'instant' : 'smooth' });
    }
    var first = form.querySelector('input[name="' + gaps[0] + '"]');
    if (first) { first.focus({ preventScroll: true }); }
  }

  function clearError() {
    errorBox.hidden = true;
    errorBox.textContent = '';
    QIDS.forEach(function (q) {
      var block = byId('qual-' + q);
      if (block) { block.classList.remove('is-missing'); }
    });
  }

  function submit(event) {
    if (event) { event.preventDefault(); }
    var a = answers();
    var gaps = missing(a);
    if (gaps.length) {
      resultBox.hidden = true;
      showError(gaps);
      return;
    }
    clearError();
    render(a);
    if (resetBtn) { resetBtn.disabled = false; }
  }

  function clearSharedAnswers() {
    // Do not restore a previous visitor's answers on reload after an edit.
    if (!window.history) { return; }
    var url = new URL(window.location.href);
    var fragment = new URLSearchParams(url.hash.slice(1));
    if (!url.searchParams.has('qual') && !fragment.has('qual')) { return; }
    url.searchParams.delete('qual');
    if (fragment.has('qual')) {
      fragment.delete('qual');
      url.hash = fragment.toString();
    }
    try { window.history.replaceState(null, '', url); } catch (err) { /* History may be disabled. */ }
  }

  function reset() {
    clearSharedAnswers();
    form.reset();
    legacy = false;
    updateProgress();
    clearError();
    resultBox.hidden = true;
    resultBox.textContent = '';
    errorBox.textContent = fill(copy.clearedNotice);
    errorBox.hidden = false;
    errorBox.className = 'qual-nojs';
    if (resetBtn) { resetBtn.disabled = true; }
    var first = form.querySelector('input[name="q1"]');
    if (first) { first.focus(); }
  }

  function start() {
    form = byId('qual-form');
    resultBox = byId('qual-result');
    errorBox = byId('qual-error');
    resetBtn = byId('qual-reset');
    var copyNode = byId('qual-copy');
    if (!form || !resultBox || !errorBox || !copyNode) { return; }

    try { copy = JSON.parse(copyNode.textContent); }
    catch (err) { return; }

    /* The questions are server-rendered and readable without this file. Only
     * the computation is progressive enhancement, so the no-JavaScript notice
     * is removed here rather than being absent and added by script. */
    byId('qual-actions').hidden = false;
    updateProgress();
    var nojs = byId('qual-nojs');
    if (nojs) { nojs.hidden = true; }

    form.addEventListener('submit', submit);
    // WebKit can move to another radio with an arrow key without matching
    // :focus-visible. Keep the native selection and restore the visual cue.
    form.addEventListener('keydown', function (event) {
      if (event.key.startsWith('Arrow')) { form.classList.add('arrow-navigation'); }
    });
    form.addEventListener('pointerdown', function () {
      form.classList.remove('arrow-navigation');
    });
    // Some browsers leave a partly visible radio in place, clipping a wrapped
    // answer. Reveal only the nearest edge on keyboard focus. Taps stay put.
    form.addEventListener('focusin', function (event) {
      if (event.target.type === 'radio' &&
          (form.classList.contains('arrow-navigation') || event.target.matches(':focus-visible'))) {
        event.target.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
      }
    });
    if (resetBtn) {
      resetBtn.disabled = true;
      resetBtn.addEventListener('click', reset);
    }
    form.addEventListener('change', function () {
      clearSharedAnswers();
      resultBox.hidden = true;
      resultBox.textContent = '';
      updateProgress();
      clearError();
      errorBox.className = 'qual-err';
      if (resetBtn) { resetBtn.disabled = false; }
    });

    function restore() {
      var link = RegulaLinks.take(window.location, window.history, 'qual');
      if (!link) { return; }
      resultBox.hidden = true;
      resultBox.textContent = '';
      clearError();
      if (form.reset) { form.reset(); }
      var shared = decode(link.code);
      legacy = Boolean(shared && link.code.startsWith('v1.'));
      if (!shared) {
        updateProgress();
        errorBox.hidden = false;
        errorBox.textContent = copy.invalid;
        errorBox.setAttribute('tabindex', '-1');
        errorBox.focus();
        return;
      }
      QIDS.forEach(function (q) {
        var input = form.querySelector('input[name="' + q + '"][value="' + CSS.escape(shared[q]) + '"]');
        if (input) { input.checked = true; }
      });
      updateProgress();
      render(shared);
      if (resetBtn) { resetBtn.disabled = false; }
    }
    window.addEventListener('hashchange', restore);
    restore();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
}());
