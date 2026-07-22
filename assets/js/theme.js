(function() {
  'use strict';

  const html = document.documentElement;
  const theme = localStorage.getItem('eggeec-theme') || 'light';

  function applyTheme(t) {
    html.setAttribute('data-theme', t);
    localStorage.setItem('eggeec-theme', t);
    document.querySelectorAll('.theme-toggle-icon').forEach(icon => {
      icon.textContent = t === 'dark' ? '☀️' : '🌙';
    });
  }

  applyTheme(theme);

  window.toggleTheme = function() {
    const current = html.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  };
})();
