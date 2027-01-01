(() => {
  'use strict';

  const nav = document.getElementById('nav');
  const progress = document.getElementById('scrollProgress');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const heroGlow = document.getElementById('heroGlow');
  const revealEls = document.querySelectorAll('.reveal');
  const navAnchors = [...document.querySelectorAll('.nav-links a[href^="#"]')];

  /* Scroll progress + sticky nav */
  const onScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (docHeight > 0 ? (scrollTop / docHeight) * 100 : 0) + '%';
    nav.classList.toggle('scrolled', scrollTop > 20);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Reveal on scroll */
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => revealObserver.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* Active nav highlight */
  const sections = navAnchors
    .map(a => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    const activeObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = '#' + entry.target.id;
          navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === id));
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(sec => activeObserver.observe(sec));
  }

  /* Mobile menu */
  const closeMenu = () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  };
  menuToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  /* Subtle cursor glow in hero */
  const hero = document.querySelector('.hero');
  if (hero && heroGlow && window.matchMedia('(pointer: fine)').matches) {
    hero.addEventListener('mousemove', e => {
      const r = hero.getBoundingClientRect();
      heroGlow.style.left = (e.clientX - r.left) + 'px';
      heroGlow.style.top = (e.clientY - r.top) + 'px';
    });
  }

  /* Contact placeholders: prevent empty navigation until real links are added */
  document.querySelectorAll('.contact-card.is-placeholder').forEach(card => {
    card.addEventListener('click', e => e.preventDefault());
  });
})();
