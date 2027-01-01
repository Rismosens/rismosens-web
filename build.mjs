// Statisk site-generator for Rismosens Pest Control. Ingen afhængigheder.
// Kør: node build.mjs  →  skriver det færdige site til dist/
import { mkdirSync, writeFileSync, rmSync, cpSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pests } from './src/pests.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, 'dist');
const SITE = 'https://www.rismosens.dk';
const TEL = '50 50 14 95', TEL_HREF = 'tel:+4550501495', MAIL = 'rismosen@gmail.com', CVR = '25801598';
const AREAS = ['Vordingborg', 'Nyråd', 'Ørslev', 'Præstø', 'Møn'];

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const phoneIco = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>';
const logo = '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="20" fill="#12261c"/><path d="M13 29V11h8.2c3.7 0 6 2 6 5.2 0 2.5-1.4 4.2-3.7 4.9L28 29h-3.9l-4-7.4h-3.6V29H13zm3.5-10.3h4.3c1.8 0 2.9-.9 2.9-2.4s-1.1-2.4-2.9-2.4h-4.3v4.8z" fill="#e0a526"/></svg>';

const pic = (name, widths, alt, { sizes = '(max-width:860px) 100vw, 50vw', w, h, eager = false, cls = '' } = {}) =>
  `<picture><source type="image/webp" srcset="${widths.map(x => `/assets/img/${name}-${x}.webp ${x}w`).join(', ')}" sizes="${sizes}"><img src="/assets/img/${name}.jpg" alt="${esc(alt)}" width="${w}" height="${h}"${cls ? ` class="${cls}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></picture>`;
const IMG = {
  mark: (o) => pic('jes-mark', [560, 900], 'Jes Nielsen fra Rismosens Pest Control på post ved et camouflagenet i kanten af en stubmark', { w: 900, h: 1197, ...o }),
  portraet: (o) => pic('jes-portraet', [560, 900], 'Jes Nielsen, indehaver af Rismosens Pest Control', { w: 900, h: 1125, ...o }),
  arbejde: (o) => pic('jes-arbejde', [560, 900], 'Jes Nielsen i sikkerhedsudstyr med luftriffel og termisk sigte under rotteregulering i en affaldshal', { w: 900, h: 1200, ...o }),
  cockpit: (o) => pic('jes-cockpit', [600, 1000], 'Jes Nielsen i cockpittet på et lille fly over vandet', { w: 1000, h: 1000, ...o }),
  skipper: (o) => pic('jes-skipper', [500, 800], 'Jes Nielsen i kasket i aftensol', { w: 800, h: 1000, ...o }),
  klipper: (o) => pic('slagleklipper', [560, 900], 'Fjernstyret slagleklipper på bælter rydder høje tagrør', { w: 900, h: 1199, ...o }),
  ryddet: (o) => pic('ryddet-areal', [640, 1100], 'Nyryddet areal, hvor tagrør er slået ned med slagleklipper', { w: 1100, h: 825, ...o }),
  faelde1: (o) => pic('muldvarpefaelde-plaene', [560, 900], 'Muldvarpefælde sat i et muldvarpeskud på en græsplæne', { w: 900, h: 1199, ...o }),
  faelde2: (o) => pic('muldvarpefaelde-haek', [560, 900], 'Muldvarpefælde ved et muldvarpeskud langs en bøgehæk', { w: 900, h: 1199, ...o }),
};

const NAV = [
  ['/skadedyrsbekaempelse/', 'Skadedyr'],
  ['/giftfri-metode/', 'Uden gift'],
  ['/naturpleje/', 'Naturpleje'],
  ['/vintertjeneste/', 'Vintertjeneste'],
  ['/priser/', 'Priser'],
  ['/beregnere/', 'Beregnere'],
  ['/om-jes/', 'Om Jes'],
];

const business = {
  '@type': 'LocalBusiness', '@id': SITE + '/#virksomhed', name: 'Rismosens Pest Control',
  description: 'Autoriseret skadedyrsbekæmper i Vordingborg og på Sydsjælland. Bekæmpelse af rotter, mus, hvepse, muldvarpe, myrer og husmår – uden gift i naturen eller vandmiljøet.',
  url: SITE + '/', telephone: '+4550501495', email: MAIL, vatID: 'DK' + CVR, image: SITE + '/assets/img/og.jpg', priceRange: '800–8.000 kr.',
  founder: { '@type': 'Person', name: 'Jes Nielsen', jobTitle: 'Autoriseret skadedyrsbekæmper' },
  address: { '@type': 'PostalAddress', addressLocality: 'Vordingborg', addressRegion: 'Sjælland', addressCountry: 'DK' },
  areaServed: [...AREAS, 'Sydsjælland'].map(n => ({ '@type': 'Place', name: n })),
  knowsAbout: ['Rottebekæmpelse', 'Musebekæmpelse', 'Hvepsebo', 'Muldvarpebekæmpelse', 'Myrebekæmpelse', 'Husmår', 'Naturpleje', 'Snerydning'],
};

function layout({ path, title, desc, body, schema = [], crumbs }) {
  const url = SITE + path;
  const graph = [{ '@type': 'WebSite', '@id': SITE + '/#website', url: SITE + '/', name: 'Rismosens Pest Control', inLanguage: 'da-DK' }, business, ...schema];
  if (crumbs) graph.push({ '@type': 'BreadcrumbList', itemListElement: [['Forside', '/'], ...crumbs].map(([n, p], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + p })) });
  const cur = p => (path === p || (p !== '/' && path.startsWith(p))) ? ' aria-current="page"' : '';
  return `<!doctype html>
<html lang="da">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#12261c">
<meta property="og:type" content="website">
<meta property="og:locale" content="da_DK">
<meta property="og:site_name" content="Rismosens Pest Control">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/assets/img/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="geo.region" content="DK-85">
<meta name="geo.placename" content="Vordingborg">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/fraunces.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/instrument-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>
</head>
<body>
<a class="skip" href="#indhold">Spring til indhold</a>
<header class="site-head">
  <div class="wrap">
    <a class="brand" href="/" aria-label="Rismosens Pest Control – forside">${logo}<div><b>Rismosens Pest Control</b><span>Autoriseret skadedyrsbekæmper</span></div></a>
    <button class="nav-toggle" aria-expanded="false" aria-controls="nav">Menu</button>
    <nav class="nav" id="nav" aria-label="Hovedmenu">
      ${NAV.map(([p, n]) => `<a href="${p}"${cur(p)}>${n}</a>`).join('\n      ')}
      <a class="btn btn-amber" href="${TEL_HREF}">${phoneIco}${TEL}</a>
    </nav>
  </div>
</header>
<main id="indhold">
${body}
</main>
<section class="cta" aria-labelledby="cta-h">
  <div class="wrap">
    <div>
      <h2 id="cta-h">Ét opkald – mange løsninger.</h2>
      <p>Ring eller skriv til Jes, og fortæl, hvad du ser og hører. Så får du en ærlig vurdering og en klar pris, før arbejdet går i gang.</p>
    </div>
    <div class="right">
      <a class="tel" href="${TEL_HREF}">${TEL}</a>
      <a class="mail" href="mailto:${MAIL}">${MAIL}</a>
    </div>
  </div>
</section>
<footer class="site-foot">
  <div class="wrap">
    <div class="cols">
      <div>
        <a class="brand" href="/">${logo.replace('#12261c', '#1b3527')}<div><b>Rismosens Pest Control</b><span>v/ Jes Nielsen</span></div></a>
        <p style="margin-top:1.2rem;max-width:22rem">Autoriseret skadedyrsbekæmper i Vordingborg og på Sydsjælland. Fra skadedyr til naturpleje – uden gift i naturen eller vandmiljøet.</p>
      </div>
      <div>
        <h4>Skadedyr</h4>
        <ul>${pests.map(p => `<li><a href="/${p.slug}/">${p.nav}</a></li>`).join('')}</ul>
      </div>
      <div>
        <h4>Mere</h4>
        <ul>
          <li><a href="/giftfri-metode/">Bekæmpelse uden gift</a></li>
          <li><a href="/naturpleje/">Naturpleje og rydning</a></li>
          <li><a href="/vintertjeneste/">Vintertjeneste</a></li>
          <li><a href="/priser/">Prisliste 2027</a></li>
          <li><a href="/beregnere/">Beregnere</a></li>
          <li><a href="/om-jes/">Om Jes</a></li>
          <li><a href="/kontakt/">Kontakt</a></li>
        </ul>
      </div>
      <div>
        <h4>Kontakt</h4>
        <ul>
          <li><a href="${TEL_HREF}">Tlf. ${TEL}</a></li>
          <li><a href="mailto:${MAIL}">${MAIL}</a></li>
          <li>CVR-nr. ${CVR}</li>
          <li style="margin-top:.8rem">Dækker ${AREAS.join(', ')} og omegn</li>
        </ul>
      </div>
    </div>
    <div class="legal"><span>© ${new Date().getFullYear()} Rismosens Pest Control · CVR ${CVR}</span><span>Autoriseret skadedyrsbekæmper · S2-autoriseret</span></div>
  </div>
</footer>
<div class="callbar"><a class="btn btn-amber" href="${TEL_HREF}">${phoneIco}Ring ${TEL}</a><a class="btn btn-ghost" style="color:#f3efe4;border-color:rgba(243,239,228,.3)" href="/kontakt/">Skriv</a></div>
<script src="/assets/site.js" defer></script>
</body>
</html>`;
}

const pages = [];
const page = p => pages.push(p);
const crumbsHtml = (c) => `<nav class="crumbs" aria-label="Brødkrumme"><a href="/">Forside</a>${c.map(([n, p], i) => i === c.length - 1 ? ` / <span>${n}</span>` : ` / <a href="${p}">${n}</a>`).join('')}</nav>`;
const head = ({ crumbs, eyebrow, h1, lead }) => `<section class="page-head"><div class="wrap">${crumbsHtml(crumbs)}<p class="eyebrow">${eyebrow}</p><h1>${h1}</h1><p class="lead">${lead}</p></div></section>`;
const faqHtml = (faq) => `<div class="faq">${faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`;
const faqSchema = (faq) => ({ '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })) });
const callBox = (t = 'Har du brug for hjælp nu?') => `<div class="box dk"><h3>${t}</h3><p class="small" style="opacity:.8">Ring til Jes – du får en ærlig vurdering og en pris, før arbejdet begynder.</p><a class="btn btn-amber" href="${TEL_HREF}">${phoneIco}${TEL}</a><a class="btn btn-ghost" style="color:#f3efe4;border-color:rgba(243,239,228,.25)" href="/kontakt/">Send en besked</a></div>`;
const promise = `<div class="box"><h3>Jes' løfter</h3><ul class="checks" style="margin:0"><li>Autoriseret skadedyrsbekæmper</li><li>Ingen gift i naturen eller vandmiljøet</li><li>Sikker for børn og kæledyr</li><li style="border:0">Klar pris, før jeg går i gang</li></ul></div>`;

/* ---------- Beregnere (genbruges på flere sider) ---------- */
const ratCalc = `<div class="calc" data-calc="rats" id="rotteberegner">
  <div class="calc-grid">
    <div>
      <h3>Rotteberegneren</h3>
      <p class="muted">Hvor mange rotter kan ét rottepar blive til? Træk i skyderne og se, hvorfor det haster.</p>
      <div class="field"><label for="r-months">Tid uden bekæmpelse <output for="months" data-suffix=" mdr."></output></label><input id="r-months" type="range" name="months" min="1" max="12" value="12"></div>
      <div class="field"><label for="r-size">Unger pr. kuld <output for="size"></output></label><input id="r-size" type="range" name="size" min="4" max="12" value="8"><p class="hint">Brune rotter får typisk 6–12 unger pr. kuld.</p></div>
      <div class="field"><label for="r-litters">Kuld pr. hun om året <output for="litters"></output></label><input id="r-litters" type="range" name="litters" min="2" max="7" value="5"><p class="hint">Med føde og ly nok: op til 5–7 kuld om året.</p></div>
      <div class="field"><label for="r-surv">Unger, der overlever <output for="survival" data-suffix=" %"></output></label><input id="r-surv" type="range" name="survival" min="20" max="100" step="5" value="60"><p class="hint">I naturen dør mange unger. I en lade med foder overlever de fleste.</p></div>
    </div>
    <div class="result" aria-live="polite">
      <span class="lbl">Ét rottepar bliver efter <span data-out="months"></span> til</span>
      <span class="big"><span data-out="total"></span></span>
      <p>rotter – hvis ingen griber ind.</p>
      <div class="bars" role="img" aria-label="Søjlediagram over bestandens vækst måned for måned"></div>
      <div class="bars-x"><span>Start</span><span data-out="end"></span></div>
      <div class="ratrow"><div><b data-out="factor"></b>så mange som ved start</div><div><b data-out="females"></b>kønsmodne hunner</div><div><b data-out="born"></b>unger født undervejs</div></div>
    </div>
  </div>
  <p class="small muted" style="margin:1.2rem 0 0">Sådan regner vi: Hunner bliver kønsmodne efter ca. 3 måneder, halvdelen af ungerne er hunner, og ingen voksne dør i perioden. Det er et teoretisk regnestykke – virkeligheden begrænses af føde, plads og fjender – men det viser, hvorfor to rotter aldrig bare er to rotter.</p>
</div>`;

const opt = (id, label, price, extra = '') => `<div class="opt"><input type="checkbox" id="p-${id}" value="${price}" data-label="${esc(label)}"${extra.includes('data-extra') ? ' data-extra="250"' : ''}><label for="p-${id}">${label}</label>${extra.replace('data-extra', '') || `<span>${price.toLocaleString('da-DK')} kr.</span>`}</div>`;
const areaSel = (id) => `<select aria-label="Areal" id="p-${id}-a"><option value="1500">Op til 1.500 m² (1.500 kr.)</option><option value="2000">Op til 3.000 m² (2.000 kr.)</option></select>`;
const priceCalc = `<div class="calc" data-calc="price" id="prisberegner">
  <div class="calc-grid">
    <div>
      <h3>Prisberegneren</h3>
      <p class="muted">Sæt flueben ved det, du har brug for – så ser du et overslag med det samme.</p>
      ${opt('rot', 'Rottebekæmpelse – standard', 1500)}
      ${opt('rotinsp', 'Rotter – bygningsinspektion', 1500)}
      ${opt('rotskyd', 'Rotteskydning, aften og nat', 800, '<input type="number" min="1" max="40" value="2" aria-label="Antal timer"><span>× 800 kr./t.</span>')}
      ${opt('mus', 'Musebekæmpelse', 1500)}
      ${opt('hveps', 'Hvepse- eller gedehamsebo', 1200, 'data-extra<select aria-label="Størrelse"><option value="1200">Almindeligt bo (1.200 kr.)</option><option value="1500">Stort bo (1.500 kr.)</option></select><input type="number" min="0" max="20" value="0" aria-label="Antal ekstra boer"><span>ekstra bo</span>')}
      ${opt('muld', 'Muldvarpe', 1500, areaSel('muld'))}
      ${opt('mose', 'Mosegrise', 1500, areaSel('mose'))}
      ${opt('myre', 'Myrer', 1500, '<select aria-label="Myrepakke"><option value="1500">Myrebasis, 3 behandlinger (1.500 kr.)</option><option value="2500">Myrefri sommer (2.500 kr.)</option><option value="3500">Myre serviceaftale (3.500 kr.)</option></select>')}
      ${opt('maar', 'Husmår inkl. opsætning af fælder', 2000)}
      ${opt('edder', 'Edderkopper – enkelt udendørs', 1500)}
      ${opt('tus', 'Tusindben og bænkebidere – enkelt udendørs', 1000)}
      ${opt('due', 'Regulering af tamduer', 800, '<input type="number" min="1" max="40" value="2" aria-label="Antal timer"><span>× 800 kr./t.</span>')}
      ${opt('drone', 'Droneinspektion', 2000)}
    </div>
    <div class="result" aria-live="polite" style="position:sticky;top:96px">
      <span class="lbl">Vejledende pris</span>
      <span class="big" data-out="sum">0 kr.</span>
      <ul class="sumlines"></ul>
      <p data-out="tip" style="margin-top:1rem"></p>
      <a class="btn btn-amber" style="margin-top:1.2rem;width:100%;justify-content:center" href="${TEL_HREF}">${phoneIco}Ring ${TEL}</a>
    </div>
  </div>
</div>`;

const mowerCalc = `<div class="calc" data-calc="mower" id="rydningsberegner">
  <div class="calc-grid">
    <div>
      <h3>Hvad koster rydningen?</h3>
      <p class="muted">Slagleklipperen koster 800 kr. i startpris og herefter 800 kr. pr. time – uanset om det er græs, brombær eller krat.</p>
      <div class="field"><label for="m-h">Anslået arbejdstid <output for="hours"></output></label><input id="m-h" type="range" name="hours" min="1" max="16" step="0.5" value="3"></div>
      <p class="small muted">Tillæg kan forekomme efter aftale ved meget ujævnt terræn, sten og rødder eller ekstra vanskelig adgang.</p>
    </div>
    <div class="result" aria-live="polite"><span class="lbl">Overslag</span><span class="big" data-out="sum"></span><p>Startpris 800 kr. + timer á 800 kr. Ring, så vurderer Jes timeforbruget ud fra arealet.</p></div>
  </div>
</div>`;

const snowCalc = `<div class="calc" data-calc="snow" id="sneberegner">
  <div class="calc-grid">
    <div>
      <h3>Abonnement eller pr. gang?</h3>
      <p class="muted">Ingen ved, hvor meget sne vinteren bringer. Se, hvor mange snefald der skal til, før et abonnement kan betale sig.</p>
      <div class="field"><label for="s-type">Hvad skal ryddes?</label><select id="s-type" name="type"><option value="hus">Parcelhus – fortov</option><option value="lille">Lille virksomhed (op til 500 m²)</option><option value="mellem">Mellemstor virksomhed (500–1.500 m²)</option><option value="stor">Stor virksomhed / boligforening (1.500–3.000 m²+)</option></select></div>
      <div class="field"><label for="s-n">Forventede rydninger i sæsonen <output for="n"></output></label><input id="s-n" type="range" name="n" min="0" max="30" value="6"></div>
    </div>
    <div class="result" aria-live="polite"><span class="lbl">Billigste løsning</span><span class="big" data-out="sum"></span><ul class="sumlines"></ul><p data-out="tip" style="margin-top:1rem"></p></div>
  </div>
</div>`;

const quiz = `<div class="calc" data-calc="quiz" id="skadedyrsguide"><h3>Hvilket skadedyr har jeg?</h3><p class="muted">Svar på to spørgsmål, og få et kvalificeret bud.</p><div class="quiz-body" aria-live="polite"><noscript>Guiden kræver JavaScript. Ring på ${TEL}, så hjælper Jes dig med at finde ud af det.</noscript></div></div>`;

/* ---------- Forside ---------- */
const homeFaq = [
  ['Hvad koster skadedyrsbekæmpelse?', 'De fleste opgaver koster mellem 1.200 og 2.000 kr. Rotte- og musebekæmpelse koster 1.500 kr., et hvepsebo fjernes for 1.200 kr., og muldvarpebekæmpelse koster 1.500 kr. for haver op til 1.500 m². Se hele <a href="/priser/">prislisten for 2027</a>.'],
  ['Bruger I gift?', 'Der kommer ingen gift i naturen eller vandmiljøet. Rotter, mus, muldvarpe, mosegrise og husmår bekæmpes med fælder, regulering og sikring af bygningen i stedet for udlagt gift. Læs mere om <a href="/giftfri-metode/">metoden</a>.'],
  ['Hvilke områder dækker Rismosens Pest Control?', 'Jes kører i Vordingborg, Nyråd, Ørslev, Præstø, på Møn og i resten af Sydsjælland. Er du i tvivl, om du bor inden for området, så ring på 50 50 14 95.'],
  ['Skal jeg anmelde rotter til kommunen?', 'Ja. Ser du rotter eller tegn på rotter, har du pligt til at anmelde det til din kommune. Jes kan hjælpe med bekæmpelse, inspektion og ikke mindst med at sikre bygningen, så de ikke kommer igen.'],
  ['Er behandlingen sikker for børn og kæledyr?', 'Ja. Netop fordi der ikke lægges gift ud i naturen, er der ingen risiko for, at hunden, katten eller børnene får fat i det.'],
  ['Hvor hurtigt kan I komme?', 'Hurtig udrykning er en del af servicen. Ring, så aftaler vi et tidspunkt – akutte problemer som hvepsebo ved en terrassedør kommer forrest i køen.'],
];

page({
  path: '/', title: 'Rismosens Pest Control – Skadedyrsbekæmper i Vordingborg og på Sydsjælland',
  desc: 'Autoriseret skadedyrsbekæmper i Vordingborg, Præstø, Møn og på Sydsjælland. Rotter, mus, hvepsebo, muldvarpe, myrer og husmår – uden gift i naturen. Ring 50 50 14 95.',
  schema: [faqSchema(homeFaq)],
  body: `
<section class="hero">
  <div class="wrap">
    <div class="hero-grid">
      <div>
        <p class="eyebrow">Autoriseret skadedyrsbekæmper · Vordingborg &amp; Sydsjælland</p>
        <h1>Skadedyr? <em>Det klarer jeg</em> – uden gift i naturen.</h1>
        <p class="lead">Jeg hedder Jes Nielsen. Jeg bekæmper rotter, mus, hvepse, muldvarpe og alt det andet, der ikke hører hjemme i dit hus, din have eller din virksomhed. Hurtigt, diskret – og uden at efterlade gift til rovfugle, kæledyr eller vandløb.</p>
        <div class="cta-row">
          <a class="btn btn-amber" href="${TEL_HREF}">${phoneIco}Ring ${TEL}</a>
          <a class="btn btn-ghost" href="/priser/">Se priser for 2027</a>
        </div>
      </div>
      <figure class="hero-photo">
        ${IMG.mark({ eager: true, sizes: '(max-width:860px) 90vw, 40vw' })}
        <div class="stamp"><b>Ingen gift</b>i naturen eller vandmiljøet. Sikkert for børn og kæledyr.</div>
      </figure>
    </div>
    <div class="facts">
      <div><b>Autoriseret</b>skadedyrsbekæmper og S2-autoriseret</div>
      <div><b>Fangstgaranti</b>på muldvarpe i din have</div>
      <div><b>Hurtig udrykning</b>i hele Sydsjælland, året rundt</div>
      <div><b>Faste priser</b>du kender, før jeg går i gang</div>
    </div>
  </div>
</section>

<section class="tint">
  <div class="wrap">
    <div class="sec-head">
      <div><p class="eyebrow">Sådan plejer det at begynde</p><h2>Først er det bare <em>en lyd på loftet.</em></h2></div>
      <p class="lead">Skadedyr melder sig sjældent med et brag. De melder sig med små tegn – og jo tidligere du reagerer, jo nemmere og billigere er de at komme af med.</p>
    </div>
    <div class="story">
      <article><div><h3>Et tegn, du ikke kan ryste af dig</h3><p>En kradsen bag væggen klokken tre om natten. Et nyt jordskud midt på plænen. Hvepse, der flyver i fast rutefart ind under tagudhænget. Du ved godt, at det ikke går over af sig selv.</p></div></article>
      <article><div><h3>Ét opkald</h3><p>Du ringer på ${TEL} og fortæller, hvad du ser og hører. Ofte kan jeg allerede i telefonen sige, hvad det drejer sig om, hvad det koster, og hvornår jeg kan være der.</p></div></article>
      <article><div><h3>Jeg finder årsagen – ikke kun dyret</h3><p>Jeg gennemgår stedet, finder adgangsvejene og vælger den metode, der passer: fælder, regulering eller målrettet behandling. Aldrig gift lagt ud i naturen.</p></div></article>
      <article><div><h3>Ro i huset igen</h3><p>Når problemet er løst, får du råd om, hvordan du undgår, at det kommer tilbage – lukning af adgangsveje, sikring af bygningen og en serviceaftale, hvis det giver mening.</p></div></article>
    </div>
  </div>
</section>

<section id="skadedyr">
  <div class="wrap">
    <div class="sec-head">
      <div><p class="eyebrow">Skadedyrsbekæmpelse</p><h2>Hvad er det, <em>der plager dig?</em></h2></div>
      <p class="lead">Vælg dit skadedyr og se tegn, metode og pris. Er du i tvivl, så prøv <a href="/beregnere/#skadedyrsguide">skadedyrsguiden</a>.</p>
    </div>
    <div class="grid">
      ${pests.map((p, i) => `<a href="/${p.slug}/"><span class="n">${String(i + 1).padStart(2, '0')}</span><h3>${p.nav}</h3><p>${p.teaser}</p><div class="pr"><span>${p.from}</span><span>Læs mere</span></div></a>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="dark">
  <div class="wrap">
    <div class="split">
      <figure>${IMG.arbejde()}<figcaption class="cap">Jes på arbejde: rotteregulering med luftriffel og termisk sigte i en affaldshal.</figcaption></figure>
      <div>
        <p class="eyebrow">Overbevisningen</p>
        <p class="bigquote">Gift forsvinder ikke, bare fordi rotten gør. <em>Den vandrer videre</em> – til uglen, ræven, katten og åen.</p>
        <p class="lead" style="margin-top:1.6rem">Derfor arbejder jeg uden gift i naturen og vandmiljøet. Udendørs regulerer jeg rotter med luftriffel og termisk sigte – hurtigt, humant og præcist. Muldvarpe, mosegrise og husmår fanges i fælder. Og bagefter lukker vi hullerne, så problemet ikke kommer igen.</p>
        <div class="cta-row"><a class="btn btn-amber" href="/giftfri-metode/">Læs om metoden</a></div>
      </div>
    </div>
    <div class="principles">
      <div><h3>Præcist frem for bredt</h3><p>Jeg går efter det dyr, der er problemet – ikke alt det liv, der tilfældigvis er i nærheden.</p></div>
      <div><h3>Humant frem for langsomt</h3><p>Et skadedyr skal aflives hurtigt. Ikke dø over flere dage bag en væg.</p></div>
      <div><h3>Årsag frem for symptom</h3><p>Forebyggelse, sikring af bygninger og lukning af adgangsveje er en del af opgaven.</p></div>
    </div>
  </div>
</section>

<section>
  <div class="wrap">
    <div class="sec-head">
      <div><p class="eyebrow">Prøv selv</p><h2>To rotter er <em>aldrig bare to rotter.</em></h2></div>
      <p class="lead">En rotte bliver kønsmoden på få måneder og får kuld efter kuld. Se, hvad der sker, hvis du venter – og find flere <a href="/beregnere/">beregnere her</a>.</p>
    </div>
    ${ratCalc}
  </div>
</section>

<section class="tint">
  <div class="wrap">
    <div class="sec-head"><div><p class="eyebrow">Forløbet</p><h2>Fra første opkald til <em>løst problem.</em></h2></div><p class="lead">Ingen overraskelser. Du ved, hvad der skal ske, og hvad det koster.</p></div>
    <ol class="steps">
      <li><h3>Ring eller skriv</h3><p>Fortæl, hvad du oplever. Du får en vurdering og en pris med det samme.</p></li>
      <li><h3>Inspektion</h3><p>Jeg finder ud af, hvilket dyr det er, hvor mange – og hvordan de kommer ind.</p></li>
      <li><h3>Bekæmpelse</h3><p>Effektive og lovlige metoder, valgt efter stedet. Uden gift i naturen.</p></li>
      <li><h3>Sikring</h3><p>Adgangsveje lukkes, og du får konkrete råd, så de ikke vender tilbage.</p></li>
    </ol>
  </div>
</section>

<section>
  <div class="wrap">
    <div class="sec-head"><div><p class="eyebrow">Fra skadedyr til naturpleje</p><h2>Jeg klarer også <em>det, der gror og det, der falder.</em></h2></div><p class="lead">Mange kunder begynder med et hvepsebo og ender med at ringe, når brombærrene har overtaget skellet, eller sneen lukker indkørslen.</p></div>
    <div class="cards">
      <div class="card"><h3>Rydning og naturpleje</h3><p>Fjernstyret slagleklipper på bælter til græs, brombær, krat og siv – også hvor det er stejlt og vådt. Bekæmpelse af vild pastinak og pleje af naturarealer til vildtet.</p><a class="arrow" href="/naturpleje/">Se naturpleje</a></div>
      <div class="card"><h3>Vintertjeneste</h3><p>Snerydning, saltning og grusning med ATV og sneslynge. Beredskab døgnet rundt fra 1. november til 31. marts – for både parcelhuse, virksomheder og boligforeninger.</p><a class="arrow" href="/vintertjeneste/">Se vintertjeneste</a></div>
      <div class="card"><h3>Droneinspektion og sprøjtning</h3><p>Inspektion fra luften af tage, bygninger og arealer. Og S2-autoriseret sprøjtning af ukrudt, svampe og skadedyr, hvor det er den rigtige løsning.</p><a class="arrow" href="/naturpleje/#drone">Læs mere</a></div>
    </div>
  </div>
</section>

<section class="dark">
  <div class="wrap">
    <div class="split top">
      <div>
        <p class="eyebrow">Hvor arbejder jeg?</p>
        <h2>Lokalt i Vordingborg og <em>på hele Sydsjælland.</em></h2>
        <p class="lead">Jeg kører dagligt i ${AREAS.slice(0, 4).join(', ')} og på Møn – og i omegnen, når der er brug for det. Lokal service betyder kort vej, når det haster.</p>
        <ul class="tags">${[...AREAS, 'Sydsjælland'].map(a => `<li>${a}</li>`).join('')}</ul>
      </div>
      <div>
        <h3>Private, landbrug og erhverv</h3>
        <ul class="checks">
          <li>Parcelhuse, villaer og sommerhuse</li>
          <li>Landbrug, gårde, stalde og lader</li>
          <li>Lagerhaller og erhvervsejendomme</li>
          <li>Genbrugspladser, rideskoler og planteskoler</li>
          <li>Dyrehaver og zoologiske haver</li>
          <li>Institutioner og offentlige områder</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section>
  <div class="wrap">
    <div class="split">
      <div>
        <p class="eyebrow">Manden bag</p>
        <h2>Når du ringer, <em>er det Jes, der tager den.</em></h2>
        <p class="lead">Rismosens Pest Control er ikke et callcenter. Det er én mand med autorisationen i orden, respekt for naturen og en telefon, han selv tager.</p>
        <p>Det er også Jes, der kommer ud til dig, og Jes, der står på mål for resultatet. Professionel og diskret service – og høj kvalitet hver gang.</p>
        <div class="cta-row"><a class="btn btn-ink" href="/om-jes/">Mød Jes</a></div>
      </div>
      <figure>${IMG.portraet()}</figure>
    </div>
  </div>
</section>

<section class="tint">
  <div class="wrap narrow">
    <p class="eyebrow">Ofte stillede spørgsmål</p>
    <h2>Godt at vide, <em>før du ringer.</em></h2>
    ${faqHtml(homeFaq)}
  </div>
</section>`,
});

/* ---------- Skadedyr: oversigt + undersider ---------- */
page({
  path: '/skadedyrsbekaempelse/', title: 'Skadedyrsbekæmpelse på Sydsjælland | Rismosens Pest Control',
  desc: 'Professionel skadedyrsbekæmpelse i Vordingborg, Præstø og på Møn: rotter, mus, hvepse, muldvarpe, mosegrise, myrer, husmår, duer og egeprocessionsspinder.',
  crumbs: [['Skadedyrsbekæmpelse', '/skadedyrsbekaempelse/']],
  body: `${head({ crumbs: [['Skadedyrsbekæmpelse', '/skadedyrsbekaempelse/']], eyebrow: 'Skadedyrsbekæmpelse', h1: 'Alle skadedyr. <em>Én telefon.</em>', lead: 'Uanset om du er privat boligejer, landmand, virksomhed eller sommerhusejer, får du hurtig udrykning, professionel rådgivning og en løsning, der holder. Vælg dit skadedyr herunder.' })}
<section style="padding-top:0"><div class="wrap">
  <div class="grid">${pests.map((p, i) => `<a href="/${p.slug}/"><span class="n">${String(i + 1).padStart(2, '0')}</span><h3>${p.nav}</h3><p>${p.teaser}</p><div class="pr"><span>${p.from}</span><span>Læs mere</span></div></a>`).join('')}</div>
  <p class="mt muted">Har du et andet skadedyr? Jeg bekæmper også andre arter efter aftale – ring på <a href="${TEL_HREF}">${TEL}</a>.</p>
</div></section>
<section class="tint"><div class="wrap">${quiz}</div></section>
<section><div class="wrap">
  <div class="sec-head"><div><p class="eyebrow">Mere end én opgave?</p><h2>Premium-pakken: <em>et helt år uden skadedyr.</em></h2></div><p class="lead">Ét års abonnement på skadedyrsbekæmpelse for 8.000 kr. Til dig, der vil have ro i maven og én fast mand at ringe til.</p></div>
  <div class="cards">
    <div class="card"><h3>Serviceaftaler</h3><p>Faste aftaler til både private og erhverv med løbende tilsyn og bekæmpelse.</p></div>
    <div class="card"><h3>Udvidet inspektion</h3><p>Grundig gennemgang og rådgivning, fx før et hus- eller sommerhuskøb.</p></div>
    <div class="card"><h3>Forebyggelse og sikring</h3><p>Sikring af ejendomme, så skadedyrene slet ikke kommer ind.</p></div>
  </div>
</div></section>`,
});

for (const p of pests) {
  const c = [['Skadedyrsbekæmpelse', '/skadedyrsbekaempelse/'], [p.nav, `/${p.slug}/`]];
  const others = pests.filter(x => x !== p).slice(0, 8);
  page({
    path: `/${p.slug}/`, title: p.title, desc: p.desc, crumbs: c,
    schema: [faqSchema(p.faq), { '@type': 'Service', name: p.service, serviceType: p.service, provider: { '@id': SITE + '/#virksomhed' }, areaServed: [...AREAS, 'Sydsjælland'], url: `${SITE}/${p.slug}/` }],
    body: `${head({ crumbs: c, eyebrow: p.eyebrow, h1: p.h1, lead: p.lead })}
<section style="padding-top:0"><div class="wrap layout">
  <div class="prose">
    <h2>Tegn på ${p.signsOf}</h2>
    <ul>${p.signs.map(s => `<li>${s}</li>`).join('')}</ul>
    ${p.note ? `<div class="note">${p.note}</div>` : ''}
    <h2>Sådan gør jeg</h2>
    ${p.method}
    ${p.photos ? `<div class="gallery mt">${p.photos.map(k => `<figure>${IMG[k]({ sizes: '(max-width:860px) 50vw, 25vw' })}</figure>`).join('')}</div>${p.photoCap ? `<p class="cap">${p.photoCap}</p>` : ''}` : ''}
    <h2>Priser 2027</h2>
    <div class="tscroll"><table class="ptable"><thead><tr><th>Ydelse</th><th>Pris</th></tr></thead><tbody>${p.prices.map(([a, b, s]) => `<tr><td>${a}${s ? `<small>${s}</small>` : ''}</td><td>${b}</td></tr>`).join('')}</tbody></table></div>
    <p class="small muted" style="margin-top:.8rem">Større eller særlige opgaver får et skræddersyet tilbud. Se hele <a href="/priser/">prislisten</a>.</p>
    ${p.extra || ''}
    <h2>Spørgsmål og svar</h2>
    ${faqHtml(p.faq)}
  </div>
  <aside class="aside">${callBox()}${promise}<div class="box"><h3>Andre skadedyr</h3><ul class="checks" style="margin:0">${others.map(o => `<li><a href="/${o.slug}/">${o.nav}</a></li>`).join('')}</ul></div></aside>
</div></section>
${p.slug === 'rottebekaempelse' ? `<section class="tint"><div class="wrap">${ratCalc}</div></section>` : ''}`,
  });
}

/* ---------- Giftfri metode ---------- */
const giftFaq = [
  ['Virker bekæmpelse uden gift lige så godt?', 'Ja – og ofte bedre på den lange bane. Gift fjerner dyrene, men ikke årsagen. Når adgangsvejene lukkes, og bestanden reguleres målrettet, løser man problemet i stedet for at udskyde det.'],
  ['Hvorfor er rottegift et problem for naturen?', 'De mest brugte rottegifte virker langsomt. En forgiftet gnaver lever i flere dage og bliver et let bytte. Sådan ender giften i ugler, rovfugle, ræve, mår og katte – det kaldes sekundær forgiftning, og danske undersøgelser har fundet rester af rottegift i en stor del af de undersøgte rovdyr og rovfugle.'],
  ['Bruger I slet ingen bekæmpelsesmidler?', 'Jeg lægger ikke gift ud i naturen eller vandmiljøet. Ved fx hvepsebo, myrer og sprøjteopgaver bruges godkendte midler målrettet, i små mængder og kun dér, hvor de skal virke – udført med autorisation.'],
  ['Er luftriffel en lovlig metode til rotter?', 'Ja. Regulering udføres med de nødvendige tilladelser og efter gældende regler. Med termisk sigte kan rotterne ses i mørke, og hvert skud afgives kontrolleret og præcist.'],
];
page({
  path: '/giftfri-metode/', title: 'Skadedyrsbekæmpelse uden gift i naturen | Rismosens Pest Control',
  desc: 'Ingen gift i naturen eller vandmiljøet. Læs hvorfor Jes Nielsen bekæmper rotter med luftriffel og termisk sigte, fælder og sikring – sikkert for børn og kæledyr.',
  crumbs: [['Uden gift', '/giftfri-metode/']], schema: [faqSchema(giftFaq)],
  body: `${head({ crumbs: [['Uden gift', '/giftfri-metode/']], eyebrow: 'Metode og overbevisning', h1: 'Ingen gift i naturen <em>eller vandmiljøet.</em>', lead: 'Det står på alt, hvad jeg sender ud – og det er ikke et slogan. Det er en beslutning om, hvordan arbejdet skal gøres. Her er hvorfor, og hvad jeg gør i stedet.' })}
<section style="padding-top:0"><div class="wrap split top">
  <div class="prose">
    <h2>Giften stopper ikke ved rotten</h2>
    <p>Klassisk rottegift er blodfortyndende og virker langsomt. Det er med vilje: Rotten skal ikke nå at forbinde maddingen med faren. Men det betyder også, at en forgiftet rotte eller mus lever i dagevis – sløv, ude i det åbne og nem at fange.</p>
    <p>Den, der fanger den, får giften med. En ugle. En tårnfalk. En ræv, en husmår, naboens kat. Giften ophobes op gennem fødekæden, og danske undersøgelser har fundet rester af rottegift i en stor del af de rovfugle og rovdyr, man har undersøgt. Dyr, der dør ude, og gift, der ligger forkert, kan desuden ende i jord, dræn og vandløb.</p>
    <p>De dyr, giften rammer, er netop dem, der selv holder gnavere nede. Et uglepar tager et stort antal mus og rotter på et år – helt gratis.</p>
    <h2>Det gør jeg i stedet</h2>
    <h3>Luftriffel med termisk sigte</h3>
    <p>Udendørs – på gårde, i lader, lagerhaller, på genbrugspladser og i dyrehaver – regulerer jeg rotter med luftriffel og termisk sigte, typisk aften og nat, når rotterne er fremme. Det termiske sigte viser dyrenes varme i mørket. Metoden er hurtig, human og præcis: Dyret dør med det samme, og der efterlades intet, som andre dyr kan blive syge af.</p>
    <h3>Fælder</h3>
    <p>Muldvarpe, mosegrise, mus, husmår og tamduer bekæmpes med fælder. En fælde rammer kun det dyr, den er sat til, og den virker med det samme. På muldvarpe giver jeg fangstgaranti.</p>
    <h3>Sikring og forebyggelse</h3>
    <p>Den mest giftfri bekæmpelse er den, der aldrig bliver nødvendig. Derfor hører rådgivning, sikring af bygninger og lukning af adgangsveje med til opgaven. Rotter og mus kommer, fordi der er føde, ly og en vej ind. Fjerner man det, bliver de væk.</p>
    <h3>Målrettet, når midler er nødvendige</h3>
    <p>Et hvepsebo i hulmuren eller en myrekoloni under terrassen kan ikke fanges i en fælde. Her bruger jeg godkendte midler – målrettet, i små mængder og kun dér, hvor de skal virke. Jeg er S2-autoriseret, og det er din sikkerhed for, at det bliver gjort korrekt.</p>
    <div class="note"><p><strong>Kort sagt:</strong> Miljøvenlige løsninger. Sikkert for børn og kæledyr. Ingen gift i naturen eller vandmiljøet.</p></div>
  </div>
  <div style="display:grid;gap:1.5rem">
    <figure>${IMG.arbejde()}<figcaption class="cap">Rotteregulering med luftriffel og termisk sigte.</figcaption></figure>
    <figure>${IMG.faelde1()}<figcaption class="cap">Muldvarpefælde – virker kun dér, hvor den står.</figcaption></figure>
  </div>
</div></section>
<section class="dark"><div class="wrap">
  <p class="eyebrow">Tre principper</p><h2>Sådan vælger jeg <em>metode.</em></h2>
  <div class="principles">
    <div><h3>Præcist</h3><p>Indsatsen skal ramme skadedyret – ikke pindsvinet, uglen eller hunden.</p></div>
    <div><h3>Humant</h3><p>Dyr skal aflives hurtigt og uden unødig lidelse. Også skadedyr.</p></div>
    <div><h3>Holdbart</h3><p>Når årsagen fjernes, behøver du ikke ringe igen om tre måneder.</p></div>
  </div>
</div></section>
<section><div class="wrap narrow"><p class="eyebrow">Spørgsmål og svar</p><h2>Om gift og <em>alternativerne.</em></h2>${faqHtml(giftFaq)}</div></section>`,
});

/* ---------- Naturpleje ---------- */
page({
  path: '/naturpleje/', title: 'Naturpleje, rydning af krat og droneinspektion | Rismosens Pest Control',
  desc: 'Rydning af græs, brombær, krat og siv med fjernstyret slagleklipper fra 800 kr. pr. time. Bekæmpelse af vild pastinak, S2-sprøjtning og droneinspektion på Sydsjælland.',
  crumbs: [['Naturpleje', '/naturpleje/']],
  schema: [{ '@type': 'Service', name: 'Naturpleje og rydning med slagleklipper', provider: { '@id': SITE + '/#virksomhed' }, areaServed: [...AREAS, 'Sydsjælland'] }],
  body: `${head({ crumbs: [['Naturpleje', '/naturpleje/']], eyebrow: 'Fra skadedyr til naturpleje', h1: 'Rydning, hvor <em>andre ikke kan komme frem.</em>', lead: 'Brombær, der har overtaget skellet. Siv, der lukker søbredden. En skråning, ingen tør køre på. Med en fjernstyret slagleklipper på bælter bliver det ryddet – effektivt og sikkert.' })}
<section style="padding-top:0"><div class="wrap">
  <div class="split">
    <figure>${IMG.klipper()}<figcaption class="cap">Slagleklipperen i gang i mandshøje tagrør.</figcaption></figure>
    <div>
      <h2>Fjernstyret slagleklipper <em>med fører</em></h2>
      <p class="lead">Maskinen kører på bælter og styres på afstand. Derfor klarer den stejlt, vådt og svært terræn, hvor en traktor synker i eller vælter – og føreren står i sikkerhed.</p>
      <ul class="checks">
        <li>Græs, brombær, krat og siv</li>
        <li>Arealpleje, spor og stier</li>
        <li>Natur- og vildtpleje</li>
        <li>Grunde, marker, sommerhuse og erhvervsarealer</li>
        <li>Miljøvenlig rydning – uden sprøjtemidler</li>
      </ul>
    </div>
  </div>
  <div class="split mt-l">
    <div>
      <p class="eyebrow">Før og efter</p>
      <h2>Fra uigennemtrængeligt <em>til åbent land.</em></h2>
      <p>Materialet findeles og bliver liggende som et jævnt lag. Bagefter er arealet til at gå på – og til at holde ved lige.</p>
      <div class="tscroll"><table class="ptable"><thead><tr><th>Rydning med slagleklipper</th><th>Pris</th></tr></thead><tbody>
        <tr><td>Startpris</td><td>800 kr.</td></tr>
        <tr><td>Græs, brombær eller krat<small>Samme timepris uanset bevoksning</small></td><td>800 kr./time</td></tr>
        <tr><td>Tillæg<small>Meget ujævnt terræn, sten og rødder, ekstra vanskelig adgang</small></td><td>Efter aftale</td></tr>
      </tbody></table></div>
    </div>
    <figure>${IMG.ryddet()}<figcaption class="cap">Samme type areal efter rydning.</figcaption></figure>
  </div>
  <div class="mt-l">${mowerCalc}</div>
</div></section>
<section class="tint"><div class="wrap">
  <div class="sec-head"><div><p class="eyebrow">Natur og biodiversitet</p><h2>Pleje, der giver <em>plads til mere liv.</em></h2></div><p class="lead">Rydning handler ikke kun om at fjerne. Det handler om, hvad der får lov at komme i stedet.</p></div>
  <div class="cards">
    <div class="card"><h3>Vild pastinak</h3><p>En invasiv plante, der breder sig hurtigt langs veje og på åbne arealer og skygger alt andet væk. Plantesaften kan give forbrændinger på huden i sollys. Bekæmpelsen skåner biodiversiteten og giver hjemmehørende arter lyset tilbage.</p></div>
    <div class="card"><h3>Naturarealer til vildtet</h3><p>Pleje og åbning af arealer, så der opstår lysninger, spor og dækning til gavn for vildtet – og for alt det, der lever af det samme.</p></div>
    <div class="card"><h3>Sprøjtning – S2-autoriseret</h3><p>Hvor det er den rigtige løsning, udfører jeg sprøjtning af ukrudt, svampe og skadedyr. Med S2-autorisation, de rigtige midler og den rigtige dosering. Ring for tilbud.</p></div>
  </div>
</div></section>
<section id="drone"><div class="wrap split">
  <div>
    <p class="eyebrow">Droneinspektion</p>
    <h2>Se det hele <em>fra oven.</em></h2>
    <p class="lead">Jeg er dronepilot, og en drone ser det, man ikke kan se fra jorden: tagrygge, skorstene, tagrender, store haller og arealer, der er svære at overskue.</p>
    <ul class="checks"><li>Inspektion af tage og bygninger</li><li>Overblik over arealer før og efter rydning</li><li>Lokalisering af bo, skader og adgangsveje i højden</li></ul>
    <p><strong>Droneinspektion: 2.000 kr.</strong> (efter aftale)</p>
  </div>
  <figure>${IMG.cockpit()}<figcaption class="cap">Jes er vant til at se landskabet fra oven – også uden drone.</figcaption></figure>
</div></section>`,
});

/* ---------- Vintertjeneste ---------- */
page({
  path: '/vintertjeneste/', title: 'Snerydning og vintertjeneste i Vordingborg | Rismosens Pest Control',
  desc: 'Snerydning, saltning og grusning i Vordingborg, Nyråd, Ørslev, Præstø og på Møn. Parcelhus fra 1.000 kr. Abonnement til virksomheder og boligforeninger. Beredskab døgnet rundt.',
  crumbs: [['Vintertjeneste', '/vintertjeneste/']],
  schema: [{ '@type': 'Service', name: 'Snerydning og glatførebekæmpelse', provider: { '@id': SITE + '/#virksomhed' }, areaServed: AREAS }],
  body: `${head({ crumbs: [['Vintertjeneste', '/vintertjeneste/']], eyebrow: 'Vintertjeneste · 1. november – 31. marts', h1: 'Når sneen falder, <em>er jeg kørt.</em>', lead: 'Snerydning og glatførebekæmpelse for parcelhuse, virksomheder og boligforeninger i Vordingborg, Nyråd, Ørslev, Præstø og på Møn. Beredskab døgnet rundt i hele vintersæsonen.' })}
<section style="padding-top:0"><div class="wrap">
  <div class="facts" style="margin-top:0">
    <div><b>Hurtig udrykning</b>Klar, når sneen falder</div>
    <div><b>Driftssikker maskine</b>Honda Foreman 520 ATV med 150 cm professionel plov</div>
    <div><b>Salt og grus</b>Glatførebekæmpelse som tilvalg</div>
    <div><b>Fast kontakt</b>Du kender den, der kommer</div>
  </div>
  <div class="cards two mt-l">
    <div class="card"><p class="eyebrow">Private</p><h3>Standard parcelhus</h3><p>Jeg rydder dit fortov med sneslynge til fast pris. Indkørsel kan tilkøbes.</p>
      <div class="tscroll"><table class="ptable"><tbody><tr><td>Rydning af fortov<small>Pr. gang, fast pris</small></td><td>1.000 kr.</td></tr><tr><td>Vinterabonnement<small>Inkl. saltning</small></td><td>3.500 kr.</td></tr><tr><td>Indkørsel</td><td>Merpris</td></tr></tbody></table></div>
      <p class="small muted" style="margin-top:1rem"><strong>Saml din vej</strong> – går I flere naboer sammen, får I et billigere tilbud.</p></div>
    <div class="card"><p class="eyebrow">Erhverv og boligforeninger</p><h3>Timepris</h3><p>Til enkeltopgaver og arealer, der ikke passer i en pakke.</p>
      <div class="tscroll"><table class="ptable"><tbody><tr><td>Snerydning med ATV<small>Inkl. fører, brændstof, sneskovl og almindeligt slid</small></td><td>950 kr./time</td></tr><tr><td>Nat, weekend og helligdage</td><td>+25–50 %</td></tr><tr><td>Saltning, grusning, ekstra rydning ved kraftigt snefald</td><td>Tilvalg</td></tr></tbody></table></div>
      <p class="small muted" style="margin-top:1rem">Erhvervspriser er ekskl. moms.</p></div>
  </div>
  <div class="mt-l">
    <h2>Abonnement med <em>pris pr. udkald</em></h2>
    <div class="tscroll"><table class="ptable multi"><thead><tr><th>Kundetype</th><th>Areal (ca.)</th><th>Sæsonabonnement</th><th>Pris pr. udkald</th></tr></thead><tbody>
      <tr><td>Lille virksomhed<small>Kontor, butik, mindre ejendom</small></td><td>Op til 500 m²</td><td>5.000 kr.</td><td>700 kr.</td></tr>
      <tr><td>Mellemstor virksomhed<small>Lager, værksted, større ejendom</small></td><td>500–1.500 m²</td><td>8.000 kr.</td><td>1.000 kr.</td></tr>
      <tr><td>Stor virksomhed / boligforening<small>Industrigrund, parkeringspladser, fællesarealer</small></td><td>1.500–3.000 m²+</td><td>13.000 kr.</td><td>1.400 kr.</td></tr>
    </tbody></table></div>
    <p class="small muted" style="margin-top:.8rem">Priser er ekskl. moms. Abonnementet gælder for perioden 1. november – 31. marts.</p>
  </div>
  <div class="mt-l">
    <h2>Fast pris for <em>hele vinteren</em></h2>
    <p class="lead narrow">Inkl. alle rydninger i perioden (efter aftale). Så er budgettet det samme, uanset hvad vejret finder på.</p>
    <div class="tscroll"><table class="ptable"><tbody>
      <tr><td>Mindre virksomhed<small>Op til ca. 500 m²</small></td><td>15.000 – 20.000 kr.</td></tr>
      <tr><td>Mellemstor virksomhed<small>500–1.500 m²</small></td><td>20.000 – 35.000 kr.</td></tr>
      <tr><td>Stor virksomhed / boligforening<small>1.500 m²+</small></td><td>35.000 – 60.000 kr.</td></tr>
    </tbody></table></div>
    <ul class="checks narrow"><li>Udrykning efter aftale – fx ved 3 cm sne eller efter behov</li><li>Honda Foreman 520 ATV med 150 cm sneskovl</li><li>Fejet, brændstof og almindeligt slid</li><li>Prioriteret udrykning i hele vintersæsonen</li></ul>
  </div>
  <div class="mt-l">${snowCalc}</div>
  <div class="note mt"><p><strong>Gratis besigtigelse.</strong> Jeg kommer gerne forbi og giver et uforpligtende tilbud. Ring på <a href="${TEL_HREF}">${TEL}</a>.</p></div>
</div></section>`,
});

/* ---------- Priser ---------- */
const PR = [
  ['Rotter og mus', [['Rottebekæmpelse – standard', '1.500 kr.'], ['Rottebekæmpelse – bygningsinspektion', '1.500 kr.', 'Lovpligtig'], ['Rotteskydning', '800 kr./time', 'Aften og nat'], ['Musebekæmpelse', '1.500 kr.']]],
  ['Hvepse og gedehamse', [['Hvepsebo fjernes', '1.200 kr.'], ['Stort hvepsebo', '1.500 kr.'], ['Gedehamsebo fjernes', '1.200 kr.'], ['Stort gedehamsebo', '1.500 kr.'], ['Ekstra bo', 'Fra 250 kr.', 'Pr. bo ved samme besøg']]],
  ['Muldvarpe og mosegrise', [['Muldvarpebekæmpelse', '1.500 kr.', 'Op til 1.500 m² – med fangstgaranti'], ['Muldvarpebekæmpelse', '2.000 kr.', 'Op til 3.000 m²'], ['Mosegrisebekæmpelse', '1.500 kr.', 'Op til 1.500 m²'], ['Mosegrisebekæmpelse', '2.000 kr.', 'Op til 3.000 m²']]],
  ['Myrer', [['Myrebasis', '1.500 kr.', '3 behandlinger'], ['Myrefri sommer', '2.500 kr.'], ['Myre serviceaftale', '3.500 kr.']]],
  ['Øvrige skadedyr', [['Husmår', '2.000 kr.', 'Inkl. opsætning af fælder (efter aftale)'], ['Duebekæmpelse', '800 kr./time', 'Regulering af tamduer på ejendom eller lagerhal'], ['Edderkopper', '1.500 kr.', 'Enkelt udendørs'], ['Tusindben og bænkebidere', '1.000 kr.', 'Enkelt udendørs']]],
  ['Pakker og inspektion', [['Premium-pakke på skadedyr', '8.000 kr.', '1 års abonnement'], ['Droneinspektion', '2.000 kr.', 'Efter aftale']]],
  ['Naturpleje', [['Slagleklipper – startpris', '800 kr.'], ['Rydning af græs, brombær og krat', '800 kr./time']]],
];
page({
  path: '/priser/', title: 'Priser 2027 – Skadedyrsbekæmpelse | Rismosens Pest Control',
  desc: 'Prisliste 2027: Rottebekæmpelse 1.500 kr., hvepsebo fra 1.200 kr., muldvarp fra 1.500 kr., myrer fra 1.500 kr., husmår 2.000 kr. Prøv prisberegneren og få et overslag.',
  crumbs: [['Priser', '/priser/']],
  schema: [{ '@type': 'OfferCatalog', name: 'Prisliste 2027', itemListElement: PR.flatMap(([, rows]) => rows).filter(r => /^\d/.test(r[1]) && !r[1].includes('time')).map(([n, p, s]) => ({ '@type': 'Offer', name: s ? `${n} (${s})` : n, price: p.replace(/\D/g, ''), priceCurrency: 'DKK' })) }],
  body: `${head({ crumbs: [['Priser', '/priser/']], eyebrow: 'Prisliste 2027', h1: 'Klare priser. <em>Ingen overraskelser.</em>', lead: 'Du skal vide, hvad det koster, før jeg går i gang. Her er prislisten for 2027 – og en beregner, hvis du har brug for hjælp til mere end én ting.' })}
<section style="padding-top:0"><div class="wrap">
  ${priceCalc}
  <div class="layout mt-l">
    <div>
      ${PR.map(([t, rows]) => `<div class="pgroup"><div class="tscroll"><table class="ptable"><caption>${t}</caption><tbody>${rows.map(([a, b, s]) => `<tr><td>${a}${s ? `<small>${s}</small>` : ''}</td><td>${b}</td></tr>`).join('')}</tbody></table></div></div>`).join('')}
      <div class="pgroup"><h3>Øvrige ydelser</h3><ul class="checks"><li>Udvidet inspektion og rådgivning</li><li>Forebyggelse og sikring af ejendomme</li><li>Serviceaftaler – privat og erhverv</li><li>Bekæmpelse af flere skadedyr – efter behov</li><li><a href="/vintertjeneste/">Vintertjeneste og snerydning</a> – se særskilte priser</li></ul></div>
      <div class="note"><p><strong>Skræddersyet tilbud.</strong> Har du en større ejendom, flere skadedyr på én gang eller en opgave, der ikke står på listen? Kontakt mig, så finder vi en løsning og en pris, der passer.</p></div>
    </div>
    <aside class="aside">${callBox('Få en fast pris')}${promise}</aside>
  </div>
</div></section>`,
});

/* ---------- Beregnere ---------- */
page({
  path: '/beregnere/', title: 'Rotteberegner, prisberegner og skadedyrsguide | Rismosens Pest Control',
  desc: 'Hvor mange rotter kan et rottepar blive til på et år? Prøv rotteberegneren, find dit skadedyr med guiden, og beregn prisen på bekæmpelse, rydning og snerydning.',
  crumbs: [['Beregnere', '/beregnere/']],
  body: `${head({ crumbs: [['Beregnere', '/beregnere/']], eyebrow: 'Beregnere og guider', h1: 'Regn på det, <em>før det løber løbsk.</em>', lead: 'Fem små værktøjer, der gør dig klogere på dit problem – og på prisen for at få det løst.' })}
<section style="padding-top:0"><div class="wrap" style="display:grid;gap:2.5rem">
  <ul class="tags" style="margin:0"><li><a href="#rotteberegner">Rotteberegner</a></li><li><a href="#skadedyrsguide">Hvilket skadedyr har jeg?</a></li><li><a href="#prisberegner">Prisberegner</a></li><li><a href="#rydningsberegner">Rydning med slagleklipper</a></li><li><a href="#sneberegner">Snerydning</a></li></ul>
  ${ratCalc}
  ${quiz}
  ${priceCalc}
  ${mowerCalc}
  ${snowCalc}
</div></section>`,
});

/* ---------- Om Jes ---------- */
page({
  path: '/om-jes/', title: 'Om Jes Nielsen – manden bag Rismosens Pest Control',
  desc: 'Mød Jes Nielsen: autoriseret skadedyrsbekæmper, S2-autoriseret og dronepilot. Lokal i Vordingborg og på Sydsjælland – og overbevist om, at gift ikke hører hjemme i naturen.',
  crumbs: [['Om Jes', '/om-jes/']],
  schema: [{ '@type': 'Person', name: 'Jes Nielsen', jobTitle: 'Autoriseret skadedyrsbekæmper', worksFor: { '@id': SITE + '/#virksomhed' }, image: SITE + '/assets/img/jes-portraet.jpg' }],
  body: `${head({ crumbs: [['Om Jes', '/om-jes/']], eyebrow: 'Manden bag', h1: 'Jes Nielsen. <em>Det er mig, du får fat i.</em>', lead: 'Rismosens Pest Control er et enmandsfirma. Det betyder, at den, der tager telefonen, også er den, der kommer – og den, der står inde for arbejdet bagefter.' })}
<section style="padding-top:0"><div class="wrap split top">
  <figure>${IMG.portraet({ eager: true })}</figure>
  <div class="prose">
    <h2>Fra skadedyr til naturpleje</h2>
    <p>Jeg er autoriseret skadedyrsbekæmper og arbejder lokalt i Vordingborg og på Sydsjælland. Mine kunder er parcelhusejere, sommerhusejere, landmænd, virksomheder, genbrugspladser, rideskoler – og en dyrehave og en zoo ind imellem.</p>
    <p>Det, de har til fælles, er, at de gerne vil af med et problem uden at få et nyt. Derfor arbejder jeg uden gift i naturen og vandmiljøet, og derfor bruger jeg lige så meget tid på at finde ud af, <em>hvorfor</em> dyrene er der, som på at fjerne dem.</p>
    <h2>Mest tid udenfor</h2>
    <p>Jeg har altid været mest udenfor. Det er nok også derfor, arbejdet er vokset: fra rotter og hvepsebo til rydning af krat og siv, pleje af naturarealer til vildtet, bekæmpelse af vild pastinak – og snerydning, når vinteren melder sig. Ét opkald, mange løsninger.</p>
    <h2>Papirerne i orden</h2>
    <ul class="checks"><li>Autoriseret skadedyrsbekæmper</li><li>S2-autoriseret til sprøjtning af ukrudt, svampe og skadedyr</li><li>Dronepilot – inspektion fra luften</li><li style="border:0">CVR-nr. ${CVR}</li></ul>
    <div class="cta-row"><a class="btn btn-amber" href="${TEL_HREF}">${phoneIco}Ring ${TEL}</a><a class="btn btn-ghost" href="/giftfri-metode/">Læs om metoden</a></div>
  </div>
</div></section>
<section class="tint"><div class="wrap">
  <div class="cards">
    <figure>${IMG.mark({ sizes: '(max-width:860px) 100vw, 33vw' })}<figcaption class="cap">På post i markskellet.</figcaption></figure>
    <figure>${IMG.arbejde({ sizes: '(max-width:860px) 100vw, 33vw' })}<figcaption class="cap">Rotteregulering i en affaldshal.</figcaption></figure>
    <figure>${IMG.skipper({ sizes: '(max-width:860px) 100vw, 33vw' })}<figcaption class="cap">Fyraften.</figcaption></figure>
  </div>
</div></section>
<section class="dark"><div class="wrap">
  <p class="eyebrow">Derfor vælger kunderne Jes</p>
  <div class="principles" style="margin-top:0;grid-template-columns:repeat(auto-fit,minmax(13rem,1fr))">
    <div><h3>Autoriseret</h3><p>Uddannelse og autorisation er på plads.</p></div>
    <div><h3>Hurtig udrykning</h3><p>Lokal – og derfor tæt på.</p></div>
    <div><h3>Diskret</h3><p>Professionel service uden postyr.</p></div>
    <div><h3>Lovlige metoder</h3><p>Effektive og efter reglerne.</p></div>
    <div><h3>Kvalitet hver gang</h3><p>Også på den lille opgave.</p></div>
  </div>
</div></section>`,
});

/* ---------- Kontakt ---------- */
page({
  path: '/kontakt/', title: 'Kontakt – ring 50 50 14 95 | Rismosens Pest Control',
  desc: 'Kontakt Rismosens Pest Control på telefon 50 50 14 95 eller rismosen@gmail.com. Autoriseret skadedyrsbekæmper i Vordingborg, Præstø, Møn og på Sydsjælland.',
  crumbs: [['Kontakt', '/kontakt/']],
  body: `${head({ crumbs: [['Kontakt', '/kontakt/']], eyebrow: 'Kontakt', h1: 'Ring i dag – <em>jeg hjælper året rundt.</em>', lead: 'Det hurtigste er at ringe. Fanger du mig ikke, er jeg sikkert ude hos en kunde – læg en besked eller skriv, så vender jeg tilbage.' })}
<section style="padding-top:0"><div class="wrap split top">
  <div>
    <div class="box dk" style="padding:2rem"><p class="eyebrow" style="color:#f0c04f">Telefon</p><a href="${TEL_HREF}" style="font-family:var(--serif);font-size:clamp(2.2rem,5vw,3.2rem);text-decoration:none;line-height:1;display:block">${TEL}</a><p style="margin:1.4rem 0 0;opacity:.8">E-mail: <a href="mailto:${MAIL}">${MAIL}</a><br>CVR-nr. ${CVR}<br>Jes Nielsen</p></div>
    <h3 class="mt">Dækningsområde</h3>
    <ul class="tags">${[...AREAS, 'Sydsjælland'].map(a => `<li>${a}</li>`).join('')}</ul>
    <h3 class="mt">Gør opkaldet nemt</h3>
    <ul class="checks"><li>Hvad ser eller hører du – og hvor?</li><li>Hvor længe har det stået på?</li><li>Er det bolig, sommerhus, landbrug eller erhverv?</li><li>Tag gerne et billede, du kan sende</li></ul>
  </div>
  <form class="calc" name="kontakt" method="POST" action="/tak/" data-netlify="true" netlify-honeypot="website">
    <input type="hidden" name="form-name" value="kontakt">
    <h3>Send en besked</h3>
    <p class="hp"><label>Udfyld ikke dette felt <input name="website" tabindex="-1" autocomplete="off"></label></p>
    <div class="form-grid">
      <div><label for="f-navn">Navn</label><input id="f-navn" type="text" name="navn" required autocomplete="name"></div>
      <div><label for="f-tlf">Telefon</label><input id="f-tlf" type="tel" name="telefon" required autocomplete="tel"></div>
      <div><label for="f-mail">E-mail</label><input id="f-mail" type="email" name="email" autocomplete="email"></div>
      <div><label for="f-by">Postnr. og by</label><input id="f-by" type="text" name="by" autocomplete="address-level2"></div>
      <div class="full"><label for="f-emne">Hvad drejer det sig om?</label><select id="f-emne" name="emne"><option>Rotter</option><option>Mus</option><option>Hvepse eller gedehamse</option><option>Muldvarpe eller mosegrise</option><option>Myrer</option><option>Husmår</option><option>Duer</option><option>Edderkopper og kryb</option><option>Egeprocessionsspinder</option><option>Naturpleje / rydning</option><option>Vintertjeneste</option><option>Droneinspektion</option><option>Andet</option></select></div>
      <div class="full"><label for="f-besked">Besked</label><textarea id="f-besked" name="besked" required placeholder="Fortæl kort, hvad du oplever"></textarea></div>
      <div class="full"><button class="btn btn-ink" type="submit">Send besked</button><p class="small muted" style="margin:.9rem 0 0">Dine oplysninger bruges kun til at besvare din henvendelse.</p></div>
    </div>
  </form>
</div></section>`,
});

page({
  path: '/tak/', title: 'Tak for din besked | Rismosens Pest Control', desc: 'Tak for din henvendelse til Rismosens Pest Control.', noindex: true,
  body: `<section class="page-head"><div class="wrap narrow"><p class="eyebrow">Modtaget</p><h1>Tak – <em>jeg vender tilbage.</em></h1><p class="lead">Din besked er sendt. Haster det, så ring på <a href="${TEL_HREF}">${TEL}</a>.</p><div class="cta-row"><a class="btn btn-ink" href="/">Til forsiden</a></div></div></section>`,
});
page({
  path: '/404.html', title: 'Siden blev ikke fundet | Rismosens Pest Control', desc: 'Siden findes ikke.', noindex: true,
  body: `<section class="page-head"><div class="wrap narrow"><p class="eyebrow">404</p><h1>Den side <em>er stukket af.</em></h1><p class="lead">Måske er den flyttet. Prøv forsiden – eller ring, hvis det er et skadedyr, du leder efter.</p><div class="cta-row"><a class="btn btn-ink" href="/">Til forsiden</a><a class="btn btn-ghost" href="/skadedyrsbekaempelse/">Se skadedyr</a></div></div></section>`,
});

/* ---------- Skriv filer ---------- */
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(join(root, 'src/assets'), join(out, 'assets'), { recursive: true });
for (const p of pages) {
  let html = layout(p);
  if (p.noindex) html = html.replace('<link rel="canonical"', '<meta name="robots" content="noindex">\n<link rel="canonical"');
  const file = p.path.endsWith('.html') ? join(out, p.path) : join(out, p.path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}
const today = new Date().toISOString().slice(0, 10);
writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter(p => !p.noindex).map(p => `  <url><loc>${SITE}${p.path}</loc><lastmod>${today}</lastmod><priority>${p.path === '/' ? '1.0' : '0.8'}</priority></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
writeFileSync(join(out, 'favicon.svg'), logo.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ').replace(' aria-hidden="true"', ''));
console.log(`Byggede ${pages.length} sider til dist/`);
