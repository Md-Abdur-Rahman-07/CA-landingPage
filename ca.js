// Curio Atelier: hero dots, mobile menu, current-section highlight and the showcase form (nothing is sent).
(function () {
  'use strict';

  // Hero: keep the custom dots in step with the background carousel
  var hero = document.getElementById('heroSlides');
  var dots = [].slice.call(document.querySelectorAll('.ca-hero-dots button'));
  if (hero) hero.addEventListener('slide.bs.carousel', function (e) {
    dots.forEach(function (d, i) { d.classList.toggle('active', i === e.to); d.toggleAttribute('aria-current', i === e.to); });
  });

  // Close the mobile menu after choosing a link
  var menu = document.getElementById('navbarSupportedContent');
  document.querySelectorAll('#navbarSupportedContent a').forEach(function (a) {
    a.addEventListener('click', function () {
      if (menu.classList.contains('show') && window.bootstrap) bootstrap.Collapse.getOrCreateInstance(menu).hide();
    });
  });

  // Highlight the nav link for the section in view
  var links = [].slice.call(document.querySelectorAll('#head2 .nav-link'));
  var targets = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  function spy() {
    var cur = -1;
    targets.forEach(function (t, i) { if (t && t.getBoundingClientRect().top < 140) cur = i; });
    links.forEach(function (a, i) { a.classList.toggle('is-current', i === cur); });
  }
  document.addEventListener('scroll', spy, { passive: true });
  spy();

  // Showcase form
  document.querySelectorAll('form[data-demo]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      form.reset();
      var note = form.querySelector('.ca-form-note');
      if (note) note.textContent = 'Thank you! This is a showcase website, so nothing was sent.';
    });
  });
})();
