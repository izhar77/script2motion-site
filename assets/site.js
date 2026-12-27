// Script2Motion website: mobile menu, style filter, screenshot arrows. No tracking.
(function () {
  'use strict';

  // Mobile menu
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  if (btn && nav) {
    var setOpen = function (open) {
      nav.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    btn.addEventListener('click', function () { setOpen(!nav.classList.contains('open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  }

  // Style filter
  var tabs = document.querySelectorAll('.looks-tabs [data-filter]');
  var looks = document.querySelectorAll('.looks li');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var f = tab.getAttribute('data-filter');
      tabs.forEach(function (t) { t.setAttribute('aria-selected', String(t === tab)); });
      looks.forEach(function (li) { li.hidden = f !== 'all' && li.getAttribute('data-kind') !== f; });
    });
  });

  // Screenshot arrows
  var list = document.getElementById('shots-list');
  document.querySelectorAll('.shots-nav [data-dir]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!list) return;
      var step = (list.firstElementChild ? list.firstElementChild.getBoundingClientRect().width : 270) + 18;
      list.scrollBy({ left: Number(b.getAttribute('data-dir')) * step, behavior: 'smooth' });
    });
  });

  // Footer year
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
})();
