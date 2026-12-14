(() => {
  const system = matchMedia('(prefers-color-scheme: dark)');
  const key = 'mdw-theme';
  let choice;
  try { choice = localStorage.getItem(key); } catch {}
  let button;
  function applyTheme() {
    const dark = (choice ?? (system.matches ? 'dark' : 'light')) === 'dark';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    button?.setAttribute('aria-pressed', dark);
  }
  applyTheme();
  system.addEventListener('change', applyTheme);
  document.addEventListener('DOMContentLoaded', () => {
    button = document.querySelector('.theme-switch');
    applyTheme();
    button.addEventListener('click', () => {
      choice = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(key, choice); } catch {}
      applyTheme();
    });
    button.hidden = false;
  });
})();
