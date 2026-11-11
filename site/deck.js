/* Deck runtime: navegação, transições por assunto, visão geral */
(function () {
  'use strict';

  var deck     = document.getElementById('deck');
  var slides   = Array.prototype.slice.call(deck.querySelectorAll('.slide'));
  var fx       = document.getElementById('fx');
  var bar      = document.getElementById('progressBar');
  var curEl    = document.getElementById('cur');
  var totalEl  = document.getElementById('total');
  var chrome   = document.querySelector('.chrome');
  var overview = document.getElementById('overview');
  var ovGrid   = document.getElementById('overviewGrid');
  var hint     = document.getElementById('hint');

  var index = 0;
  var busy  = false;

  totalEl.textContent = slides.length;

  /* a cor da transição acompanha o fundo do slide que está chegando */
  var PALETTE = {
    slate:  ['var(--green-800)', 'var(--green-700)', 'var(--green-600)', 'var(--green)', 'var(--lime)'],
    green:  ['var(--green-800)', 'var(--green-700)', 'var(--green-600)', 'var(--green)', 'var(--lime)'],
    amber:  ['#7A4B00', '#A86600', '#D98C00', 'var(--amber)', '#FFD24D'],
    orange: ['#6B2100', '#A33200', '#D94200', 'var(--orange)', '#FF8A4D'],
    cream:  ['var(--green-800)', 'var(--green-700)', 'var(--green-600)', 'var(--green)', 'var(--cream)']
  };

  /* cada transição tem um número de peças e um instante de troca */
  var TR = {
    push:   { parts: 0,  swap: 170, total: 420 },
    panels: { parts: 6,  swap: 335, total: 760 },
    bars:   { parts: 14, swap: 360, total: 820 },
    rows:   { parts: 5,  swap: 320, total: 740 },
    expand: { parts: 1,  swap: 365, total: 820 }
  };

  function buildFx(name, forward, bg) {
    var cfg = TR[name];
    var COLORS = PALETTE[bg] || PALETTE.slate;
    fx.className = 'fx fx--' + name;
    fx.innerHTML = '';
    if (!cfg.parts) { fx.className = 'fx'; return; }

    var n = cfg.parts;
    for (var i = 0; i < n; i++) {
      var el = document.createElement('i');
      var pct = 100 / n;

      if (name === 'panels' || name === 'bars') {
        el.style.left = (i * pct) + '%';
        el.style.width = (pct + 0.3) + '%';
      } else if (name === 'rows') {
        el.style.top = (i * pct) + '%';
        el.style.height = (pct + 0.3) + '%';
      }

      el.style.background = COLORS[i % COLORS.length];
      var order = forward ? i : (n - 1 - i);
      el.style.animationDelay = (order * (name === 'bars' ? 0.028 : 0.05)) + 's';
      fx.appendChild(el);
    }
  }

  function go(n, instant) {
    n = Math.max(0, Math.min(slides.length - 1, n));
    if (busy && !instant) return;
    if (n === index && slides[n].classList.contains('is-active')) return;

    var forward = n >= index;
    var name = slides[n].dataset.tr || 'push';
    var cfg = TR[name] || TR.push;

    function apply() {
      slides.forEach(function (s, i) {
        s.classList.toggle('is-active', i === n);
        s.classList.toggle('is-past', i < n);
      });
      index = n;
      curEl.textContent = index + 1;
      bar.style.width = ((index + 1) / slides.length * 100) + '%';
      chrome.classList.toggle('on-light', (slides[index].dataset.bg || 'slate') !== 'slate');
      document.body.classList.toggle('sem-chrome', slides[index].dataset.chrome === 'off');
      history.replaceState(null, '', '#/' + (index + 1));
      markOverview();
    }

    if (instant) {
      busy = false;
      fx.className = 'fx';
      fx.innerHTML = '';
      deck.dataset.tr = 'none';
      apply();
      return;
    }

    busy = true;
    deck.dataset.tr = name;
    buildFx(name, forward, slides[n].dataset.bg || 'slate');
    setTimeout(apply, cfg.swap);
    setTimeout(function () { busy = false; fx.className = 'fx'; fx.innerHTML = ''; }, cfg.total);
  }

  function next() { go(index + 1); }
  function prev() { go(index - 1); }

  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var t = e.target;
    if (t && (/^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(t.tagName) || t.isContentEditable)) return;
    var k = e.key;

    if (!overview.hidden) {
      if (k === 'Escape' || k.toLowerCase() === 'o') { toggleOverview(false); e.preventDefault(); }
      return;
    }

    if (k === 'ArrowRight' || k === 'PageDown' || k === ' ' || k === 'Enter') { next(); e.preventDefault(); }
    else if (k === 'ArrowLeft' || k === 'PageUp' || k === 'Backspace') { prev(); e.preventDefault(); }
    else if (k === 'Home') { go(0); e.preventDefault(); }
    else if (k === 'End') { go(slides.length - 1); e.preventDefault(); }
    else if (k.toLowerCase() === 'o') { toggleOverview(true); e.preventDefault(); }
    else if (k.toLowerCase() === 'f') {
      if (document.fullscreenElement) document.exitFullscreen();
      else document.documentElement.requestFullscreen();
      e.preventDefault();
    }
  });

  document.getElementById('next').addEventListener('click', next);
  document.getElementById('prev').addEventListener('click', prev);

  var podium = document.getElementById('rfPodium');

  document.addEventListener('click', function (e) {
    if (!overview.hidden) return;
    if (podium && !podium.hidden) return;  // a tela dos ganhadores cuida do próprio clique
    if (e.target.closest('.chrome, .overview, .raffle, .podium, a, button, input, textarea, label')) return;
    if (e.clientX > window.innerWidth * 0.62) next();
    else if (e.clientX < window.innerWidth * 0.18) prev();
  });

  var tx = 0, ty = 0;
  document.addEventListener('touchstart', function (e) {
    tx = e.changedTouches[0].clientX; ty = e.changedTouches[0].clientY;
  }, { passive: true });
  document.addEventListener('touchend', function (e) {
    var dx = e.changedTouches[0].clientX - tx;
    var dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) { dx < 0 ? next() : prev(); }
  }, { passive: true });

  /* visão geral */
  slides.forEach(function (s, i) {
    var h = s.querySelector('h2, h1');
    var b = document.createElement('button');
    b.className = 'ov' + (s.dataset.kind === 'section' ? ' ov--section' : '');
    b.innerHTML = '<em>' + String(i + 1).padStart(2, '0') + '</em><span></span>';
    b.querySelector('span').textContent = h ? h.textContent.trim().replace(/\s+/g, ' ') : 'Slide';
    b.addEventListener('click', function () { toggleOverview(false); go(i, true); });
    ovGrid.appendChild(b);
  });

  function markOverview() {
    Array.prototype.forEach.call(ovGrid.children, function (c, i) {
      c.classList.toggle('is-current', i === index);
    });
  }
  function toggleOverview(on) {
    overview.hidden = !on;
    if (on) markOverview();
  }

  function hashIndex() {
    var n = parseInt((location.hash.match(/\d+/) || [1])[0], 10) - 1;
    return isNaN(n) ? 0 : n;
  }
  go(hashIndex(), true);
  window.addEventListener('hashchange', function () {
    if (hashIndex() !== index) go(hashIndex(), true);
  });

  setTimeout(function () { hint.classList.add('fade'); }, 5200);
})();
