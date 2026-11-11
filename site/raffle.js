/* Sorteio ao vivo. Funciona sem internet: os nomes vêm de texto colado. */
(function () {
  'use strict';

  var urlEl   = document.getElementById('rfUrl');
  var namesEl = document.getElementById('rfNames');
  var qtyEl   = document.getElementById('rfQty');
  var drawEl  = document.getElementById('rfDraw');
  var clearEl = document.getElementById('rfClear');
  var resetEl = document.getElementById('rfReset');
  var countEl = document.getElementById('rfCount');
  var pastEl  = document.getElementById('rfPast');
  var rollEl  = document.getElementById('rfRoll');
  var winEl   = document.getElementById('rfWinners');

  if (!namesEl) return;

  var KEY_DRAWN = 'mug.raffle.drawn';
  var KEY_POOL  = 'mug.raffle.pool';
  var KEY_URL   = 'mug.raffle.url';

  var drawn = load(KEY_DRAWN, []);
  var busy = false;

  function load(k, fallback) {
    try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? fallback : v; }
    catch (e) { return fallback; }
  }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  /* ---------- extração de nomes ---------- */

  // linhas que o LinkedIn cola junto e que nunca são nome de gente
  var NOISE = /^(curtir|gostei|responder|reply|like|comentar|comment|ver tradução|see translation|carregar mais|load more|mais relevantes|most relevant|seguir|follow|autor|author|\d+\s*(curtida|reação|reaction|like|comentário|comment|resposta|repl)|editado|edited|\d+\s*(s|min|h|d|sem|m|a|mo|y)$|há\s|\d+\s*(semana|mês|mes|ano|dia|hora|minuto))/i;

  function cleanLine(raw) {
    var s = raw.replace(/ /g, ' ').trim();
    // tira grau de conexão e marcadores do LinkedIn
    s = s.replace(/\s*[•·|]\s*(1|2|3)(º|°|rd|nd|st|th)\+?\s*$/i, '');
    s = s.replace(/\s*\(\s*(ele|ela|elu|he|she|they)[^)]*\)\s*$/i, '');
    s = s.replace(/\s*[•·|]\s*$/, '');
    return s.trim();
  }

  // partículas que podem vir em minúscula dentro de um nome
  var PARTICLE = /^(de|da|do|dos|das|e|di|del|della|van|von|der|den|la|le|du|dos|bin|ibn|al)$/i;

  // palavras de cargo: linha de headline do LinkedIn costuma cair aqui
  var JOB = /\b(engineer|engenheir|developer|desenvolvedor|dev|analyst|analista|manager|gerente|founder|cofounder|ceo|cto|coo|cfo|designer|student|estudante|consultant|consultor|architect|arquitet|specialist|especialista|lead|head|director|diretor|intern|estagi|scrum|master|product|owner|backend|frontend|fullstack|full-stack|software|data|tech|senior|sênior|junior|júnior|pleno|freelance|recruiter|talent|coach|professor|mentor|advogad|médic|at|na|no|em|the)\b/i;

  function looksLikeName(s) {
    if (!s || s.length < 3 || s.length > 60) return false;
    if (NOISE.test(s)) return false;
    if (/[@#:;/\\<>{}[\]]|https?:/i.test(s)) return false;
    if (/\d/.test(s)) return false;
    // texto de comentário quase sempre traz pontuação
    if (/[,.!?;…"'“”‘’]/.test(s)) return false;
    if (JOB.test(s)) return false;

    var words = s.split(/\s+/);
    if (words.length < 1 || words.length > 5) return false;

    // nome vem em capitular: toda palavra começa maiúscula, fora as partículas
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      if (PARTICLE.test(w)) continue;
      if (!/^[A-ZÀ-ÖØ-Þ]/.test(w)) return false;
    }
    return /^[A-ZÀ-ÖØ-Þ]/.test(words[0]);
  }

  function parseNames(text) {
    var seen = Object.create(null);
    var out = [];
    text.split(/\r?\n/).forEach(function (raw) {
      var s = cleanLine(raw);
      if (!looksLikeName(s)) return;
      var key = s.toLowerCase();
      if (seen[key]) return;
      seen[key] = true;
      out.push(s);
    });
    return out;
  }

  function pool() {
    var all = parseNames(namesEl.value);
    var out = [];
    for (var i = 0; i < all.length; i++) {
      if (drawn.indexOf(all[i].toLowerCase()) === -1) out.push(all[i]);
    }
    return out;
  }

  function refresh() {
    var p = pool();
    countEl.textContent = p.length + ' na urna' + (drawn.length ? ', ' + drawn.length + ' já sorteados' : '');
    pastEl.textContent = drawn.length ? 'Já sorteados: ' + drawn.length : '';
    save(KEY_POOL, namesEl.value);
    save(KEY_URL, urlEl.value);
  }

  /* ---------- sorteio ---------- */

  function pick(list, n) {
    var copy = list.slice();
    var picked = [];
    while (picked.length < n && copy.length) {
      var i = Math.floor(Math.random() * copy.length);
      picked.push(copy.splice(i, 1)[0]);
    }
    return picked;
  }

  function show(winners) {
    winEl.innerHTML = '';
    winners.forEach(function (name, i) {
      var li = document.createElement('li');
      li.textContent = name;
      li.style.animationDelay = (i * 0.12) + 's';
      winEl.appendChild(li);
    });
    abrirPodio(winners);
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

  /* clique em qualquer ponto fecha. Antes só o centro fechava, porque a
     camada de arte engolia o clique no resto da tela. */
  if (podium) {
    podium.addEventListener('click', fecharPodio);
    podium.addEventListener('contextmenu', function (e) { e.preventDefault(); fecharPodio(); });
  }

  /* qualquer tecla fecha. Esc sozinho não serve: em tela cheia o Esc sai
     da tela cheia e o pódio continuaria aberto. */
  document.addEventListener('keydown', function (e) {
    if (!podium || podium.hidden) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    e.stopPropagation();
    e.preventDefault();
    fecharPodio();
  }, true);

  var showEl = document.getElementById('rfShow');
  if (showEl) showEl.addEventListener('click', function () {
    if (ultimos.length) abrirPodio(ultimos);
    else hint('Sorteie primeiro, aí a tela dos ganhadores aparece.', 'warn');
  });

  function run() {
    if (busy) return;
    var p = pool();
    if (!p.length) {
      rollEl.textContent = 'urna vazia';
      winEl.innerHTML = '';
      return;
    }
    var n = Math.max(1, Math.min(parseInt(qtyEl.value, 10) || 1, p.length));
    var winners = pick(p, n);

    busy = true;
    winEl.innerHTML = '';
    rollEl.classList.add('is-rolling');

    var ticks = 22;
    var t = 0;
    var timer = setInterval(function () {
      rollEl.textContent = p[Math.floor(Math.random() * p.length)];
      t++;
      if (t >= ticks) {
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

  /* ---------- eventos ---------- */

  drawEl.addEventListener('click', run);
  namesEl.addEventListener('input', refresh);
  urlEl.addEventListener('input', refresh);

  clearEl.addEventListener('click', function () {
    namesEl.value = '';
    winEl.innerHTML = '';
    rollEl.textContent = 'pronto';
    refresh();
  });

  resetEl.addEventListener('click', function () {
    drawn = [];
    save(KEY_DRAWN, drawn);
    winEl.innerHTML = '';
    rollEl.textContent = 'pronto';
    refresh();
  });

  /* volta o que estava digitado se a página recarregar no meio do evento */
  namesEl.value = load(KEY_POOL, '');
  urlEl.value = load(KEY_URL, '');
  refresh();

  /* ===========================================================
     Ponte com o coletor do LinkedIn
     O script roda na aba do post e deposita os nomes em /api/raffle.
     Aqui a gente só fica de olho nesse endereço.
     =========================================================== */

  var fetchEl  = document.getElementById('rfFetch');
  var bmEl     = document.getElementById('rfBm');
  var copyBmEl = document.getElementById('rfCopyBm');
  var hintEl   = document.getElementById('rfHint');

  var lastTs = load('mug.raffle.ts', 0);
  var collectorSrc = '';

  function hint(msg, tone) {
    if (!hintEl) return;
    hintEl.textContent = msg;
    hintEl.dataset.tone = tone || '';
  }

  function applyIncoming(data) {
    if (!data || !data.names || !data.names.length) return false;
    if (data.ts && data.ts === lastTs) return false;
    lastTs = data.ts || Date.now();
    save('mug.raffle.ts', lastTs);

    var existing = parseNames(namesEl.value);
    var merged = existing.slice();
    var seen = Object.create(null);
    existing.forEach(function (n) { seen[n.toLowerCase()] = true; });
    data.names.forEach(function (n) {
      var k = String(n).toLowerCase();
      if (!seen[k]) { seen[k] = true; merged.push(n); }
    });

    namesEl.value = merged.join('\n');
    if (data.url && !urlEl.value) urlEl.value = data.url;
    refresh();
    hint('Chegaram ' + data.names.length + ' nomes do post. Urna com ' + pool().length + '.', 'ok');
    return true;
  }

  async function poll(announce) {
    try {
      var r = await fetch('/api/raffle', { cache: 'no-store' });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      var data = await r.json();
      var got = applyIncoming(data);
      if (!got && announce) {
        hint('Nada no deck ainda. Abra o post e clique no favorito Coletor.', 'warn');
      }
      return got;
    } catch (e) {
      if (announce) hint('O servidor do deck não respondeu. Rode com server.py para o coletor funcionar.', 'warn');
      return false;
    }
  }

  if (fetchEl) {
    fetchEl.addEventListener('click', function () {
      var u = urlEl.value.trim();
      if (!u) { hint('Cole o link do post no campo ao lado primeiro.', 'warn'); return; }
      try { window.open(u, '_blank', 'noopener'); } catch (e) {}
      hint('Post aberto na outra aba. Agora vá no passo 2.', 'ok');
      poll(false);
    });
  }

  /* o coletor pode chegar a qualquer momento, então a gente fica escutando */
  setInterval(function () { poll(false); }, 3000);
  poll(false);

  /* ---------- bookmarklet ---------- */
  (async function () {
    try {
      var r = await fetch('collector.js', { cache: 'no-store' });
      collectorSrc = await r.text();
      if (bmEl) bmEl.href = 'javascript:' + encodeURIComponent(collectorSrc);
      if (urlEl) urlEl.addEventListener('input', function () {
        if (bmEl && collectorSrc) bmEl.href = 'javascript:' + encodeURIComponent(collectorWithUrl());
      });
    } catch (e) {
      if (bmEl) bmEl.classList.add('is-off');
    }
  })();

  /* o coletor sai daqui já sabendo qual post ler */
  function collectorWithUrl() {
    var u = urlEl.value.trim();
    var head = u ? 'window.MUG_POST_URL=' + JSON.stringify(u) + ';\n' : '';
    return head + collectorSrc;
  }

  if (bmEl) {
    bmEl.addEventListener('click', function (e) {
      e.preventDefault();
      hint('Este aqui não é para clicar. Arraste para a barra de favoritos, ou use Copiar coletor.', 'warn');
    });
    bmEl.addEventListener('dragstart', function (e) {
      e.dataTransfer.setData('text/uri-list', bmEl.href);
      e.dataTransfer.setData('text/plain', bmEl.href);
    });
  }

  /* Ctrl+V em qualquer lugar do slide joga a lista na urna.
     Esse caminho não pede permissão nenhuma ao navegador, porque o texto
     vem no próprio evento de colar. É o jeito que sempre funciona. */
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
    if (!ativo || !ativo.contains(namesEl)) return;      // só no slide do sorteio
    if (e.target === namesEl || e.target === urlEl) return; // campo cuida de si
    var texto = (e.clipboardData || window.clipboardData).getData('text');
    if (!texto) return;
    e.preventDefault();
    absorver(texto, 'Ctrl+V');
  });

  /* traz a lista da área de transferência para a urna */
  var pasteEl = document.getElementById('rfPaste');
  if (pasteEl) {
    pasteEl.addEventListener('click', async function () {
      var texto = '';
      try {
        texto = await navigator.clipboard.readText();
      } catch (e) {
        hint('Este navegador não deixa ler a área de transferência por botão. Dê Ctrl+V agora, funciona igual.', 'warn');
        namesEl.focus();
        return;
      }
      if (!texto.trim()) {
        hint('A área de transferência está vazia. Rode o coletor na aba do post antes.', 'warn');
        return;
      }
      absorver(texto, 'botão');
    });
  }

  if (copyBmEl) {
    copyBmEl.addEventListener('click', async function () {
      if (!collectorSrc) { hint('Script ainda carregando, tente de novo.', 'warn'); return; }
      try {
        await navigator.clipboard.writeText(collectorWithUrl());
        hint(urlEl.value.trim()
          ? 'Coletor copiado, já apontando para esse post. Cole no console da aba do post (F12) e dê enter.'
          : 'Coletor copiado. Sem o link no passo 1 ele vai perguntar qual post ler.', 'ok');
      } catch (e) {
        hint('Não consegui copiar. Abra site/collector.js e copie o conteúdo.', 'warn');
      }
    });
  }

})();
