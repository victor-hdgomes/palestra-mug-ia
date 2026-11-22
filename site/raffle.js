/* Sorteio ao vivo. A lista de participantes é colada na mão. */
(function () {
  'use strict';

  var namesEl = document.getElementById('rfNames');
  if (!namesEl) return;

  var qtyEl   = document.getElementById('rfQty');
  var drawEl  = document.getElementById('rfDraw');
  var clearEl = document.getElementById('rfClear');
  var resetEl = document.getElementById('rfReset');
  var showEl  = document.getElementById('rfShow');
  var countEl = document.getElementById('rfCount');
  var pastEl  = document.getElementById('rfPast');
  var hintEl  = document.getElementById('rfHint');
  var rollEl  = document.getElementById('rfRoll');
  var winEl   = document.getElementById('rfWinners');

  var KEY_DRAWN = 'mug.raffle.drawn';
  var KEY_POOL  = 'mug.raffle.pool';

  var drawn = load(KEY_DRAWN, []);
  var busy = false;

  function load(k, fallback) {
    try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? fallback : v; }
    catch (e) { return fallback; }
  }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  function hint(msg, tone) {
    if (!hintEl) return;
    hintEl.textContent = msg;
    hintEl.dataset.tone = tone || '';
  }

  /* ---------- leitura dos nomes ----------
     Uma linha, um nome. O resto é limpeza do que costuma vir junto
     quando a lista é copiada de outro lugar. */
  var RUIDO = /^(nome|name|participante|inscri|e-?mail|telefone|total|lista|#|\d+[).\-\s]*$)/i;

  function limpa(linha) {
    var s = (linha || '').replace(/ /g, ' ').trim();
    s = s.replace(/^\s*[\d]+\s*[).\-–]\s*/, '');   // numeração: "1) Fulano"
    s = s.replace(/^[-–•*]\s*/, '');               // marcador de lista
    s = s.replace(/[;,]\s*$/, '');
    s = s.replace(/\s{2,}/g, ' ');
    return s.trim();
  }

  function parseNames(texto) {
    var vistos = Object.create(null);
    var out = [];
    (texto || '').split(/\r?\n/).forEach(function (linha) {
      var n = limpa(linha);
      if (!n || n.length < 2 || n.length > 80) return;
      if (RUIDO.test(n)) return;
      var chave = n.toLowerCase();
      if (vistos[chave]) return;
      vistos[chave] = true;
      out.push(n);
    });
    return out;
  }

  function pool() {
    return parseNames(namesEl.value).filter(function (n) {
      return drawn.indexOf(n.toLowerCase()) === -1;
    });
  }

  function refresh() {
    var p = pool();
    countEl.textContent = p.length + ' na urna' + (drawn.length ? ', ' + drawn.length + ' já sorteados' : '');
    pastEl.textContent = drawn.length ? 'Já sorteados: ' + drawn.length : '';
    save(KEY_POOL, namesEl.value);
  }

  /* ---------- sorteio ---------- */
  function pick(lista, n) {
    var copia = lista.slice(), escolhidos = [];
    while (escolhidos.length < n && copia.length) {
      escolhidos.push(copia.splice(Math.floor(Math.random() * copia.length), 1)[0]);
    }
    return escolhidos;
  }

  function show(winners) {
    winEl.innerHTML = '';
    winners.forEach(function (nome, i) {
      var li = document.createElement('li');
      li.textContent = nome;
      li.style.animationDelay = (i * 0.12) + 's';
      winEl.appendChild(li);
    });
    abrirPodio(winners);
  }

  function run() {
    if (busy) return;
    var p = pool();
    if (!p.length) {
      rollEl.textContent = 'urna vazia';
      winEl.innerHTML = '';
      hint('Cole a lista de participantes antes de sortear.', 'warn');
      return;
    }
    var n = Math.max(1, Math.min(parseInt(qtyEl.value, 10) || 1, p.length));
    var winners = pick(p, n);

    busy = true;
    winEl.innerHTML = '';
    rollEl.classList.add('is-rolling');

    var t = 0;
    var timer = setInterval(function () {
      rollEl.textContent = p[Math.floor(Math.random() * p.length)];
      if (++t >= 22) {
        clearInterval(timer);
        rollEl.classList.remove('is-rolling');
        rollEl.textContent = n === 1 ? 'ganhador' : n + ' ganhadores';
        winners.forEach(function (w) { drawn.push(w.toLowerCase()); });
        save(KEY_DRAWN, drawn);
        show(winners);
        refresh();
        busy = false;
      }
    }, 70);
  }

  /* ---------- pódio: a tela da foto ---------- */
  var podium    = document.getElementById('rfPodium');
  var podNames  = document.getElementById('rfPodiumNames');
  var podKicker = document.getElementById('rfPodiumKicker');
  var confetti  = document.getElementById('rfConfetti');
  var ultimos   = [];

  var CORES = ['var(--green)', 'var(--lime)', 'var(--green-600)', 'var(--white)', 'var(--amber)'];

  function soltarConfete(qtd) {
    if (!confetti) return;
    confetti.innerHTML = '';
    for (var i = 0; i < qtd; i++) {
      var p = document.createElement('i');
      p.style.left = (Math.random() * 100) + '%';
      p.style.background = CORES[i % CORES.length];
      p.style.animationDuration = (2.6 + Math.random() * 2.4) + 's';
      p.style.animationDelay = (Math.random() * 1.4) + 's';
      p.style.transform = 'rotate(' + (Math.random() * 360) + 'deg)';
      confetti.appendChild(p);
    }
  }

  function abrirPodio(winners) {
    if (!podium || !winners || !winners.length) return;
    ultimos = winners.slice();

    podKicker.textContent = winners.length === 1 ? 'Ganhador' : 'Ganhadores';
    podNames.innerHTML = '';
    winners.forEach(function (n, i) {
      var li = document.createElement('li');
      li.textContent = n;
      li.style.animationDelay = (0.25 + i * 0.16) + 's';
      podNames.appendChild(li);
    });

    podium.classList.remove('is-1', 'is-2', 'is-3', 'is-many');
    podium.classList.add(winners.length <= 3 ? 'is-' + winners.length : 'is-many');

    podium.hidden = false;
    soltarConfete(winners.length > 3 ? 90 : 70);
  }

  function fecharPodio() {
    if (!podium) return;
    podium.hidden = true;
    if (confetti) confetti.innerHTML = '';
  }

  var podCloseEl = document.getElementById('rfPodiumClose');
  if (podCloseEl) podCloseEl.addEventListener('click', function (e) {
    e.stopPropagation();
    fecharPodio();
  });
  if (podium) {
    podium.addEventListener('click', fecharPodio);
    podium.addEventListener('contextmenu', function (e) { e.preventDefault(); fecharPodio(); });
  }
  /* qualquer tecla fecha: em tela cheia o Esc sai da tela cheia antes */
  document.addEventListener('keydown', function (e) {
    if (!podium || podium.hidden) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    e.stopPropagation();
    e.preventDefault();
    fecharPodio();
  }, true);

  /* ---------- colar em qualquer lugar do slide ---------- */
  function absorver(texto, origem) {
    if (!texto || !texto.trim()) return 0;
    var antes = pool().length;
    var atual = namesEl.value.trim();
    namesEl.value = atual ? atual + '\n' + texto : texto;
    refresh();
    var depois = pool().length;
    hint('Entraram ' + Math.max(0, depois - antes) + ' nomes' + (origem ? ' (' + origem + ')' : '') +
         '. Urna com ' + depois + '.', 'ok');
    return depois - antes;
  }

  document.addEventListener('paste', function (e) {
    var ativo = document.querySelector('.slide.is-active');
    if (!ativo || !ativo.contains(namesEl)) return;
    if (e.target === namesEl) return;
    var texto = (e.clipboardData || window.clipboardData).getData('text');
    if (!texto) return;
    e.preventDefault();
    absorver(texto, 'Ctrl+V');
  });

  /* ---------- botões ---------- */
  drawEl.addEventListener('click', run);
  namesEl.addEventListener('input', refresh);

  clearEl.addEventListener('click', function () {
    namesEl.value = '';
    winEl.innerHTML = '';
    rollEl.textContent = 'pronto';
    refresh();
    hint('Urna vazia. Cole a lista para começar.', '');
  });

  resetEl.addEventListener('click', function () {
    drawn = [];
    save(KEY_DRAWN, drawn);
    winEl.innerHTML = '';
    rollEl.textContent = 'pronto';
    refresh();
    hint('Histórico zerado. Todo mundo volta para a urna.', 'ok');
  });

  if (showEl) showEl.addEventListener('click', function () {
    if (ultimos.length) abrirPodio(ultimos);
    else hint('Sorteie primeiro, aí a tela dos ganhadores aparece.', 'warn');
  });

  /* volta o que estava digitado se a página recarregar no meio do evento */
  namesEl.value = load(KEY_POOL, '');
  refresh();
})();
