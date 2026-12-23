// Local transport for both checks. No network, persistence or confidentiality.
// The check digit catches copying errors. It cannot authenticate a sender.
(function (root) {
  'use strict';

  function check(text) {
    let sum = 0;
    for (const ch of text) sum = (sum * 31 + ch.charCodeAt(0)) % 65521;
    return sum.toString(36);
  }

  // A single payload, in a single location. A region is required on new
  // regional links. Older EU queries omitted it. Never merge two vectors.
  function take(location, history, key) {
    const query = new URLSearchParams(location.search);
    const hash = new URLSearchParams(location.hash.slice(1));
    const names = ['r', 'qual'];
    if (!names.some(name => hash.has(name) || query.has(name))) return null;
    const legacy = names.some(name => query.has(name));
    const params = legacy ? query : hash;
    const regional = key === 'r';
    const region = params.get('j') || (legacy && !params.has('j') ? 'eu' : null);
    const valid = params.getAll(key).length === 1 &&
      !(legacy && location.hash || !legacy && location.search) &&
      [...params.keys()].every(name => name === key || (regional && name === 'j')) &&
      (!regional || (params.getAll('j').length <= 1 && ['eu', 'kr', 'co'].includes(region)));
    try {
      history.replaceState(null, '', location.pathname);
    } catch (_) { /* History can be disabled. Never redirect a query link. */ }
    return { code: valid ? params.get(key) : null, region, legacy };
  }

  root.RegulaLinks = { check, take };
})(typeof globalThis !== 'undefined' ? globalThis : this);
