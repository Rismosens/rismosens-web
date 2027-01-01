(function () {
  'use strict';
  var nf = new Intl.NumberFormat('da-DK');
  var kr = function (n) { return nf.format(Math.round(n)) + ' kr.'; };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var el = function (tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  var ICO = {
    arrow: 'M5 12h14M13 6l6 6-6 6', back: 'M19 12H5M11 6l-6 6 6 6',
    garden: 'M12 22V11M12 11c0-4 3-7 7-7 0 4-3 7-7 7zM12 15c0-3-2-6-6-6 0 4 2 6 6 6z',
    attic: 'M3 11l9-7 9 7M5 10v10h14V10M10 20v-5h4v5', home: 'M3 11l9-8 9 8M5 10v10h14V10',
    barn: 'M3 21V10l9-6 9 6v11M8 21v-7h8v7M8 14l8 7M16 14l-8 7', tree: 'M12 22v-6M12 16a6 6 0 0 1-4.500-10 4.500 4.500 0 0 1 9 0A6 6 0 0 1 12 16z'
  };
  function svg(name) {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'ico'); s.setAttribute('aria-hidden', 'true');
    var p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', ICO[name]); s.appendChild(p); return s;
  }

  // Mobilmenu
  var t = $('.nav-toggle'), nav = $('#nav');
  if (t && nav) t.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    t.setAttribute('aria-expanded', open);
    $('span', t).textContent = open ? 'Luk' : 'Menu';
  });

  // Skydere: farvet spor + forvalgsknapper
  function paint(r) { r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min) * 100) + '%'); }
  $$('input[type=range]').forEach(function (r) { paint(r); r.addEventListener('input', function () { paint(r); }); });
  $$('[data-preset]').forEach(function (b) {
    b.addEventListener('click', function () {
      var calc = b.closest('[data-calc]'), set = JSON.parse(b.dataset.preset);
      Object.keys(set).forEach(function (k) { var i = $('[name=' + k + ']', calc); if (i) { i.value = set[k]; if (i.type === 'range') paint(i); } });
      $$('[data-preset]', b.parentNode).forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      var note = $('[data-out=preset]', calc); if (note && b.dataset.note) note.textContent = b.dataset.note;
      calc.dispatchEvent(new Event('input', { bubbles: true }));
    });
  });
  // Et lille vink første gang en beregner kommer til syne: "træk i mig"
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('nudge'); io.unobserve(e.target); } }); }, { threshold: .5 });
    $$('.calc').forEach(function (c) { io.observe(c); });
  }

  // ---------- Rotteberegner ----------
  function rats(o) {
    var MAT = 3, adults = 2, adultF = 1, young = [], series = [2], born = 0;
    for (var m = 1; m <= o.months; m++) {
      var matured = 0;
      young = young.filter(function (c) { c.age++; if (c.age >= MAT) { matured += c.n; return false; } return true; });
      adults += matured; adultF += matured / 2;
      var births = adultF * (o.litters / 12) * o.size * o.survival;
      born += births;
      if (births > 0) young.push({ age: 0, n: births });
      series.push(adults + young.reduce(function (a, c) { return a + c.n; }, 0));
    }
    return { series: series, total: series[series.length - 1], females: adultF, born: born };
  }
  $$('[data-calc="rats"]').forEach(function (c) {
    var f = function (n) { return $('[name=' + n + ']', c); };
    c.addEventListener('input', function (e) {
      // Ændrer man selv på de avancerede skydere, er intet forvalg længere aktivt
      if (e.target && e.target.closest && e.target.closest('.adv')) $$('.chips [data-preset]', c).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
      run();
    });
    function run() {
      var o = { months: +f('months').value, size: +f('size').value, litters: +f('litters').value, survival: +f('survival').value / 100 };
      $$('output', c).forEach(function (out) { out.textContent = f(out.getAttribute('for')).value + (out.dataset.suffix || ''); });
      var r = rats(o), max = Math.max.apply(null, r.series), total = Math.round(r.total);
      $('[data-out=total]', c).textContent = nf.format(total);
      $('[data-out=months]', c).textContent = o.months + (o.months === 1 ? ' måned' : ' måneder');
      $('[data-out=females]', c).textContent = nf.format(Math.round(r.females));
      $('[data-out=born]', c).textContent = nf.format(Math.round(r.born));
      $('[data-out=factor]', c).textContent = nf.format(Math.round(r.total / 2)) + '×';
      var bars = $('.bars', c); bars.innerHTML = '';
      r.series.forEach(function (v, i) { var b = el('i'); b.style.height = Math.max(2, v / max * 100) + '%'; b.title = 'Måned ' + i + ': ' + nf.format(Math.round(v)) + ' rotter'; bars.appendChild(b); });
      $('[data-out=end]', c).textContent = 'Måned ' + o.months;
      // Piktogram: hver tegning svarer til 1, 5, 10, 25 … rotter
      var units = [1, 5, 10, 25, 50, 100, 250, 500], unit = 1;
      for (var u = 0; u < units.length; u++) { unit = units[u]; if (total / unit <= 60) break; }
      var pic = $('.ratpic', c), n = Math.max(1, Math.round(total / unit)); pic.innerHTML = '';
      for (var i = 0; i < n; i++) { var im = new Image(); im.src = '/assets/ill/rotte-96.webp'; im.alt = ''; im.width = 34; im.height = 34; im.style.animationDelay = Math.min(i * 12, 600) + 'ms'; pic.appendChild(im); }
      $('[data-out=unit]', c).textContent = unit === 1 ? '= 1 rotte' : '= ' + unit + ' rotter';
      var v = total < 20 ? 'Stadig til at styre – men kun hvis du handler nu.' : total < 150 ? 'Nu er det en bestand. De er i gang med at sprede sig.' : total < 600 ? 'Det er en invasion. Skaderne på bygning og foder er i fuld gang.' : 'Helt ude af kontrol. Det var langt billigere at ringe ved de første to.';
      $('[data-out=verdict]', c).textContent = v;
    }
    run();
  });

  // ---------- Prisberegner ----------
  $$('[data-calc="price"]').forEach(function (c) {
    // Klik hvor som helst på linjen for at vælge
    $$('.opt', c).forEach(function (row) {
      row.addEventListener('click', function (e) {
        if (e.target.closest('input,select,label,.sub')) return;
        var cb = $('input[type=checkbox]', row); cb.checked = !cb.checked; run();
      });
    });
    function run() {
      var total = 0, lines = [], hourly = false;
      $$('.opt', c).forEach(function (row) {
        var cb = $('input[type=checkbox]', row); if (!cb.checked) return;
        var sel = $('select', row), num = $('input[type=number]', row);
        var price = sel ? +sel.value : +cb.value, label = cb.dataset.label;
        if (sel) label += ' – ' + sel.options[sel.selectedIndex].text.replace(/\s*\(.*\)$/, '');
        if (num) {
          var n = Math.max(0, +num.value || 0);
          if (cb.dataset.extra) { price += n * +cb.dataset.extra; if (n) label += ' + ' + n + ' ekstra bo'; }
          else { price = price * Math.max(1, n); label += ' × ' + Math.max(1, n) + ' t.'; hourly = true; }
        }
        total += price; lines.push([label, price]);
      });
      $('[data-out=sum]', c).textContent = kr(total);
      var ul = $('.sumlines', c); ul.innerHTML = '';
      lines.forEach(function (l) { var li = el('li'); li.appendChild(el('span', '', l[0])); li.appendChild(el('span', '', kr(l[1]))); ul.appendChild(li); });
      var tip = $('[data-out=tip]', c);
      if (total >= 8000) tip.textContent = 'Tip: Premium-pakken dækker skadedyr i et helt år for 8.000 kr. – spørg, om den passer bedre til dig.';
      else if (!lines.length) tip.textContent = 'Klik på det, du har brug for hjælp til.';
      else tip.textContent = hourly ? 'Timebaserede opgaver er et skøn – det endelige timeforbrug afhænger af opgaven.' : 'Vejledende overslag ud fra prislisten for 2027. Ring for et fast tilbud.';
    }
    c.addEventListener('input', run); c.addEventListener('change', run); run();
  });

  // ---------- Slagleklipper ----------
  $$('[data-calc="mower"]').forEach(function (c) {
    function run() {
      var h = +$('[name=hours]', c).value;
      $('output', c).textContent = String(h).replace('.', ',') + (h === 1 ? ' time' : ' timer');
      $('[data-out=sum]', c).textContent = kr(800 + 800 * h);
    }
    c.addEventListener('input', run); run();
  });

  // ---------- Snerydning ----------
  var SNOW = {
    hus: { sub: 3500, per: 1000 },
    lille: { sub: 5000, subPer: 700, fixed: [15000, 20000] },
    mellem: { sub: 8000, subPer: 1000, fixed: [20000, 35000] },
    stor: { sub: 13000, subPer: 1400, fixed: [35000, 60000] }
  };
  $$('[data-calc="snow"]').forEach(function (c) {
    function run() {
      var k = $('[name=type]:checked', c).value, n = +$('[name=n]', c).value, s = SNOW[k];
      $('output', c).textContent = n + (n === 1 ? ' gang' : ' gange');
      var rows, best, name, txt;
      if (k === 'hus') {
        var pay = n * s.per;
        rows = [['Betal pr. gang (' + n + ' × 1.000 kr.)', kr(pay)], ['Vinterabonnement inkl. saltning', kr(s.sub)]];
        best = Math.min(pay, s.sub); name = pay > s.sub ? 'Vinterabonnement' : (pay === s.sub ? 'Samme pris' : 'Betal pr. gang');
        txt = pay > s.sub ? 'Du sparer ' + kr(pay - s.sub) + ' med abonnementet – og saltning er med.' : (pay === s.sub ? 'De to løsninger koster det samme – men abonnementet har saltning med.' : 'Ved så få snefald er pr. gang billigst. Abonnementet tjener sig hjem fra 4 rydninger.');
      } else {
        var ab = s.sub + n * s.subPer, range = nf.format(s.fixed[0]) + '–' + nf.format(s.fixed[1]) + ' kr.';
        rows = [['Sæsonabonnement + ' + n + ' udkald', kr(ab)], ['Fast pris hele vinteren', range]];
        if (ab > s.fixed[1]) { best = s.fixed[0]; name = 'Fast pris'; txt = 'Med så mange udkald er fast pris for hele vinteren billigst – og budgettet ligger fast.'; }
        else if (ab > s.fixed[0]) { best = ab; name = 'Tæt løb'; txt = 'Her ligger de to løsninger tæt. Få et tilbud på fast pris (' + range + ') og sammenlign.'; }
        else { best = ab; name = 'Abonnement + pr. udkald'; txt = 'Abonnement med pris pr. udkald er billigst ved dette antal.'; }
        txt += ' Erhvervspriser er ekskl. moms.';
      }
      var ul = $('.sumlines', c); ul.innerHTML = '';
      rows.forEach(function (r) { var li = el('li'); li.appendChild(el('span', '', r[0])); li.appendChild(el('span', '', r[1])); ul.appendChild(li); });
      $('[data-out=name]', c).textContent = name;
      $('[data-out=sum]', c).textContent = (name === 'Fast pris' ? 'fra ' : '') + kr(best);
      $('[data-out=tip]', c).textContent = txt;
    }
    c.addEventListener('input', run); c.addEventListener('change', run); run();
  });

  // ---------- Hvilket skadedyr har jeg? ----------
  var Q = {
    start: { q: 'Hvor oplever du problemet?', a: [['I haven eller på græsset', 'have', 'garden'], ['På loftet eller i væggene', 'loft', 'attic'], ['Inde i boligen', 'inde', 'home'], ['Ude ved hus, stald eller lager', 'ude', 'barn'], ['I træerne', 'trae', 'tree']] },
    have: { q: 'Hvad ser du i haven?', a: [['Jordskud midt på plænen', '=muldvarp'], ['Huller og gange – og planter, der visner eller vælter', '=mosegris'], ['Små sandbunker mellem fliserne', '=myrer'], ['Hvepse, der flyver ind og ud af et hul', '=hvepse']] },
    loft: { q: 'Hvad hører eller ser du?', a: [['Tunge bump og larm om natten, flået isolering', '=maar'], ['Let kradsen og små sorte "riskorn"', '=mus'], ['Gnavelyde og ekskrementer på 1–2 cm', '=rotter'], ['En summen – eller et gråt, papiragtigt bo', '=hvepse'], ['Kurren og fugleklatter', '=duer']] },
    inde: { q: 'Hvad har du set?', a: [['Myrer på række i køkken eller stue', '=myrer'], ['Små ekskrementer i skabe og gnavede poser', '=mus'], ['Store ekskrementer, gnav eller lugt fra afløb', '=rotter'], ['Edderkopper, bænkebidere eller tusindben', '=kryb']] },
    ude: { q: 'Hvad er det, du ser?', a: [['Rotter, huller langs soklen eller ved foder', '=rotter'], ['Duer i flok på tag, i lade eller hal', '=duer'], ['Spindelvæv og edderkopper på facaden', '=kryb'], ['Hvepse eller store gedehamse ved taget', '=hvepse']] },
    trae: { q: 'Hvad ser du i træet?', a: [['Behårede larver i tætte rækker eller spind på egetræ', '=eps'], ['Et hvepse- eller gedehamsebo', '=hvepse']] }
  };
  var R = {
    muldvarp: ['Muldvarp', '/muldvarp-og-mosegrise/', 'Jordskud på plænen er muldvarpens visitkort. Vi fanger den med fælder – med fangstgaranti.', 'muldvarp'],
    mosegris: ['Mosegris', '/muldvarp-og-mosegrise/', 'Mosegrise gnaver rødder over, så planter visner. Bekæmpes med fælder – uden gift.', 'mosegris'],
    myrer: ['Myrer', '/myrebekaempelse/', 'Myrer følger faste spor til føden. Målrettet behandling ved boet løser det.', 'myre'],
    hvepse: ['Hvepse eller gedehamse', '/hvepsebo/', 'Hold afstand og lad være med at prøve selv. Vi fjerner boet sikkert.', 'hveps'],
    maar: ['Husmår', '/husmaar/', 'Larm om natten og ødelagt isolering tyder på husmår. Den fanges i fælde, og adgangsvejen lukkes.', 'husmaar'],
    mus: ['Mus', '/musebekaempelse/', 'Små ekskrementer som sorte riskorn er typisk mus. Hurtig indsats forhindrer, at de breder sig.', 'mus'],
    rotter: ['Rotter', '/rottebekaempelse/', 'Husk: Rotter skal altid anmeldes til kommunen. Vi bekæmper og sikrer – uden gift i naturen.', 'rotte'],
    duer: ['Tamduer', '/duebekaempelse/', 'Duer sviner og ødelægger. De reguleres med fælder og målrettet indsats.', 'due'],
    kryb: ['Edderkopper og kryb', '/edderkopper/', 'En udendørs behandling holder edderkopper, bænkebidere og tusindben nede.', 'edderkop'],
    eps: ['Egeprocessionsspinder', '/egeprocessionsspinder/', 'Rør ikke larverne – deres hår kan give kløe, udslæt og luftvejsgener. Ring til os.', 'larve']
  };
  $$('[data-calc="quiz"]').forEach(function (c) {
    var body = $('.quiz-body', c);
    function show(key) {
      body.innerHTML = '';
      if (key.charAt(0) === '=') {
        var r = R[key.slice(1)], w = el('div', 'quiz-res');
        w.appendChild(el('p', 'hint-row', 'Det lyder mest som:'));
        var a = el('a', 'hit'); a.href = r[1];
        var im = new Image(); im.src = '/assets/ill/' + r[3] + '-256.webp'; im.alt = ''; im.width = 96; im.height = 96; a.appendChild(im);
        var d = el('div'); d.appendChild(el('b', '', r[0])); d.appendChild(document.createTextNode(r[2])); var m = el('span', 'more', 'Se tegn, metode og pris '); m.appendChild(svg('arrow')); m.style.marginTop = '.5rem'; d.appendChild(m); a.appendChild(d); w.appendChild(a);
        w.appendChild(el('p', 'small muted', 'Guiden er vejledende. Er du i tvivl, så ring på 50 50 14 95 – en kort snak afklarer det meste.'));
        var again = el('button', 'linkbtn'); again.type = 'button'; again.appendChild(svg('back')); again.appendChild(document.createTextNode('Start forfra')); again.onclick = function () { show('start'); }; w.appendChild(again);
        body.appendChild(w); return;
      }
      var q = Q[key]; body.appendChild(el('p', 'quiz-q', q.q));
      var o = el('div', 'quiz-opts');
      q.a.forEach(function (x) { var bt = el('button', 'chip'); bt.type = 'button'; if (x[2]) bt.appendChild(svg(x[2])); bt.appendChild(el('span', '', x[0])); bt.onclick = function () { show(x[1]); }; o.appendChild(bt); });
      body.appendChild(o);
      if (key !== 'start') { var back = el('button', 'linkbtn'); back.type = 'button'; back.style.marginTop = '1rem'; back.appendChild(svg('back')); back.appendChild(document.createTextNode('Tilbage')); back.onclick = function () { show('start'); }; body.appendChild(back); }
    }
    show('start');
  });
})();

/* "Powered by Netlify"-skiltet (en iframe, som Netlify indsætter) skal ligge bag Ring-knappen, ikke ovenpå. */
(function () {
  var own = '.topbar,.site-head,main,.site-foot,.callbar';
  function foreign(el) { return el.nodeType === 1 && !el.closest(own) && !el.matches('script,style,link,template'); }
  function demote() {
    var els = [].slice.call(document.querySelectorAll('iframe,[id^="nl-"],[class^="nl-"],[id*="netlify" i],[class*="netlify" i]'));
    [].forEach.call(document.body.children, function (el) { els.push(el); });
    [].forEach.call(document.documentElement.children, function (el) { if (el !== document.body && el !== document.head) els.push(el); });
    els.forEach(function (el) {
      if (!foreign(el)) return;
      var pos = getComputedStyle(el).position;
      if (pos !== 'fixed' && pos !== 'sticky' && pos !== 'absolute' && el.tagName !== 'IFRAME') return;
      for (var n = el; n && n !== document.documentElement && foreign(n); n = n.parentElement) n.style.setProperty('z-index', '1', 'important');
    });
  }
  demote();
  new MutationObserver(demote).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class', 'id'] });
  addEventListener('load', demote);
  [300, 1000, 3000].forEach(function (t) { setTimeout(demote, t); });
})();
