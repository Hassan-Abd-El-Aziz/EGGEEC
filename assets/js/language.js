(function() {
  'use strict';

  const html = document.documentElement;
  const savedLang = localStorage.getItem('eggeec-lang') || 'ar';
  let currentLang = savedLang;

  function setDir(lang) {
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    html.setAttribute('lang', lang);
  }

  function updateTexts(lang) {
    document.querySelectorAll('[data-ar][data-en]').forEach(function(el) {
      var text = lang === 'ar' ? el.getAttribute('data-ar') : el.getAttribute('data-en');
      if (text) el.textContent = text;
    });

    document.querySelectorAll('.lang-ar').forEach(function(el) {
      el.style.display = lang === 'ar' ? '' : 'none';
    });
    document.querySelectorAll('.lang-en').forEach(function(el) {
      el.style.display = lang === 'en' ? '' : 'none';
    });

    document.querySelectorAll('.lang-toggle').forEach(function(btn) {
      btn.textContent = lang === 'ar' ? 'EN' : 'عربي';
    });
  }

  function applyLang(lang) {
    currentLang = lang;
    setDir(lang);
    updateTexts(lang);
    localStorage.setItem('eggeec-lang', lang);
  }

  function toggleLang() {
    var next = currentLang === 'ar' ? 'en' : 'ar';
    applyLang(next);
  }

  applyLang(savedLang);

  window.switchLang = toggleLang;
  window.EGGEEC = {
    toggleLang: toggleLang,
    getLang: function() { return currentLang; },
    applyLang: applyLang
  };
})();
