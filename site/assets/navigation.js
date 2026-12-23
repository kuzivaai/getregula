// The same links stay in the navigation landmark at every width. Collapsing
// them is an enhancement, so a page without JavaScript still has navigation.
(() => {
  const nav = document.querySelector('nav#nav');
  const toggle = nav?.querySelector('.nav-toggle');
  const links = nav?.querySelector('#nav-menu');
  const first = links?.querySelector('a');
  if (!toggle || !first) return;

  const expanded = () => toggle.getAttribute('aria-expanded') === 'true';
  function close() {
    toggle.setAttribute('aria-expanded', 'false');
  }

  toggle.addEventListener('click', () => {
    if (expanded()) {
      close();
    } else {
      toggle.setAttribute('aria-expanded', 'true');
      first.focus();
    }
  });
  nav.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !expanded()) return;
    event.preventDefault();
    close();
    toggle.focus();
  });
  document.addEventListener('click', event => {
    if (expanded() && !nav.contains(event.target)) close();
  });

  // Reset the disclosure when rotation or zoom restores the desktop links.
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(() => {
      if (expanded() && !toggle.getClientRects().length) close();
    }).observe(toggle);
  }
  if (links.contains(document.activeElement)) toggle.setAttribute('aria-expanded', 'true');
  toggle.hidden = false;
})();
