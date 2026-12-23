// The same links stay in the navigation landmark at every width. Collapsing
// them is an enhancement, so a page without JavaScript still has navigation.
(() => {
  const nav = document.querySelector('nav#nav');
  const toggle = nav?.querySelector('.nav-toggle');
  const links = nav?.querySelector('#nav-menu');
  if (!toggle || !links?.querySelector('a')) return;

  const expanded = () => toggle.getAttribute('aria-expanded') === 'true';
  function close() {
    toggle.setAttribute('aria-expanded', 'false');
  }

  toggle.addEventListener('click', () => {
    // Keep focus on the disclosure so the expanded state is announced
    // before Tab reaches the first link, including with Orca on Firefox.
    toggle.focus();
    if (expanded()) {
      close();
    } else {
      toggle.setAttribute('aria-expanded', 'true');
      // An open menu is in normal flow, even if the bar was sticky.
      toggle.scrollIntoView({ block: 'nearest', behavior: 'instant' });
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

  // Preserve a focused desktop link when zoom or rotation narrows the page.
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(() => {
      if (!toggle.getClientRects().length) {
        if (expanded()) close();
      } else if (links.contains(document.activeElement)) {
        toggle.setAttribute('aria-expanded', 'true');
      }
    }).observe(toggle);
  }
  if (links.contains(document.activeElement)) toggle.setAttribute('aria-expanded', 'true');
  toggle.hidden = false;
})();
