/* Sangil Kim — academic homepage: mobile menu + publication search/filter.
   The site works without JavaScript; this file only adds conveniences. */
(function () {
  'use strict';

  /* ---- mobile menu ---- */
  var burger = document.querySelector('.nav-burger');
  var nav = document.getElementById('site-nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  /* ---- publications: year index, type filter, search ---- */
  var tools = document.getElementById('pub-tools');
  if (!tools) return;

  var TYPES = [
    ['all', 'All'],
    ['J', 'International journals'],
    ['D', 'Domestic journals'],
    ['C', 'Proceedings & chapters'],
    ['P', 'Preprints']
  ];
  var pubs = Array.prototype.slice.call(document.querySelectorAll('li.pub'));
  var sections = Array.prototype.slice.call(document.querySelectorAll('main h2[id]')).filter(function (h) {
    var ul = h.nextElementSibling;
    return ul && ul.classList.contains('pubs');
  });
  var state = { type: 'all', q: '' };

  // year index
  var years = document.createElement('p');
  years.className = 'year-index';
  var yl = document.createElement('span');
  yl.textContent = 'Jump to: ';
  years.appendChild(yl);
  Array.prototype.slice.call(document.querySelectorAll('main h2[id]')).forEach(function (h) {
    var a = document.createElement('a');
    a.href = '#' + h.id;
    a.textContent = /^y\d{4}$/.test(h.id) ? h.id.slice(1) : (h.id === 'preprints' ? 'Preprints' : h.textContent);
    years.appendChild(a);
  });

  // type buttons
  var group = document.createElement('div');
  group.className = 'filter-group';
  group.setAttribute('role', 'group');
  group.setAttribute('aria-label', 'Filter by publication type');
  TYPES.forEach(function (t) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'filter-btn';
    b.textContent = t[1];
    b.setAttribute('aria-pressed', t[0] === 'all' ? 'true' : 'false');
    b.addEventListener('click', function () {
      state.type = t[0];
      Array.prototype.forEach.call(group.children, function (x) { x.setAttribute('aria-pressed', 'false'); });
      b.setAttribute('aria-pressed', 'true');
      apply();
    });
    group.appendChild(b);
  });

  // search box
  var label = document.createElement('label');
  label.className = 'pub-search';
  var span = document.createElement('span');
  span.textContent = 'Search';
  var input = document.createElement('input');
  input.type = 'search';
  input.placeholder = 'title, author, journal, year';
  input.addEventListener('input', function () { state.q = input.value.trim().toLowerCase(); apply(); });
  label.appendChild(span);
  label.appendChild(input);

  var status = document.createElement('p');
  status.className = 'pub-status';
  status.setAttribute('aria-live', 'polite');

  tools.appendChild(group);
  tools.appendChild(label);
  tools.appendChild(status);
  tools.appendChild(years);

  function apply() {
    var shown = 0;
    pubs.forEach(function (li) {
      var okType = state.type === 'all' || li.id.charAt(0) === state.type;
      var okText = !state.q || li.textContent.toLowerCase().indexOf(state.q) !== -1;
      var ok = okType && okText;
      li.hidden = !ok;
      if (ok) shown++;
    });
    sections.forEach(function (h) {
      var ul = h.nextElementSibling;
      var any = ul.querySelector('li.pub:not([hidden])');
      h.hidden = !any;
      ul.hidden = !any;
    });
    var filtered = state.type !== 'all' || state.q;
    status.textContent = filtered ? (shown + ' of ' + pubs.length + ' entries shown') : '';
  }
})();
