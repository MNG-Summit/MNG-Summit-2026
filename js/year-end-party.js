// MNG Summit · Year-End Party micro page — snow, tarot, ticket modal, tier swap
(function () {
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- snow ----------
  function fillSnow(container, count) {
    if (!container || reduceMotion) return;
    var frag = document.createDocumentFragment();
    for (var i = 0; i < count; i++) {
      var size = 2 + Math.random() * 5;
      var flake = document.createElement('span');
      flake.className = 'ye-flake';
      flake.style.left = (Math.random() * 100) + '%';
      flake.style.width = size + 'px';
      flake.style.height = size + 'px';
      flake.style.opacity = (0.35 + Math.random() * 0.5).toFixed(2);
      var dur = (9 + Math.random() * 14).toFixed(2);
      var delay = (-Math.random() * 20).toFixed(2);
      flake.style.animationDuration = dur + 's';
      flake.style.animationDelay = delay + 's';
      frag.appendChild(flake);
    }
    container.appendChild(frag);
  }
  document.querySelectorAll('.ye-snow').forEach(function (el) {
    fillSnow(el, parseInt(el.getAttribute('data-count'), 10) || 40);
  });

  // ---------- tarot ----------
  var FORTUNES = [
    'A raise, and someone finally says your name right.',
    'More buuz, fewer deadlines.',
    'Someone you meet tonight becomes your 2027 roommate.',
    'You go home for Tsagaan Sar. Your aunt says you look thin.',
    'You win the raffle. Statistically, maybe.',
    'A new city, a new job, the same group chat.',
    'You finally learn to cook khuushuur like mom.',
    'Your LinkedIn post goes viral. In Ulaanbaatar.'
  ];
  var SYMBOLS = ['✶', '☾', '❄']; // ✶ ☾ ❄

  function shuffleFortunes() {
    return FORTUNES.slice().sort(function () { return Math.random() - 0.5; }).slice(0, 3);
  }

  var tarotCards = Array.prototype.slice.call(document.querySelectorAll('.ye-tarot-card'));
  var deck = shuffleFortunes();

  function paintCard(card, i) {
    var top = card.querySelector('.ye-tarot-card-top');
    var text = card.querySelector('.ye-tarot-card-text');
    var flipped = card.classList.contains('is-flipped');
    top.textContent = flipped ? 'Your 2027' : SYMBOLS[i];
    text.textContent = flipped ? deck[i] : 'tap to reveal';
  }

  tarotCards.forEach(function (card, i) {
    paintCard(card, i);
    card.addEventListener('click', function () {
      card.classList.toggle('is-flipped');
      paintCard(card, i);
    });
  });

  var shuffleBtn = document.querySelector('.ye-shuffle');
  if (shuffleBtn) {
    shuffleBtn.addEventListener('click', function () {
      deck = shuffleFortunes();
      tarotCards.forEach(function (card, i) {
        card.classList.remove('is-flipped');
        paintCard(card, i);
      });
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

  // ---------- ticket tier swap on Dec 19, 2026 ----------
  var SWAP_AT = new Date('2026-12-19T00:00:00-05:00').getTime();
  if (Date.now() >= SWAP_AT) {
    var active = document.querySelector('.ye-ticket--active');
    var locked = document.querySelector('.ye-ticket--locked');
    if (active && locked) {
      var activeCol = active.closest('.ye-ticket-col');
      var lockedCol = locked.closest('.ye-ticket-col');
      if (activeCol) activeCol.outerHTML = '<div class="ye-ticket-col ye-ticket-col--locked">'
        + '<div class="ye-ticket ye-ticket--locked"><span class="ye-ticket-roman">I</span>'
        + '<div class="ye-ticket-mid"><span class="ye-ticket-icon ye-ticket-icon--sun" style="color:#6F87A8;">☀</span>'
        + '<span class="ye-ticket-note ye-ticket-note--locked">sold out</span></div>'
        + '<span class="ye-ticket-label">Come on</span></div>'
        + '<div class="ye-ticket-caption"><span class="ye-ticket-caption-main ye-ticket-caption-main--mist">Early bird is gone.</span>'
        + '<span class="ye-ticket-caption-sub ye-ticket-caption-sub--muted">Closed Dec 18</span></div></div>';
      if (lockedCol) lockedCol.outerHTML = '<div class="ye-ticket-col">'
        + '<a href="#rsvp" data-ye-open-tickets class="ye-ticket ye-ticket--active">'
        + '<span class="ye-ticket-roman">II</span>'
        + '<div class="ye-ticket-mid"><span class="ye-ticket-icon ye-ticket-icon--moon">☾</span>'
        + '<span class="ye-ticket-price">$111.11</span></div>'
        + '<span class="ye-ticket-label">It’s not procrastination</span></a>'
        + '<div class="ye-ticket-caption"><span class="ye-ticket-caption-main ye-ticket-caption-main--light">You waited. The universe delivered. Welcome!</span>'
        + '<span class="ye-ticket-caption-sub">On sale now</span></div>'
        + '<a href="#rsvp" data-ye-open-tickets class="ye-ticket-cta">Get a spot →</a></div>';
      // re-wire the newly-inserted opener
      document.querySelectorAll('[data-ye-open-tickets]').forEach(function (el) {
        el.addEventListener('click', openTickets);
      });
    }
  }
})();
