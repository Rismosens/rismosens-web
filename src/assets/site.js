(function () {
  'use strict';
  var nf = new Intl.NumberFormat('da-DK');
  var kr = function (n) { return nf.format(Math.round(n)) + ' kr.'; };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // Mobilmenu
  var t = $('.nav-toggle'), nav = $('#nav');
  if (t && nav) t.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    t.setAttribute('aria-expanded', open);
    t.textContent = open ? 'Luk' : 'Menu';
  });

  // ---------- Rotteberegner ----------
  // Simpel månedsmodel: hunner bliver kønsmodne efter 3 måneder, får et antal
  // kuld om året, halvdelen af ungerne er hunner. Ingen dør af alderdom i perioden.
  function rats(o) {
    var MAT = 3, adults = 2, adultF = 1, young = [], series = [2];
    var born = 0;
    for (var m = 1; m <= o.months; m++) {
      var matured = 0;
      young = young.filter(function (c) { c.age++; if (c.age >= MAT) { matured += c.n; return false; } return true; });
      adults += matured; adultF += matured / 2;
      var births = adultF * (o.litters / 12) * o.size * o.survival;
      born += births;
      if (births > 0) young.push({ age: 0, n: births });
      var total = adults + young.reduce(function (a, c) { return a + c.n; }, 0);
      series.push(total);
    }
    return { series: series, total: series[series.length - 1], females: adultF, born: born };
  }
  $$('[data-calc="rats"]').forEach(function (el) {
    var f = function (n) { return $('[name=' + n + ']', el); };
    function run() {
      var o = { months: +f('months').value, size: +f('size').value, litters: +f('litters').value, survival: +f('survival').value / 100 };
      $$('output', el).forEach(function (out) {
        var v = f(out.getAttribute('for')).value;
        out.textContent = out.dataset.suffix ? v + out.dataset.suffix : v;
      });
      var r = rats(o), max = Math.max.apply(null, r.series);
      $('[data-out=total]', el).textContent = nf.format(Math.round(r.total));
      $('[data-out=months]', el).textContent = o.months + (o.months === 1 ? ' måned' : ' måneder');
      $('[data-out=females]', el).textContent = nf.format(Math.round(r.females));
      $('[data-out=born]', el).textContent = nf.format(Math.round(r.born));
      $('[data-out=factor]', el).textContent = nf.format(Math.round(r.total / 2)) + '×';
      var bars = $('.bars', el); bars.innerHTML = '';
      r.series.forEach(function (v, i) {
        var b = document.createElement('i');
        b.style.height = Math.max(1.5, v / max * 100) + '%';
        b.title = 'Måned ' + i + ': ' + nf.format(Math.round(v)) + ' rotter';
        bars.appendChild(b);
      });
      $('[data-out=end]', el).textContent = 'Måned ' + o.months;
    }
    el.addEventListener('input', run); run();
  });

  // ---------- Prisberegner ----------
  $$('[data-calc="price"]').forEach(function (el) {
    function run() {
      var total = 0, lines = [], hourly = false;
      $$('.opt', el).forEach(function (row) {
        var cb = $('input[type=checkbox]', row); if (!cb || !cb.checked) return;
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
      $('[data-out=sum]', el).textContent = kr(total);
      var ul = $('.sumlines', el); ul.innerHTML = '';
      lines.forEach(function (l) {
        var li = document.createElement('li'), a = document.createElement('span'), b = document.createElement('span');
        a.textContent = l[0]; b.textContent = kr(l[1]); li.appendChild(a); li.appendChild(b); ul.appendChild(li);
      });
      var tip = $('[data-out=tip]', el);
      if (total >= 8000) tip.textContent = 'Tip: Premium-pakken dækker skadedyr i et helt år for 8.000 kr. – spørg Jes, om den passer bedre til dig.';
      else if (!lines.length) tip.textContent = 'Sæt flueben ved det, du har brug for hjælp til.';
      else tip.textContent = hourly ? 'Timebaserede opgaver er et skøn – det endelige timeforbrug afhænger af opgaven.' : 'Vejledende overslag ud fra prislisten for 2027. Ring for et fast tilbud.';
    }
    el.addEventListener('input', run); el.addEventListener('change', run); run();
  });

  // ---------- Slagleklipper ----------
  $$('[data-calc="mower"]').forEach(function (el) {
    function run() {
      var h = +$('[name=hours]', el).value;
      $('output', el).textContent = String(h).replace('.', ',') + (h === 1 ? ' time' : ' timer');
      $('[data-out=sum]', el).textContent = kr(800 + 800 * h);
    }
    el.addEventListener('input', run); run();
  });

  // ---------- Snerydning: abonnement eller pr. gang ----------
  var SNOW = {
    hus: { name: 'Parcelhus (fortov)', sub: 3500, per: 1000, subPer: 0, note: 'Vinterabonnement inkl. saltning.' },
    lille: { name: 'Lille virksomhed', sub: 5000, per: 700, subPer: 700, fixed: [15000, 20000] },
    mellem: { name: 'Mellemstor virksomhed', sub: 8000, per: 1000, subPer: 1000, fixed: [20000, 35000] },
    stor: { name: 'Stor virksomhed / boligforening', sub: 13000, per: 1400, subPer: 1400, fixed: [35000, 60000] }
  };
  $$('[data-calc="snow"]').forEach(function (el) {
    function run() {
      var k = $('[name=type]', el).value, n = +$('[name=n]', el).value, s = SNOW[k];
      $('output', el).textContent = n + (n === 1 ? ' udkald' : ' udkald');
      var ul = $('.sumlines', el), rows = [], best, txt;
      if (k === 'hus') {
        var pay = n * s.per;
        rows = [['Pr. gang (' + n + ' × 1.000 kr.)', pay], ['Vinterabonnement inkl. saltning', s.sub]];
        best = Math.min(pay, s.sub);
        txt = pay > s.sub ? 'Abonnementet er billigst – du sparer ' + kr(pay - s.sub) : (pay === s.sub ? 'De to løsninger koster det samme.' : 'Betaling pr. gang er billigst ved så få snefald. Abonnementet tjener sig hjem fra 4 rydninger.');
      } else {
        var ab = s.sub + n * s.subPer;
        rows = [['Sæsonabonnement + ' + n + ' udkald', ab], ['Fast pris hele vinteren', s.fixed[0]]];
        best = Math.min(ab, s.fixed[0]);
        txt = ab > s.fixed[1] ? 'Med så mange udkald er fast pris for hele vinteren sandsynligvis billigst.' : (ab > s.fixed[0] ? 'I dette leje kan fast pris (' + nf.format(s.fixed[0]) + '–' + nf.format(s.fixed[1]) + ' kr.) betale sig – få et tilbud.' : 'Abonnement med pris pr. udkald er billigst ved dette antal.');
        rows[1][0] += ' (' + nf.format(s.fixed[0]) + '–' + nf.format(s.fixed[1]) + ' kr.)';
        rows[1][2] = 'fra ';
      }
      ul.innerHTML = '';
      rows.forEach(function (r) {
        var li = document.createElement('li'), a = document.createElement('span'), b = document.createElement('span');
        a.textContent = r[0]; b.textContent = (r[2] || '') + kr(r[1]); li.appendChild(a); li.appendChild(b); ul.appendChild(li);
      });
      $('[data-out=sum]', el).textContent = kr(best);
      $('[data-out=tip]', el).textContent = txt + (k === 'hus' ? '' : ' Erhvervspriser er ekskl. moms.');
    }
    el.addEventListener('input', run); el.addEventListener('change', run); run();
  });

  // ---------- Hvilket skadedyr har jeg? ----------
  var Q = {
    start: { q: 'Hvor oplever du problemet?', a: [['I haven eller på græsset', 'have'], ['På loftet eller i væggene', 'loft'], ['Inde i boligen', 'inde'], ['Udendørs ved hus, stald eller lager', 'ude'], ['I træerne', 'trae']] },
    have: { q: 'Hvad ser du i haven?', a: [['Jordskud midt på plænen', '=muldvarp'], ['Huller og gange – og planter, der visner eller vælter', '=mosegris'], ['Små sandbunker mellem fliserne', '=myrer'], ['Hvepse, der flyver ind og ud af et hul', '=hvepse']] },
    loft: { q: 'Hvad hører eller ser du?', a: [['Tunge bump og larm om natten, flået isolering', '=maar'], ['Let kradsen og små sorte "riskorn"', '=mus'], ['Gnavelyde og ekskrementer på 1–2 cm', '=rotter'], ['En summen – eller et gråt, papiragtigt bo', '=hvepse'], ['Kurren og fugleklatter', '=duer']] },
    inde: { q: 'Hvad har du set?', a: [['Myrer på række i køkken eller stue', '=myrer'], ['Små ekskrementer i skabe og gnavede poser', '=mus'], ['Store ekskrementer, gnav eller lugt fra afløb', '=rotter'], ['Edderkopper, bænkebidere eller tusindben', '=kryb']] },
    ude: { q: 'Hvad er det, du ser?', a: [['Rotter, huller langs soklen eller ved foder', '=rotter'], ['Duer i flok på tag, i lade eller hal', '=duer'], ['Spindelvæv og edderkopper på facaden', '=kryb'], ['Hvepse eller store gedehamse ved taget', '=hvepse']] },
    trae: { q: 'Hvad ser du i træet?', a: [['Behårede larver i tætte rækker eller spind på egetræ', '=eps'], ['Et hvepse- eller gedehamsebo', '=hvepse']] }
  };
  var R = {
    muldvarp: ['Muldvarp', '/muldvarp-og-mosegrise/', 'Jordskud på plænen er muldvarpens visitkort. Jes fanger den med fælder – med fangstgaranti.'],
    mosegris: ['Mosegris', '/muldvarp-og-mosegrise/', 'Mosegrise gnaver rødder over, så planter visner. Bekæmpes med fælder – uden gift.'],
    myrer: ['Myrer', '/myrebekaempelse/', 'Myrer følger faste spor til føden. Målrettet behandling ved boet løser det.'],
    hvepse: ['Hvepse eller gedehamse', '/hvepsebo/', 'Hold afstand og lad være med at prøve selv. Jes fjerner boet sikkert.'],
    maar: ['Husmår', '/husmaar/', 'Larm om natten og ødelagt isolering tyder på husmår. Den fanges i fælde og adgangsvejen lukkes.'],
    mus: ['Mus', '/musebekaempelse/', 'Små ekskrementer som sorte riskorn er typisk mus. Hurtig indsats forhindrer, at de breder sig.'],
    rotter: ['Rotter', '/rottebekaempelse/', 'Husk: Rotter skal altid anmeldes til kommunen. Jes bekæmper og sikrer – uden gift i naturen.'],
    duer: ['Tamduer', '/duebekaempelse/', 'Duer sviner og ødelægger. De reguleres med fælder og målrettet indsats.'],
    kryb: ['Edderkopper og kryb', '/edderkopper/', 'En udendørs behandling holder edderkopper, bænkebidere og tusindben nede.'],
    eps: ['Egeprocessionsspinder', '/egeprocessionsspinder/', 'Rør ikke larverne – deres hår kan give kløe, udslæt og luftvejsgener. Ring til Jes.']
  };
  $$('[data-calc="quiz"]').forEach(function (el) {
    var body = $('.quiz-body', el);
    function show(key) {
      body.innerHTML = '';
      if (key.charAt(0) === '=') {
        var r = R[key.slice(1)], w = document.createElement('div'); w.className = 'quiz-res';
        var p = document.createElement('p'); p.className = 'muted small'; p.textContent = 'Det lyder mest som:'; w.appendChild(p);
        var a = document.createElement('a'); a.className = 'hit'; a.href = r[1];
        var b = document.createElement('b'); b.textContent = r[0] + ' →'; a.appendChild(b); a.appendChild(document.createTextNode(r[2])); w.appendChild(a);
        var p2 = document.createElement('p'); p2.className = 'small muted'; p2.textContent = 'Guiden er vejledende. Er du i tvivl, så ring på 50 50 14 95 – en kort snak afklarer det meste.'; w.appendChild(p2);
        var again = document.createElement('button'); again.className = 'linkbtn'; again.type = 'button'; again.textContent = 'Start forfra'; again.onclick = function () { show('start'); }; w.appendChild(again);
        body.appendChild(w); return;
      }
      var q = Q[key], h = document.createElement('p'); h.className = 'quiz-q'; h.textContent = q.q; body.appendChild(h);
      var o = document.createElement('div'); o.className = 'quiz-opts';
      q.a.forEach(function (x) { var bt = document.createElement('button'); bt.type = 'button'; bt.textContent = x[0]; bt.onclick = function () { show(x[1]); }; o.appendChild(bt); });
      body.appendChild(o);
      if (key !== 'start') { var back = document.createElement('button'); back.className = 'linkbtn'; back.type = 'button'; back.style.marginTop = '1rem'; back.textContent = '← Tilbage'; back.onclick = function () { show('start'); }; body.appendChild(back); }
    }
    show('start');
  });
})();
