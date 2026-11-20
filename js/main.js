/* JavaScript mínimo para Nido'z 3D (sin cookies ni analítica) */
(function () {
  'use strict';

  // 1. Año automático en el pie de página
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Enlaces de WhatsApp desde /js/config.js (en toda la web y los 4 idiomas)
  var cfg = window.NIDOZ_CONFIG || {};
  if (cfg.WHATSAPP_NUMBER) {
    document.querySelectorAll('[data-wa-link]').forEach(function (link) {
      var msg = link.getAttribute('data-wa-text') || '';
      var url = 'https://wa.me/' + encodeURIComponent(cfg.WHATSAPP_NUMBER);
      if (msg) {
        url += '?text=' + encodeURIComponent(msg);
      }
      link.setAttribute('href', url);
    });
  }

  if (cfg.WHATSAPP_DISPLAY) {
    document.querySelectorAll('[data-wa-display]').forEach(function (el) {
      el.textContent = cfg.WHATSAPP_DISPLAY;
    });
  }

  // 3. Menú móvil accesible
  var menuToggle = document.querySelector('.menu-toggle');
  var siteNav = document.getElementById('site-nav');

  if (menuToggle && siteNav) {
    var closeMenu = function () {
      siteNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    };

    menuToggle.addEventListener('click', function () {
      var isOpen = siteNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    siteNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && siteNav.classList.contains('is-open')) {
        closeMenu();
        menuToggle.focus();
      }
    });
  }
})();
