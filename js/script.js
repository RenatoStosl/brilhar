/* ===================================================
   BRILHAR ESPAÇO INFANTIL — script.js
   =================================================== */
(function () {
  'use strict';

  /* ---------- Header: encolhe ao rolar ---------- */
  const header = document.querySelector('.site-header');
  const brandLogo = document.querySelector('.brand-logo');
  const onScroll = () => {
    const isScrolled = window.scrollY > 40;
    header.classList.toggle('scrolled', isScrolled);

    if (brandLogo) {
      const logoSrc = isScrolled ? brandLogo.dataset.logoScrolled : brandLogo.dataset.logoLight;
      if (logoSrc && brandLogo.getAttribute('src') !== logoSrc) {
        brandLogo.setAttribute('src', logoSrc);
      }
    }
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Menu mobile ---------- */
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');

  const closeMenu = () => {
    nav.classList.remove('open');
    header.classList.remove('menu-open');
    document.body.classList.remove('menu-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menu');
  };
  const openMenu = () => {
    nav.classList.add('open');
    header.classList.add('menu-open');
    document.body.classList.add('menu-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Fechar menu');
  };

  toggle.addEventListener('click', () => {
    nav.classList.contains('open') ? closeMenu() : openMenu();
  });

  // Fecha ao clicar num link
  nav.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', closeMenu);
  });
  // Fecha ao clicar fora
  document.addEventListener('click', (e) => {
    if (nav.classList.contains('open') &&
        !nav.contains(e.target) &&
        !toggle.contains(e.target)) {
      closeMenu();
    }
  });
  // Fecha com ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  /* ---------- Voltar ao topo ---------- */
  document.querySelectorAll('.to-top').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      closeMenu();
    });
  });

  /* ---------- Reveal no scroll ---------- */
  const revealEls = document.querySelectorAll('[data-reveal]');

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = parseInt(el.getAttribute('data-reveal-delay') || '0', 10);
          setTimeout(() => el.classList.add('is-visible'), delay);
          io.unobserve(el);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });

    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Nav link ativo conforme seção ---------- */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = nav.querySelectorAll('.nav-link');

  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((l) => {
            l.classList.toggle('active', l.getAttribute('href') === '#' + id);
          });
        }
      });
    }, { threshold: 0.4 });
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------- Ano no rodapé ---------- */
  const ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();
})();
