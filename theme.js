(() => {
  const system = matchMedia('(prefers-color-scheme: dark)');
  function apply() {
    const choice = localStorage.getItem('theme') || 'system';
    const dark = choice === 'dark' || (choice === 'system' && system.matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.querySelector('meta[name=theme-color]').content = dark ? '#142731' : '#ffffff';
  }
  apply();
  system.addEventListener('change', apply);
  window.addEventListener('storage', apply);
  document.addEventListener('change', event => {
    if (event.target.id !== 'theme') return;
    localStorage.setItem('theme', event.target.value);
    apply();
  });
})();
