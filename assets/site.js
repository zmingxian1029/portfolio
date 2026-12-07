(function () {
  'use strict';

  var nav = document.querySelector('.nav');
  var navToggle = document.querySelector('.nav-toggle');
  var navLabel = document.querySelector('.nav-toggle-label');
  var navLinks = document.querySelectorAll('.nav-links a');

  function closeMenu() {
    if (!nav || !navToggle) return;
    nav.classList.remove('is-open');
    document.body.classList.remove('menu-open');
    navToggle.setAttribute('aria-expanded', 'false');
    if (navLabel) navLabel.textContent = 'Menu';
  }

  if (navToggle) {
    navToggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      document.body.classList.toggle('menu-open', open);
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (navLabel) navLabel.textContent = open ? 'Close' : 'Menu';
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeMenu();
  });

  function setNavState() {
    if (nav) nav.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  setNavState();
  window.addEventListener('scroll', setNavState, { passive: true });

  var sectionLinks = [];
  navLinks.forEach(function (link) {
    var target = document.querySelector(link.getAttribute('href'));
    if (target) sectionLinks.push({ link: link, target: target });
  });

  function updateActiveSection() {
    if (!sectionLinks.length) return;
    var probe = window.scrollY + window.innerHeight * 0.42;
    var current = sectionLinks[0];
    sectionLinks.forEach(function (item) {
      if (item.target.offsetTop <= probe) current = item;
    });
    sectionLinks.forEach(function (item) {
      item.link.classList.toggle('is-active', item === current);
    });
  }
  updateActiveSection();
  window.addEventListener('resize', updateActiveSection);
  window.addEventListener('scroll', updateActiveSection, { passive: true });

  var revealItems = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  revealItems.forEach(function (item) {
    item.classList.add('reveal-pending');
    var siblings = item.parentElement ? item.parentElement.querySelectorAll(':scope > .reveal') : [];
    var index = Array.prototype.indexOf.call(siblings, item);
    if (index > 0) item.style.setProperty('--delay', Math.min(index, 4) * 45 + 'ms');
  });

  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    revealItems.forEach(function (item) { revealObserver.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add('is-visible'); });
  }

  var dialog = document.getElementById('lightbox');
  var dialogImage = document.getElementById('lightbox-img');
  if (dialog && dialogImage) {
    document.querySelectorAll('[data-zoom]').forEach(function (link) {
      link.addEventListener('click', function (event) {
        if (typeof dialog.showModal !== 'function') return;
        event.preventDefault();
        var thumb = link.querySelector('img');
        dialogImage.src = link.getAttribute('href');
        dialogImage.alt = thumb ? thumb.alt : '';
        dialog.showModal();
      });
    });

    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) dialog.close();
    });

    var closeButton = dialog.querySelector('.lb-close');
    if (closeButton) closeButton.addEventListener('click', function () { dialog.close(); });
  }
})();
