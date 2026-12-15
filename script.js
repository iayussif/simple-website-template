(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#site-nav');
  const themeButton = document.querySelector('.theme-toggle');
  const year = document.querySelector('#year');
  year.textContent = String(new Date().getFullYear());
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));
  const setTheme = dark => {
    document.body.classList.toggle('dark', dark);
    themeButton.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    themeButton.textContent = dark ? '☀' : '◐';
  };
  let savedTheme;
  try { savedTheme = localStorage.getItem('iy-theme'); } catch (_) {}
  setTheme(savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches));
  themeButton.addEventListener('click', () => {
    const dark = !document.body.classList.contains('dark');
    setTheme(dark);
    try { localStorage.setItem('iy-theme', dark ? 'dark' : 'light'); } catch (_) {}
  });
})();
