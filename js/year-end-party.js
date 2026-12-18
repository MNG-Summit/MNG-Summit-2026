// MNG Summit · Year-End Party micro page — snow, ticket modal
(function () {
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- snow ----------
  function fillSnow(container, count) {
    if (!container || reduceMotion) return;
    var frag = document.createDocumentFragment();
    for (var i = 0; i < count; i++) {
      var flake = document.createElement('span');
      flake.className = 'ye-flake';
      flake.style.left = (Math.random() * 100) + '%';
      flake.style.opacity = (0.35 + Math.random() * 0.5).toFixed(2);
      var dur = (9 + Math.random() * 14).toFixed(2);
      var delay = (-Math.random() * 20).toFixed(2);
      flake.style.animationDuration = dur + 's';
      flake.style.animationDelay = delay + 's';
      if (Math.random() < 0.2) {
        // a handful render as an actual snowflake glyph for a touch more detail
        var glyphSize = 10 + Math.random() * 8;
        flake.textContent = '❄';
        flake.style.background = 'transparent';
        flake.style.fontSize = glyphSize + 'px';
        flake.style.lineHeight = '1';
        flake.style.color = '#F5EFE4';
        flake.style.transform = 'rotate(' + Math.round(Math.random() * 60 - 30) + 'deg)';
      } else {
        var dotSize = 2 + Math.random() * 5;
        flake.style.width = dotSize + 'px';
        flake.style.height = dotSize + 'px';
      }
      frag.appendChild(flake);
    }
    container.appendChild(frag);
  }
  document.querySelectorAll('.ye-snow').forEach(function (el) {
    fillSnow(el, parseInt(el.getAttribute('data-count'), 10) || 40);
  });

  // ---------- mobile burger menu ----------
  var yeHeader = document.querySelector('.ye-header');
  var headerToggle = document.querySelector('.ye-header-toggle');
  if (yeHeader && headerToggle) {
    var closeMenu = function () {
      yeHeader.classList.remove('is-open');
      headerToggle.textContent = '≡';
      headerToggle.setAttribute('aria-expanded', 'false');
    };
    headerToggle.addEventListener('click', function () {
      var open = yeHeader.classList.toggle('is-open');
      headerToggle.textContent = open ? '×' : '≡';
      headerToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    yeHeader.querySelectorAll('.ye-nav a').forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });
  }

  // ---------- ticket modal ----------
  var overlay = document.getElementById('ye-ticket-modal');
  var openers = document.querySelectorAll('[data-ye-open-tickets]');
  var closers = overlay ? overlay.querySelectorAll('[data-ye-close-tickets]') : [];

  function openTickets(e) {
    if (e && e.preventDefault) e.preventDefault();
    if (overlay) overlay.classList.add('is-open');
  }
  function closeTickets() {
    if (overlay) overlay.classList.remove('is-open');
  }

  openers.forEach(function (el) { el.addEventListener('click', openTickets); });
  closers.forEach(function (el) { el.addEventListener('click', closeTickets); });
  if (overlay) {
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeTickets();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay && overlay.classList.contains('is-open')) closeTickets();
  });
})();
