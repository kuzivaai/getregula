// Copy only the selectable value shown next to the button.
(() => {
  const messages = {
    en: ['Copied.', 'Could not copy. Select the displayed text and copy it manually.'],
    de: ['Kopiert.', 'Kopieren fehlgeschlagen. Markieren Sie den angezeigten Text und kopieren Sie ihn manuell.'],
    'pt-BR': ['Copiado.', 'Não foi possível copiar. Selecione o texto exibido e copie manualmente.'],
  };
  const [success, fallback] = messages[document.documentElement.lang] || messages.en;

  for (const block of document.querySelectorAll('.copy-block')) {
    const source = block.querySelector('code');
    const button = block.querySelector('button');
    const status = block.querySelector('[role="status"]');
    button.hidden = false;
    button.addEventListener('click', async () => {
      if (button.hasAttribute('aria-disabled')) return;
      button.setAttribute('aria-disabled', 'true');
      status.textContent = '';
      try {
        await navigator.clipboard.writeText(source.textContent);
        status.textContent = success;
      } catch {
        status.textContent = fallback;
        if (document.activeElement === button) window.getSelection()?.selectAllChildren(source);
      } finally {
        button.removeAttribute('aria-disabled');
        // Tab can leave the button at the viewport edge with the message below it.
        // If permission was delayed, respect the reader's new position.
        const rect = button.getBoundingClientRect();
        if (document.activeElement === button && rect.top < innerHeight && rect.bottom > 0) {
          block.scrollIntoView({ block: 'nearest', behavior: 'instant' });
        }
      }
    });
  }
})();
