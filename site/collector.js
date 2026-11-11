/* Coletor de participantes do LinkedIn.
   Roda na aba do post, já logada, e manda os nomes para o deck.

   Por que não lê a tela: o LinkedIn passou a gerar os nomes de classe
   embaralhados (i87ht3, i87mg3 e por aí), então qualquer seletor de CSS
   quebra. Aqui a gente pergunta direto para a mesma API que a página usa,
   na própria origem e com a sua sessão. Volta JSON com nome limpo. */
(function () {
  'use strict';

  var VERSION = 'v5';
  var DECK = 'http://localhost:4321/api/raffle';
  var PAGE = 100;
  var MAX_PAGES = 25;

  /* ---------- aviso na tela ---------- */
  var box = document.createElement('div');
  box.style.cssText = [
    'position:fixed', 'z-index:2147483647', 'right:16px', 'bottom:16px',
    'background:#001E2B', 'color:#00ED64', 'font:600 13px/1.45 system-ui,sans-serif',
    'padding:12px 16px', 'border-radius:8px', 'border:1px solid #00ED64',
    'box-shadow:0 8px 28px rgba(0,0,0,.35)', 'max-width:340px', 'white-space:pre-line'
  ].join(';');
  document.body.appendChild(box);
  function say(m) { box.textContent = m; }
  function done(m, ok) {
    box.textContent = m;
    box.style.color = ok ? '#00ED64' : '#FFAD00';
    box.style.borderColor = ok ? '#00ED64' : '#FFAD00';
    setTimeout(function () { box.remove(); }, 14000);
  }

  /* ---------- sessão ---------- */
  function csrf() {
    var m = document.cookie.match(/JSESSIONID="?([^";]+)"?/);
    return m ? m[1] : '';
  }

  function headers() {
    return {
      'csrf-token': csrf(),
      'accept': 'application/vnd.linkedin.normalized+json+2.1',
      'x-restli-protocol-version': '2.0.0'
    };
  }

  /* ---------- qual post ----------
     Formatos que aparecem na vida real:
       /feed/update/urn:li:activity:123/
       /feed/update/urn%3Ali%3Aactivity%3A123/
       /posts/fulano_hashtag-hashtag-activity-123-AbCd?utm_source=share
       /feed/update/urn:li:ugcPost:123/
       /posts/fulano_hashtags-ugcPost-123-AbCd
       /posts/fulano_hashtags-share-123-AbCd

     A API de comentários aceita activity e ugcPost. Não aceita share:
     o id de share é diferente do id da atividade e volta vazio, então
     nesse caso a gente resolve pelo urn que a própria página carrega. */
  function parseUrn(str) {
    if (!str) return null;
    var u = decodeURIComponent(String(str));
    var pats = [
      /urn:li:(activity|ugcPost|share):(\d+)/i,
      /[?&#/_-](activity|ugcPost|share)[-:](\d{15,25})/i
    ];
    for (var i = 0; i < pats.length; i++) {
      var m = u.match(pats[i]);
      if (m) {
        var t = m[1].toLowerCase() === 'ugcpost' ? 'ugcPost' : m[1].toLowerCase();
        return { type: t, id: m[2] };
      }
    }
    return null;
  }

  /* os urns que a página carrega. Um mesmo post aparece com dois:
     urn:li:activity e urn:li:ugcPost. Isso não quer dizer dois posts. */
  function urnsDaPagina() {
    var all = (document.documentElement.innerHTML.match(/urn:li:(?:activity|ugcPost):\d+/g) || []);
    var uniq = [];
    all.forEach(function (x) { if (uniq.indexOf(x) === -1) uniq.push(x); });
    return uniq;
  }

  function activityDaPagina() {
    var acts = urnsDaPagina().filter(function (u) { return u.indexOf(':activity:') > 0; });
    if (acts.length === 1) return { type: 'activity', id: acts[0].split(':')[3] };
    return null;
  }

  function findPost() {
    // 1) a URL que você colou no passo 1 do deck vem junto com o script
    // 2) a URL desta aba
    var achado = parseUrn(window.MUG_POST_URL) || parseUrn(location.href);

    // share não serve para consultar: troca pelo activity que a página tem
    if (achado && achado.type === 'share') {
      var resolvido = activityDaPagina();
      if (resolvido) return resolvido;
    }
    if (achado) return achado;

    // 3) a página inteira. Prefere o activity, que é o que a API entende.
    var daPagina = activityDaPagina();
    if (daPagina) return daPagina;

    var uniq = urnsDaPagina();
    if (uniq.length === 1) {
      var p = uniq[0].split(':');
      return { type: p[2], id: p[3] };
    }

    // 4) em vez de chutar entre vários, pergunta
    var typed = window.prompt(
      uniq.length > 1
        ? 'Esta página tem ' + uniq.length + ' posts.\nCole a URL do seu post para eu saber qual é:'
        : 'Cole a URL do post para eu saber qual ler:',
      ''
    );
    return parseUrn(typed) || { many: uniq.length };
  }

  /* ---------- API ---------- */
  async function getJson(url) {
    var r = await fetch(url, { headers: headers(), credentials: 'include' });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return r.json();
  }

  function indexProfiles(json, map) {
    (json.included || []).forEach(function (x) {
      if (x.$type === 'com.linkedin.voyager.identity.shared.MiniProfile' && x.entityUrn) {
        var n = ((x.firstName || '') + ' ' + (x.lastName || '')).replace(/\s+/g, ' ').trim();
        if (n) map[x.entityUrn] = n;
      }
    });
  }

  async function fetchComments(post) {
    var profiles = {};
    var people = [];
    var seenComment = {};
    var start = 0;

    for (var page = 0; page < MAX_PAGES; page++) {
      say('Lendo comentários... ' + people.length + ' até agora');
      var url = '/voyager/api/feed/comments?count=' + PAGE +
                '&q=comments&sortOrder=RELEVANCE&start=' + start +
                '&updateId=' + post.type + '%3A' + post.id;
      var json = await getJson(url);
      indexProfiles(json, profiles);

      var comments = (json.included || []).filter(function (x) {
        return x.$type === 'com.linkedin.voyager.feed.Comment';
      });

      var novos = 0;
      comments.forEach(function (c) {
        var key = c.entityUrn || c.urn || JSON.stringify(c.createdTime) + Math.random();
        if (seenComment[key]) return;
        seenComment[key] = true;
        novos++;

        var who = c.commenter || {};
        var urn = who['*miniProfile'];
        var self = who.distance && who.distance.value === 'SELF';
        people.push({ urn: urn, self: !!self });
      });

      var total = (json.data && json.data.paging && json.data.paging.total) || 0;
      start += PAGE;
      if (!novos || start >= total + PAGE) break;
    }

    var names = [], seen = {};
    people.forEach(function (p) {
      if (p.self) return;                 // o dono do post não entra no sorteio
      var n = profiles[p.urn];
      if (!n) return;
      var k = n.toLowerCase();
      if (seen[k]) return;
      seen[k] = true;
      names.push(n);
    });
    return names;
  }

  /* quem reagiu, paginando cada tipo até o fim */
  async function fetchReactions(post) {
    var types = ['LIKE', 'PRAISE', 'EMPATHY', 'INTEREST', 'APPRECIATION', 'ENTERTAINMENT', 'MAYBE'];
    var profiles = {};

    for (var i = 0; i < types.length; i++) {
      var start = 0;
      for (var page = 0; page < MAX_PAGES; page++) {
        var antes = Object.keys(profiles).length;
        try {
          var json = await getJson('/voyager/api/feed/reactions?count=' + PAGE +
            '&q=reactionType&start=' + start +
            '&threadUrn=urn%3Ali%3A' + post.type + '%3A' + post.id +
            '&reactionType=' + types[i]);
        } catch (e) { break; }

        indexProfiles(json, profiles);
        var total = (json.data && json.data.paging && json.data.paging.total) || 0;
        var novos = Object.keys(profiles).length - antes;

        say('Lendo reações ' + types[i].toLowerCase() + '... ' + Object.keys(profiles).length + ' pessoas');
        start += PAGE;
        if (!novos || start >= total) break;
      }
    }

    var out = [];
    Object.keys(profiles).forEach(function (k) { out.push(profiles[k]); });
    return out;
  }

  /* quem está logado, para não entrar no próprio sorteio */
  async function me() {
    try {
      var j = await getJson('/voyager/api/me');
      var map = {};
      indexProfiles(j, map);
      var nomes = Object.keys(map).map(function (k) { return map[k]; });
      return nomes[0] || null;
    } catch (e) { return null; }
  }

  /* ---------- entrega ----------
     O LinkedIn tem Content-Security-Policy que proíbe esta página de falar
     com o localhost. fetch, XHR e beacon morrem igual. Então a entrega é
     pela área de transferência, e o deck tem um botão que cola. */
  async function deliver(names) {
    var texto = names.join('\n');
    try {
      await navigator.clipboard.writeText(texto);
      done('Coletor ' + VERSION + '\n' + names.length +
           ' participantes copiados.\n\nVolte no deck e dê Ctrl+V.', true);
    } catch (e) {
      console.log('%cParticipantes:', 'color:#00ED64;font-weight:700');
      console.log(texto);
      done('Não consegui copiar sozinho.\nOs nomes estão aqui no console, copie de lá.', false);
    }
  }

  /* ---------- fluxo ---------- */
  (async function () {
    if (!/linkedin\.com$/.test(location.hostname.replace(/^www\./, ''))) {
      done('Rode isto na aba do post no LinkedIn.', false);
      return;
    }
    if (!csrf()) {
      done('Não achei sua sessão do LinkedIn nesta aba.\nFaça login e tente de novo.', false);
      return;
    }

    var post = findPost();
    if (!post || !post.id) {
      done(
        post && post.many > 1
          ? 'Esta página tem ' + post.many + ' posts e eu não sei qual é o seu.\n\nAbra o post sozinho, clicando na data dele, e rode de novo.'
          : 'Não achei nenhum post nesta página.\n\nAbra o post sozinho, clicando na data dele, e rode de novo.',
        false);
      return;
    }

    say('Post ' + post.id + ', buscando participantes...');

    var names;
    try {
      names = await fetchComments(post);
    } catch (e) {
      done('A API do LinkedIn recusou: ' + e.message + '\nRecarregue a página do post e tente de novo.', false);
      return;
    }

    var deComentario = names.length;
    var deReacao = 0;
    try {
      var reacted = await fetchReactions(post);
      var seen = {};
      names.forEach(function (n) { seen[n.toLowerCase()] = true; });
      reacted.forEach(function (n) {
        if (!seen[n.toLowerCase()]) { seen[n.toLowerCase()] = true; names.push(n); deReacao++; }
      });
    } catch (e) { /* reação é bônus */ }

    /* tira você da urna, não importa por onde apareceu */
    var eu = await me();
    if (eu) {
      names = names.filter(function (n) { return n.toLowerCase() !== eu.toLowerCase(); });
    }

    if (!names.length) {
      done('Achei o post, mas nenhum participante.\nAlguém já comentou ou reagiu?', false);
      return;
    }

    var ok = window.confirm(
      'Coletor ' + VERSION + '\n\n' +
      names.length + ' participantes:\n' +
      '  ' + deComentario + ' de comentário\n' +
      '  ' + deReacao + ' só de reação\n\n' +
      names.slice(0, 5).join('\n') + (names.length > 5 ? '\n...' : '') +
      '\n\nOK copia para levar ao deck. Cancelar descarta.'
    );
    if (!ok) { done('Cancelado. Nada foi copiado.', false); return; }

    await deliver(names);
  })();
})();
