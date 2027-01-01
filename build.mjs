// Statisk site-generator for Rismosens Pest Control. Ingen afhængigheder.
// Kør: node build.mjs  →  skriver det færdige site til dist/
import { mkdirSync, writeFileSync, rmSync, cpSync, readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pests } from './src/pests.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, 'dist');
const SITE = 'https://www.rismosens.dk';
const TEL = '50 50 14 95', TEL_HREF = 'tel:+4550501495', MAIL = 'rismosen@gmail.com', CVR = '25801598';
const AREAS = ['Vordingborg', 'Nyråd', 'Ørslev', 'Præstø', 'Møn'];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

/* ---------- Ikoner (24×24, streg) ---------- */
const I = {
  phone: 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z',
  mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
  check: 'M5 12.5l4.5 4.5L19 7',
  x: 'M6 6l12 12M18 6L6 18',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  shield: 'M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6l8-3zM8.5 12l2.5 2.5 4.5-5',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.5 2',
  bolt: 'M13 2L4 14h7l-1 8 9-12h-7l1-8z',
  leaf: 'M5 19c0-9 5-14 15-14 0 10-5 15-14 15M5 19l8-8',
  noPoison: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM5.6 5.6l12.8 12.8M10 9.5h.01M14.5 13.5h.01',
  tag: 'M3 12V4h8l10 10-8 8L3 12zM7.5 8h.01',
  target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12h.01',
  paw: 'M12 21c-3 0-5-1.5-5-3.5S9.5 13 12 13s5 2.5 5 4.5S15 21 12 21zM6 12.5a1.8 2.3 0 1 0 0-4.6 1.8 2.3 0 0 0 0 4.6zM18 12.5a1.8 2.3 0 1 0 0-4.6 1.8 2.3 0 0 0 0 4.6zM9.5 8a1.8 2.3 0 1 0 0-4.6 1.8 2.3 0 0 0 0 4.6zM14.5 8a1.8 2.3 0 1 0 0-4.6 1.8 2.3 0 0 0 0 4.6z',
  pin: 'M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  home: 'M3 11l9-8 9 8M5 10v10h14V10M10 20v-5h4v5',
  barn: 'M3 21V10l9-6 9 6v11M8 21v-7h8v7M8 14l8 7M16 14l-8 7',
  factory: 'M3 21V9l6 4V9l6 4V4h6v17H3zM7 17h2M12 17h2M17 17h.01',
  cabin: 'M3 12l9-8 9 8M6 10v10h12V10M10 20v-6h4v6M17 6V4',
  recycle: 'M7 19H4l3-5M17 19h3l-3-5M12 4l3 5H9l3-5M7 19h10M5.5 14L9 9M18.5 14L15 9',
  horse: 'M5 21v-6l3-3V7l4-4 2 2 4 1 1 4-3 1-2-1v5l2 2v5M9 21v-5h4v5',
  deer: 'M9 21v-7l-3-3V7l3 2h6l3-2v4l-3 3v7M8 7V3M8 5H6M16 7V3M16 5h2',
  school: 'M3 21V10l9-5 9 5v11M9 21v-6h6v6M12 5V2h4',
  eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  ear: 'M7 10a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-6 0M10 10a2 2 0 0 1 4 0',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5',
  wrench: 'M14.5 6a4 4 0 0 0 5 5L11 19.5a2.1 2.1 0 0 1-3-3L16.5 8M14.5 6l3-3',
  lock: 'M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4',
  moon: 'M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z',
  sun: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5',
  snow: 'M12 2v20M3.5 7l17 10M3.5 17l17-10M9 4l3 3 3-3M9 20l3-3 3 3',
  frost: 'M12 3v18M5 7l14 10M5 17l14-10M12 7l-2.5-2M12 7l2.5-2M12 17l-2.5 2M12 17l2.5 2',
  grain: 'M12 22V8M12 8c0-3 2-5 2-5s2 2 2 5-2 4-4 4M12 8c0-3-2-5-2-5S8 5 8 8s2 4 4 4M12 16c2 0 4-1 4-4M12 16c-2 0-4-1-4-4',
  city: 'M3 21V8l6-3v16M9 21V11l6-3v13M15 21V3h6v18M2 21h20',
  drain: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 8v8M12 7v10M16 8v8',
  drag: 'M9 7l-5 5 5 5M15 7l5 5-5 5',
  click: 'M9 11V5a1.5 1.5 0 0 1 3 0v5l5 1.5a2 2 0 0 1 1.4 2.4L17.5 19H10l-3.5-5.5a1.5 1.5 0 0 1 2.5-1.5zM5 5L3.5 3.5M9 2V.5M2 9H.5',
  calc: 'M5 2h14v20H5zM8 6h8v3H8zM8.5 13h.01M12 13h.01M15.5 13h.01M8.5 17h.01M12 17h.01M15.5 17h.01',
  drone: 'M9 10h6v4H9zM9 10L5 6M15 10l4-4M9 14l-4 4M15 14l4 4M3 6h4M17 6h4M3 18h4M17 18h4',
  tree: 'M12 22v-6M12 16a6 6 0 0 1-4.5-10 4.5 4.5 0 0 1 9 0A6 6 0 0 1 12 16z',
  sprout: 'M12 22V11M12 11c0-4 3-7 7-7 0 4-3 7-7 7zM12 15c0-3-2-6-6-6 0 4 2 6 6 6z',
  spray: 'M8 10h7v12H8zM10 10V7h3v3M13 7h3M18 5h.01M20 7h.01M20 3h.01M18 9h.01',
  users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1M16 3.5a4 4 0 0 1 0 7.5M22 21v-1a6 6 0 0 0-4-5.6',
  star: 'M12 2.5l3 6.2 6.8 1-4.9 4.8 1.2 6.8L12 18l-6.100 3.3 1.2-6.8L2.2 9.7l6.8-1L12 2.5z',
  alert: 'M12 3L2 20h20L12 3zM12 10v4M12 17h.01',
  calendar: 'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4',
  ruler: 'M3 17L17 3l4 4L7 21l-4-4zM7 13l2 2M10 10l2 2M13 7l2 2',
  badge: 'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 14L7 22l5-3 5 3-1.5-8',
  heart: 'M12 21S3 15 3 8.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 9 2.5C21 15 12 21 12 21z',
  menu: 'M4 7h16M4 12h16M4 17h16',
  plus: 'M12 5v14M5 12h14',
};
const ico = (n, cls = '') => `<svg class="ico${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[n]}"/></svg>`;
// Logo: firkantet mærke (rotten) til header/favicon og det fulde skilt til footer, Om os m.m.
const logo = '<img class="mark" src="/assets/logo/mark-128.webp" srcset="/assets/logo/mark-128.webp 1x, /assets/logo/mark-256.webp 2x" alt="" width="52" height="52">';
const badge = (w = 200, cls = '') => `<img class="logo-badge${cls ? ' ' + cls : ''}" src="/assets/logo/badge-320.webp" srcset="/assets/logo/badge-160.webp 160w, /assets/logo/badge-320.webp 320w, /assets/logo/badge-640.webp 640w" sizes="${w}px" alt="Rismosens Pest Control – din autoriserede skadedyrsbekæmper" width="${w}" height="${Math.round(w * 1.1)}" loading="lazy" decoding="async">`;
const grass = '<svg class="grass" viewBox="0 0 1200 24" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d="M0 24V14' + Array.from({ length: 92 }, (_, i) => `l${i % 2 ? 12 : 14} ${i % 2 ? 11 + (i % 3) : -(10 + (i % 5))}`).join('') + 'V24z"/></svg>';
const seal = (txt, ring = 'AUTORISERET SKADEDYRSBEKÆMPER • RISMOSENS PEST CONTROL • ') => `<div class="seal" aria-hidden="true"><svg viewBox="0 0 200 200"><path fill="#ffd31a" stroke="#0b1a11" stroke-width="4" d="${Array.from({ length: 40 }, (_, i) => { const a = i / 40 * Math.PI * 2, r = i % 2 ? 90 : 97; return `${i ? 'L' : 'M'}${(100 + r * Math.cos(a)).toFixed(1)} ${(100 + r * Math.sin(a)).toFixed(1)}`; }).join('')}Z"/><circle cx="100" cy="100" r="58" fill="none" stroke="#0b1a11" stroke-width="2.5" stroke-dasharray="3 5"/><defs><path id="sp" d="M100 100m-70 0a70 70 0 1 1 140 0a70 70 0 1 1-140 0"/></defs><text font-family="Barlow Condensed,sans-serif" font-weight="700" font-size="13.5" letter-spacing="1.8" fill="#0b1a11"><textPath href="#sp">${ring}</textPath></text></svg><b>${txt}</b></div>`;

/* ---------- Billeder ---------- */
const pic = (name, widths, alt, { sizes = '(max-width:860px) 100vw, 50vw', w, h, eager = false } = {}) =>
  `<picture><source type="image/webp" srcset="${widths.map(x => `/assets/img/${name}-${x}.webp ${x}w`).join(', ')}" sizes="${sizes}"><img src="/assets/img/${name}.jpg" alt="${esc(alt)}" width="${w}" height="${h}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></picture>`;
const P = (n, alt, portrait) => (o) => pic('jes-' + n, [640, 1100], alt, portrait ? { w: 1100, h: 1368, ...o } : { w: 1100, h: 825, ...o });
const IMG = {
  hero: P('hero', 'Skadedyrsbekæmper fra Rismosens Pest Control med korslagte arme foran sin pickup', 1),
  portraet: P('portraet', 'Skadedyrsbekæmper fra Rismosens Pest Control', 1),
  muldvarp: P('muldvarp', 'Skadedyrsbekæmperen sætter en muldvarpefælde i et muldvarpeskud på en græsplæne'),
  hvepse: P('hvepse', 'Skadedyrsbekæmper på en stige i gang med at behandle et hvepsebo under tagudhænget', 1),
  rotter: P('rotter', 'Skadedyrsbekæmper i en lade ved skumringstid med luftriffel og sigte'),
  kunde: P('kunde', 'Skadedyrsbekæmperen viser en husejer, hvor skadedyrene kommer ind'),
  klipper: P('klipper', 'Den fjernbetjente slagleklipper styres fjernbetjente slagleklipper gennem højt krat'),
  sne: P('sne', 'ATV under snerydning foran en erhvervsbygning'),
  drone: P('drone', 'Droneinspektion over et ladetag'),
  telefon: P('telefon', 'Skadedyrsbekæmperen taler i telefon ved sin bil', 1),
  natur: P('natur', 'Udsigt over et vådområde ved solopgang'),
  slagle: (o) => pic('slagleklipper', [560, 900], 'Fjernstyret slagleklipper på bælter rydder høje tagrør', { w: 900, h: 1199, ...o }),
  ryddet: (o) => pic('ryddet-areal', [640, 1100], 'Nyryddet areal, hvor tagrør er slået ned med slagleklipper', { w: 1100, h: 825, ...o }),
  faelde1: (o) => pic('muldvarpefaelde-plaene', [560, 900], 'Muldvarpefælde sat i et muldvarpeskud på en græsplæne', { w: 900, h: 1199, ...o }),
  faelde2: (o) => pic('muldvarpefaelde-haek', [560, 900], 'Muldvarpefælde ved et muldvarpeskud langs en bøgehæk', { w: 900, h: 1199, ...o }),
};
const ill = (n, size = 256, alt = '') => `<img src="/assets/ill/${n}-${size}.webp" alt="${esc(alt)}" width="${size}" height="${size}" loading="lazy" decoding="async">`;
// Illustration, flisefarve og evt. foto pr. skadedyr
const PX = {
  'rottebekaempelse': { ill: 'rotte', c: '#f6d9a8', photo: 'rotter' },
  'musebekaempelse': { ill: 'mus', c: '#ffe79a' },
  'hvepsebo': { ill: 'hveps', c: '#ffd31a', photo: 'hvepse' },
  'muldvarp-og-mosegrise': { ill: 'muldvarp', c: '#cfe6c4', photo: 'muldvarp' },
  'myrebekaempelse': { ill: 'myre', c: '#ffd9a0' },
  'husmaar': { ill: 'husmaar', c: '#f3e2b8' },
  'duebekaempelse': { ill: 'due', c: '#d6e4dc' },
  'edderkopper': { ill: 'edderkop', c: '#e6efc0' },
  'egeprocessionsspinder': { ill: 'larve', c: '#d9ecbf' },
};
const SIGN_ICO = ['eye', 'search', 'alert', 'ear', 'target', 'paw'];

const NAV = [['/skadedyrsbekaempelse/', 'Skadedyr'], ['/giftfri-metode/', 'Uden gift'], ['/naturpleje/', 'Naturpleje'], ['/vintertjeneste/', 'Vinter'], ['/priser/', 'Priser'], ['/om-os/', 'Om os'], ['/kontakt/', 'Kontakt']];

const business = {
  '@type': 'LocalBusiness', '@id': SITE + '/#virksomhed', name: 'Rismosens Pest Control',
  description: 'Autoriseret skadedyrsbekæmper i Vordingborg og på Sydsjælland. Bekæmpelse af rotter, mus, hvepse, muldvarpe, myrer og husmår – uden gift i naturen eller vandmiljøet.',
  url: SITE + '/', telephone: '+4550501495', email: MAIL, vatID: 'DK' + CVR, image: SITE + '/assets/img/og.jpg', logo: SITE + '/assets/logo/badge.png', priceRange: '800–8.000 kr.',
    address: { '@type': 'PostalAddress', addressLocality: 'Vordingborg', addressRegion: 'Sjælland', addressCountry: 'DK' },
  areaServed: [...AREAS, 'Sydsjælland'].map(n => ({ '@type': 'Place', name: n })),
  knowsAbout: ['Rottebekæmpelse', 'Musebekæmpelse', 'Hvepsebo', 'Muldvarpebekæmpelse', 'Myrebekæmpelse', 'Husmår', 'Naturpleje', 'Snerydning'],
};

function layout({ path, title, desc, body, schema = [], crumbs, cta = true }) {
  const url = SITE + path;
  const graph = [{ '@type': 'WebSite', '@id': SITE + '/#website', url: SITE + '/', name: 'Rismosens Pest Control', inLanguage: 'da-DK' }, business, ...schema];
  if (crumbs) graph.push({ '@type': 'BreadcrumbList', itemListElement: [['Forside', '/'], ...crumbs].map(([n, p], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + p })) });
  const cur = p => path.startsWith(p) ? ' aria-current="page"' : '';
  return `<!doctype html>
<html lang="da">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#0d2a1b">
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
<link rel="icon" href="/assets/logo/favicon.png" type="image/png">
<link rel="apple-touch-icon" href="/assets/logo/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/barlow-condensed-800.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/instrument-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>
</head>
<body>
<a class="skip" href="#indhold">Spring til indhold</a>
<div class="topbar"><div class="wrap"><div class="l"><span>${ico('bolt')}Hurtig udrykning på hele Sydsjælland</span><span>${ico('noPoison')}Ingen gift i naturen</span><span>${ico('paw')}Sikkert for børn og kæledyr</span></div><span>${ico('shield')}Autoriseret skadedyrsbekæmper</span></div></div>
<header class="site-head">
  <div class="wrap">
    <a class="brand" href="/" aria-label="Rismosens Pest Control – forside"><img class="badge" src="/assets/logo/badge-160.webp" srcset="/assets/logo/badge-160.webp 160w, /assets/logo/badge-320.webp 320w" sizes="47px" alt="" width="47" height="52"><div><b>Rismosens <i>Pest Control</i></b><span>Autoriseret skadedyrsbekæmper</span></div></a>
    <button class="nav-toggle btn btn-sm" aria-expanded="false" aria-controls="nav">${ico('menu')}<span>Menu</span></button>
    <nav class="nav" id="nav" aria-label="Hovedmenu">
      ${NAV.map(([p, n]) => `<a href="${p}"${cur(p)}>${n}</a>`).join('\n      ')}
      <a class="btn btn-y btn-sm" href="${TEL_HREF}">${ico('phone')}${TEL}</a>
    </nav>
  </div>
</header>
<main id="indhold">
${body}
</main>
${cta ? `<section class="cta" aria-labelledby="cta-h">
  <div class="wrap">
    <div>
      <h2 id="cta-h">Ét opkald – mange løsninger.</h2>
      <p>Ring eller skriv, og fortæl, hvad du ser og hører. Så får du en ærlig vurdering og en klar pris, før arbejdet går i gang.</p>
    </div>
    <div class="right">
      ${badge(120, 'cta-logo')}
      <a class="tel" href="${TEL_HREF}">${ico('phone')}${TEL}</a><br>
      <a class="mail" href="mailto:${MAIL}">${MAIL}</a>
    </div>
  </div>
</section>` : ''}
<footer class="site-foot">
  <div class="wrap">
    <div class="cols">
      <div>
        <a href="/" aria-label="Rismosens Pest Control – forside">${badge(150)}</a>
        <p style="margin-top:1.2rem;max-width:22rem">Autoriseret skadedyrsbekæmper i Vordingborg og på Sydsjælland. Fra skadedyr til naturpleje – uden gift i naturen eller vandmiljøet.</p>
      </div>
      <div><h4>Skadedyr</h4><ul>${pests.map(p => `<li><a href="/${p.slug}/">${p.nav}</a></li>`).join('')}</ul></div>
      <div><h4>Mere</h4><ul>
        <li><a href="/giftfri-metode/">Bekæmpelse uden gift</a></li><li><a href="/naturpleje/">Naturpleje og rydning</a></li><li><a href="/vintertjeneste/">Vintertjeneste</a></li><li><a href="/priser/">Prisliste 2027</a></li><li><a href="/om-os/">Om os</a></li><li><a href="/kontakt/">Kontakt</a></li>
      </ul></div>
      <div><h4>Kontakt</h4><ul>
        <li><a href="${TEL_HREF}">Tlf. ${TEL}</a></li><li><a href="mailto:${MAIL}">${MAIL}</a></li><li>CVR-nr. ${CVR}</li><li style="margin-top:.8rem">Dækker ${AREAS.join(', ')} og omegn</li>
      </ul></div>
    </div>
    <div class="legal"><span>© ${new Date().getFullYear()} Rismosens Pest Control · CVR ${CVR}</span><span>Autoriseret skadedyrsbekæmper · S2-autoriseret · Billeder er illustrationer</span></div>
  </div>
</footer>
<div class="callbar"><a class="btn btn-y" href="${TEL_HREF}">${ico('phone')}Ring ${TEL}</a></div>
<script src="/assets/site.js" defer></script>
</body>
</html>`;
}

const pages = [];
const page = p => pages.push(p);
const crumbsHtml = (c) => `<nav class="crumbs" aria-label="Brødkrumme"><a href="/">Forside</a>${c.map(([n, p], i) => i === c.length - 1 ? ` / <span>${n}</span>` : ` / <a href="${p}">${n}</a>`).join('')}</nav>`;
const head = ({ crumbs, eyebrow, eIco = 'shield', h1, lead, art, logoArt, media, extra = '' }) => `<section class="page-head${media ? ' has-media' : ''}"><div class="wrap"><div>${crumbsHtml(crumbs)}<p class="eyebrow">${ico(eIco)}${eyebrow}</p><h1>${h1}</h1><p class="lead">${lead}</p>${extra}</div>${media ? media : logoArt ? `<div class="ph-logo">${badge(260)}</div>` : art ? `<div class="ph-ill">${art}</div>` : ''}</div></section>`;
const faqHtml = (faq) => `<div class="faq">${faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`;
const faqSchema = (faq) => ({ '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })) });
const callBox = (t = 'Er du i tvivl?') => `<div class="box dk"><h3>${t}</h3><p class="small" style="opacity:.85">En kort snak afklarer det meste. Du får en ærlig vurdering og en pris, før arbejdet begynder.</p><a class="btn btn-y" href="${TEL_HREF}">${ico('phone')}${TEL}</a></div>`;
const promise = `<div class="box"><h3>Vores løfter</h3><ul class="checks" style="margin:0"><li>Autoriseret skadedyrsbekæmper</li><li>Ingen gift i naturen eller vandmiljøet</li><li>Sikkert for børn og kæledyr</li><li>Klar pris, før vi går i gang</li></ul></div>`;
const pestGrid = () => `<div class="pgrid">${pests.map(p => `<a class="pcard" href="/${p.slug}/" style="--c:${PX[p.slug].c}"><span class="price">${p.from}</span><div class="top">${ill(PX[p.slug].ill, 256)}</div><div class="bd"><h3>${p.nav}</h3><p>${p.teaser}</p><span class="more">Se tegn og pris ${ico('arrow')}</span></div></a>`).join('')}</div>`;
const dragHint = `<p class="hint-row">${ico('drag')}Træk i håndtaget</p>`;
const clickHint = (t = 'Klik for at vælge') => `<p class="hint-row">${ico('click')}${t}</p>`;
const slider = (id, name, label, min, max, val, { step = 1, suffix = '', hint = '' } = {}) => `<div class="field"><label for="${id}">${label} <output for="${name}"${suffix ? ` data-suffix="${suffix}"` : ''}></output></label><div class="slide"><input id="${id}" type="range" name="${name}" min="${min}" max="${max}" step="${step}" value="${val}"></div>${hint ? `<p class="hint">${hint}</p>` : ''}</div>`;
const chip = (icon, label, sub, preset, note = '', on = false) => `<button type="button" class="chip" aria-pressed="${on}" data-preset='${JSON.stringify(preset)}'${note ? ` data-note="${esc(note)}"` : ''}>${ico(icon)}<span>${label}<small>${sub}</small></span></button>`;

/* ---------- Beregnere ---------- */
const RAT_NOTE = 'En almindelig dansk vinter: Rotterne yngler mest fra forår til efterår og holder lav profil, når det er koldt.';
const ratCalc = `<div class="calc" data-calc="rats" id="rotteberegner">
  <div class="calc-head">${ill('rotte', 256)}<div><h3>Rotteberegneren</h3><p>Hvor mange rotter kan ét rottepar blive til? Vælg en situation – så regner vi.</p></div></div>
  <div class="calc-grid">
    <div>
      ${clickHint('Vælg det, der ligner din situation')}
      <div class="chips">
        ${chip('sun', 'Normalt år', 'Almindelig dansk vinter', { size: 8, litters: 5, survival: 55 }, RAT_NOTE, true)}
        ${chip('sprout', 'Mild vinter', 'Ingen frost – de yngler videre', { size: 8, litters: 6, survival: 70 }, 'I en mild vinter stopper rotterne ikke med at yngle, og langt flere unger overlever. Derfor er der flest rotter efter lune vintre.')}
        ${chip('frost', 'Hård vinter', 'Frost og sne i ugevis', { size: 7, litters: 4, survival: 35 }, 'Hård frost tager mange unger, og der kommer færre kuld. Til gengæld søger rotterne ind i varmen – ofte hos dig.')}
        ${chip('grain', 'Lade med foder', 'Mad, varme og ly året rundt', { size: 9, litters: 6, survival: 80 }, 'Med fri adgang til korn og foder og et lunt sted at bo er der næsten ingen grænser. Stalde, lader og hønsehuse er rotternes paradis.')}
        ${chip('home', 'Villa og have', 'Fuglefoder, kompost og skur', { size: 8, litters: 5, survival: 50 }, 'Fuglefoder, nedfaldsfrugt og en åben kompost er nok til at holde en rottefamilie i gang i haven.')}
        ${chip('drain', 'Kloak og by', 'Lunt og mad hele året', { size: 8, litters: 6, survival: 60 }, 'I kloakken er der lunt og mad hele året. Herfra finder rotterne vej op gennem defekte rør og ind i husene.')}
      </div>
      <p class="hint" data-out="preset" style="margin:-.5rem 0 1.3rem;font-size:.92rem">${RAT_NOTE}</p>
      ${dragHint}
      ${slider('r-months', 'months', 'Hvor længe venter du?', 1, 12, 12, { suffix: ' mdr.' })}
      <details class="adv"><summary>${ico('wrench')}Finjustér selv</summary>
        ${slider('r-size', 'size', 'Unger pr. kuld', 4, 12, 8, { hint: 'Brune rotter får typisk 6–12 unger pr. kuld.' })}
        ${slider('r-litters', 'litters', 'Kuld pr. hun om året', 2, 7, 5, { hint: 'Med føde og ly nok: op til 5–7 kuld om året.' })}
        ${slider('r-surv', 'survival', 'Unger, der overlever', 20, 100, 55, { step: 5, suffix: ' %', hint: 'I naturen dør mange unger. I en lade med foder overlever de fleste.' })}
      </details>
    </div>
    <div class="result" aria-live="polite">
      <span class="lbl">2 rotter bliver efter <span data-out="months"></span> til</span>
      <span class="big"><span data-out="total"></span></span>
      <p>rotter – hvis ingen griber ind.</p>
      <div class="ratpic" aria-hidden="true"></div>
      <div class="legend">${ill('rotte', 96)}<span data-out="unit"></span></div>
      <p class="verdict">${ico('alert')}<span data-out="verdict"></span></p>
      <div class="bars" role="img" aria-label="Søjlediagram over bestandens vækst måned for måned"></div>
      <div class="bars-x"><span>I dag</span><span data-out="end"></span></div>
      <div class="ratrow"><div><b data-out="factor"></b>så mange som i dag</div><div><b data-out="females"></b>hunner, der kan få unger</div><div><b data-out="born"></b>unger født undervejs</div></div>
      <a class="btn btn-y" href="${TEL_HREF}">${ico('phone')}Stop dem nu – ${TEL}</a>
    </div>
  </div>
  <p class="small muted" style="margin:1.2rem 0 0">Sådan regner vi: Hunner kan få unger efter ca. 3 måneder, halvdelen af ungerne er hunner, og ingen voksne dør i perioden. Det er et teoretisk regnestykke – virkeligheden begrænses af føde, plads og fjender – men det viser, hvorfor to rotter aldrig bare er to rotter.</p>
</div>`;

const opt = (id, art, label, sub, price, { extra = false, subRow = '' } = {}) => `<div class="opt">${art}<label for="p-${id}">${label}<small>${sub}</small></label><input type="checkbox" id="p-${id}" value="${price}" data-label="${esc(label)}"${extra ? ' data-extra="250"' : ''}>${subRow ? `<div class="sub">${subRow}</div>` : ''}</div>`;
const areaSel = `<select aria-label="Havens størrelse"><option value="1500">Have op til 1.500 m² (1.500 kr.)</option><option value="2000">Have op til 3.000 m² (2.000 kr.)</option></select>`;
const hoursRow = `Antal timer <input type="number" min="1" max="40" value="2" aria-label="Antal timer"> × 800 kr.`;
const priceCalc = `<div class="calc" data-calc="price" id="prisberegner">
  <div class="calc-head">${ico('calc')}<div><h3>Prisberegneren</h3><p>Klik på det, du har brug for hjælp til – så ser du prisen med det samme.</p></div></div>
  <div class="calc-grid">
    <div>
      ${clickHint('Klik på en eller flere')}
      <div class="opts">
      ${opt('rot', ill('rotte', 96), 'Rotter', 'Standard bekæmpelse · 1.500 kr.', 1500)}
      ${opt('rotinsp', ico('search'), 'Rotter – bygningsinspektion', 'Gennemgang af bygningen · 1.500 kr.', 1500)}
      ${opt('rotskyd', ico('moon'), 'Rotteskydning', 'Aften og nat · 800 kr. pr. time', 800, { subRow: hoursRow })}
      ${opt('mus', ill('mus', 96), 'Mus', 'Inde og ude · 1.500 kr.', 1500)}
      ${opt('hveps', ill('hveps', 96), 'Hvepse- eller gedehamsebo', 'Fra 1.200 kr.', 1200, { extra: true, subRow: `<select aria-label="Boets størrelse"><option value="1200">Almindeligt bo (1.200 kr.)</option><option value="1500">Stort bo (1.500 kr.)</option></select> + <input type="number" min="0" max="20" value="0" aria-label="Antal ekstra boer"> ekstra bo` })}
      ${opt('muld', ill('muldvarp', 96), 'Muldvarpe', 'Med fangstgaranti · fra 1.500 kr.', 1500, { subRow: areaSel })}
      ${opt('mose', ill('mosegris', 96), 'Mosegrise', 'Fra 1.500 kr.', 1500, { subRow: areaSel })}
      ${opt('myre', ill('myre', 96), 'Myrer', 'Fra 1.500 kr.', 1500, { subRow: `<select aria-label="Myrepakke"><option value="1500">Myrebasis, 3 behandlinger (1.500 kr.)</option><option value="2500">Myrefri sommer (2.500 kr.)</option><option value="3500">Myre serviceaftale (3.500 kr.)</option></select>` })}
      ${opt('maar', ill('husmaar', 96), 'Husmår', 'Inkl. opsætning af fælder · 2.000 kr.', 2000)}
      ${opt('edder', ill('edderkop', 96), 'Edderkopper', 'Enkelt udendørs · 1.500 kr.', 1500)}
      ${opt('tus', ico('paw'), 'Tusindben og bænkebidere', 'Enkelt udendørs · 1.000 kr.', 1000)}
      ${opt('due', ill('due', 96), 'Tamduer', 'Regulering · 800 kr. pr. time', 800, { subRow: hoursRow })}
      ${opt('drone', ico('drone'), 'Droneinspektion', 'Efter aftale · 2.000 kr.', 2000)}
      </div>
    </div>
    <div class="result" aria-live="polite" style="position:sticky;top:104px;align-self:start">
      <span class="lbl">Din vejledende pris</span>
      <span class="big" data-out="sum">0 kr.</span>
      <ul class="sumlines"></ul>
      <p data-out="tip" style="margin-top:1rem"></p>
      <a class="btn btn-y" href="${TEL_HREF}">${ico('phone')}Ring ${TEL}</a>
    </div>
  </div>
</div>`;

const mowerCalc = `<div class="calc" data-calc="mower" id="rydningsberegner">
  <div class="calc-head">${ico('sprout')}<div><h3>Hvad koster rydningen?</h3><p>800 kr. i startpris og herefter 800 kr. pr. time – uanset om det er græs, brombær eller krat.</p></div></div>
  <div class="calc-grid">
    <div>
      ${clickHint('Hvor stor er opgaven?')}
      <div class="chips three">
        ${chip('home', 'Lille', 'Et skel eller en krog', { hours: 2 })}
        ${chip('tree', 'Mellem', 'En tilgroet grund', { hours: 5 })}
        ${chip('barn', 'Stor', 'Mark, brink eller skovkant', { hours: 10 })}
      </div>
      ${dragHint}
      ${slider('m-h', 'hours', 'Anslået arbejdstid', 1, 16, 3, { step: 0.5, hint: 'Tillæg kan forekomme efter aftale ved meget ujævnt terræn, sten og rødder eller ekstra vanskelig adgang.' })}
    </div>
    <div class="result" aria-live="polite"><span class="lbl">Overslag</span><span class="big" data-out="sum"></span><p>Startpris 800 kr. + timer á 800 kr. Ring, så vurderer vi timeforbruget ud fra arealet.</p><a class="btn btn-y" href="${TEL_HREF}">${ico('phone')}Ring ${TEL}</a></div>
  </div>
</div>`;

const radio = (v, icon, label, sub, on) => `<label class="chip"><input type="radio" name="type" value="${v}"${on ? ' checked' : ''}>${ico(icon)}<span>${label}<small>${sub}</small></span></label>`;
const snowCalc = `<div class="calc" data-calc="snow" id="sneberegner">
  <div class="calc-head">${ico('snow')}<div><h3>Abonnement eller pr. gang?</h3><p>Ingen ved, hvor meget sne vinteren bringer. Se, hvad der bedst kan betale sig for dig.</p></div></div>
  <div class="calc-grid">
    <div>
      ${clickHint('1. Hvad skal ryddes?')}
      <div class="chips">
        ${radio('hus', 'home', 'Parcelhus', 'Fortov foran huset', true)}
        ${radio('lille', 'cabin', 'Lille virksomhed', 'Op til 500 m²')}
        ${radio('mellem', 'factory', 'Mellemstor virksomhed', '500–1.500 m²')}
        ${radio('stor', 'city', 'Stor / boligforening', '1.500–3.000 m²+')}
      </div>
      ${clickHint('2. Hvilken slags vinter regner du med?')}
      <div class="chips three">
        ${chip('sun', 'Mild vinter', 'Ca. 3 snefald', { n: 3 })}
        ${chip('snow', 'Normal vinter', 'Ca. 8 snefald', { n: 8 }, '', true)}
        ${chip('frost', 'Hård vinter', 'Ca. 18 snefald', { n: 18 })}
      </div>
      ${dragHint}
      ${slider('s-n', 'n', 'Antal rydninger i sæsonen', 0, 30, 8)}
    </div>
    <div class="result" aria-live="polite"><span class="lbl">Billigst for dig: <span data-out="name"></span></span><span class="big" data-out="sum"></span><ul class="sumlines"></ul><p data-out="tip" style="margin-top:1rem"></p><a class="btn btn-y" href="${TEL_HREF}">${ico('phone')}Få et tilbud – ${TEL}</a></div>
  </div>
</div>`;

const quiz = `<div class="calc" data-calc="quiz" id="skadedyrsguide"><div class="calc-head">${ico('search')}<div><h3>Hvilket skadedyr har jeg?</h3><p>To klik – så har du et kvalificeret bud.</p></div></div>${clickHint('Klik på dit svar')}<div class="quiz-body" aria-live="polite"><noscript>Guiden kræver JavaScript. Ring på ${TEL}, så hjælper vi dig med at finde ud af det.</noscript></div></div>`;

const quickForm = `<section class="quick"><div class="wrap"><form name="ringmigop" method="POST" action="/tak/" data-netlify="true" netlify-honeypot="website">
  <input type="hidden" name="form-name" value="ringmigop"><input type="hidden" name="subject" value="Ring mig op – rismosens.dk"><p class="hp"><label>Udfyld ikke <input name="website" tabindex="-1" autocomplete="off"></label></p>
  <strong>${ico('phone')}Bliv ringet op</strong>
  <select name="emne" aria-label="Hvad plager dig?"><option value="">Hvad plager dig?</option>${pests.map(p => `<option>${p.nav}</option>`).join('')}<option>Naturpleje / rydning</option><option>Snerydning</option><option>Andet</option></select>
  <input type="text" name="navn" placeholder="Dit navn" aria-label="Dit navn" required autocomplete="name">
  <input type="tel" name="telefon" placeholder="Dit telefonnummer" aria-label="Dit telefonnummer" required autocomplete="tel">
  <button class="btn btn-g" type="submit">Ring mig op ${ico('arrow')}</button>
</form></div></section>`;

const compare = `<div class="compare">
  <div class="bad"><h3>${ico('x')}Udlagt rottegift</h3><ul>
    <li>${ico('x')}Virker langsomt – dyret lider i dagevis</li>
    <li>${ico('x')}Forgiftede gnavere ædes af ugler, ræve og katte</li>
    <li>${ico('x')}Kan ende i jord, dræn og vandløb</li>
    <li>${ico('x')}Dyr dør i vægge og under gulve – og lugter</li>
    <li>${ico('x')}Fjerner dyrene, men ikke grunden til, at de kom</li>
  </ul></div>
  <div class="good"><h3>${ico('check')}Rismosens metode</h3><ul>
    <li>${ico('check')}Hurtig og human aflivning</li>
    <li>${ico('check')}Rammer kun det dyr, der er problemet</li>
    <li>${ico('check')}Ingen gift i naturen eller vandmiljøet</li>
    <li>${ico('check')}Sikkert for børn, hunde og katte</li>
    <li>${ico('check')}Adgangsveje lukkes, så de ikke kommer igen</li>
  </ul></div>
</div>`;
const chain = `<div class="chain" aria-label="Sådan vandrer rottegift gennem fødekæden"><figure>${ill('rotte', 256)}<figcaption>Rotten æder giften</figcaption></figure>${ico('arrow')}<figure>${ill('ugle', 256)}<figcaption>Uglen æder rotten</figcaption></figure>${ico('arrow')}<figure>${ill('raev', 256)}<figcaption>Ræven tager resten</figcaption></figure></div>`;

/* ---------- Forside ---------- */
const homeFaq = [
  ['Hvad koster skadedyrsbekæmpelse?', 'De fleste opgaver koster mellem 1.200 og 2.000 kr. Rotte- og musebekæmpelse koster 1.500 kr., et hvepsebo fjernes for 1.200 kr., og muldvarpebekæmpelse koster 1.500 kr. for haver op til 1.500 m². Se hele <a href="/priser/">prislisten for 2027</a>.'],
  ['Bruger I gift?', 'Der kommer ingen gift i naturen eller vandmiljøet. Rotter, mus, muldvarpe, mosegrise og husmår bekæmpes med fælder, regulering og sikring af bygningen i stedet for udlagt gift. Læs mere om <a href="/giftfri-metode/">metoden</a>.'],
  ['Hvilke områder dækker Rismosens Pest Control?', 'Vi kører i Vordingborg, Nyråd, Ørslev, Præstø, på Møn og i resten af Sydsjælland. Er du i tvivl, om du bor inden for området, så ring på 50 50 14 95.'],
  ['Skal jeg anmelde rotter til kommunen?', 'Ja. Ser du rotter eller tegn på rotter, har du pligt til at anmelde det til din kommune. Vi kan hjælpe med bekæmpelse, inspektion og ikke mindst med at sikre bygningen, så de ikke kommer igen.'],
  ['Er behandlingen sikker for børn og kæledyr?', 'Ja. Netop fordi der ikke lægges gift ud i naturen, er der ingen risiko for, at hunden, katten eller børnene får fat i det.'],
  ['Hvor hurtigt kan I komme?', 'Hurtig udrykning er en del af servicen. Ring, så aftaler vi et tidspunkt – akutte problemer som hvepsebo ved en terrassedør kommer forrest i køen.'],
];
const marq = [...pests.map(p => p.nav), 'Naturpleje', 'Snerydning', 'Droneinspektion'];

page({
  path: '/', title: 'Rismosens Pest Control – Skadedyrsbekæmper i Vordingborg og på Sydsjælland',
  desc: 'Autoriseret skadedyrsbekæmper i Vordingborg, Præstø, Møn og på Sydsjælland. Rotter, mus, hvepsebo, muldvarpe, myrer og husmår – uden gift i naturen. Ring 50 50 14 95.',
  schema: [faqSchema(homeFaq)],
  body: `
<section class="hero">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="pill">${ico('pin')}Lokalt i Vordingborg &amp; på hele Sydsjælland</p>
      <h1>Skadedyr? <span class="hl">Det klarer vi.</span></h1>
      <p class="lead">Rotter på loftet, hvepse ved terrassen eller muldvarpeskud midt på plænen? Rismosens Pest Control rykker hurtigt ud og løser det – <strong>uden gift i naturen</strong>.</p>
      <div class="cta-row">
        <a class="btn btn-y" href="#skadedyr">${ico('target')}Find dit skadedyr</a>
        <a class="btn btn-o" href="/priser/">${ico('tag')}Se priser</a>
      </div>
      <ul class="hero-checks">
        <li>${ico('check')}Autoriseret skadedyrsbekæmper</li>
        <li>${ico('check')}Faste priser fra 1.200 kr.</li>
        <li>${ico('check')}Sikkert for børn og kæledyr</li>
        <li>${ico('check')}Fangstgaranti på muldvarp</li>
      </ul>
    </div>
    <figure class="hero-photo">
      ${seal('Ingen<br>gift i<br>naturen')}
      ${IMG.hero({ eager: true, sizes: '(max-width:900px) 90vw, 40vw' })}
    </figure>
  </div>
</section>
${quickForm}
<section class="trust"><div class="wrap">
  <div>${ico('shield')}<span><b>Autoriseret</b>og S2-autoriseret</span></div>
  <div>${ico('bolt')}<span><b>Hurtig udrykning</b>året rundt</span></div>
  <div>${ico('noPoison')}<span><b>Ingen gift</b>i natur og vandmiljø</span></div>
  <div>${ico('tag')}<span><b>Faste priser</b>du kender på forhånd</span></div>
</div></section>
<div class="marquee" aria-hidden="true"><div>${[0, 1].map(() => marq.map(m => `<span>${m}</span>`).join('')).join('')}</div></div>

<section id="skadedyr">
  <div class="wrap">
    <div class="sec-head c"><p class="eyebrow">${ico('target')}Skadedyrsbekæmpelse</p><h2>Hvad er det, <span class="hl">der plager dig?</span></h2><p class="lead">Klik på dit skadedyr og se tegn, metode og pris.</p></div>
    ${pestGrid()}
    <div class="mt-l">${quiz}</div>
  </div>
</section>

<section class="tint">${grass}
  <div class="wrap">
    <div class="split">
      <figure class="photo">${IMG.kunde()}<span class="tag">Ét opkald</span></figure>
      <div>
        <p class="eyebrow">${ico('ear')}Sådan plejer det at begynde</p>
        <h2>Først er det bare <span class="hl">en lyd på loftet.</span></h2>
        <p class="lead">Skadedyr melder sig sjældent med et brag. De melder sig med små tegn – og jo tidligere du reagerer, jo nemmere og billigere er de at komme af med.</p>
      </div>
    </div>
    <ol class="steps mt-l">
      <li>${ico('ear')}<h3>Du opdager et tegn</h3><p>En kradsen bag væggen klokken tre om natten. Et nyt jordskud på plænen. Hvepse i fast rutefart under tagudhænget.</p></li>
      <li>${ico('phone')}<h3>Ét opkald</h3><p>Du ringer på ${TEL}. Ofte kan vi allerede i telefonen sige, hvad det er, hvad det koster, og hvornår vi kan være der.</p></li>
      <li>${ico('search')}<h3>Vi finder årsagen</h3><p>Ikke kun dyret. Vi finder adgangsvejene og vælger metoden: fælder, regulering eller målrettet behandling.</p></li>
      <li>${ico('lock')}<h3>Ro i huset igen</h3><p>Hullerne lukkes, og du får konkrete råd, så problemet ikke kommer tilbage.</p></li>
    </ol>
  </div>
</section>

<section class="dark">${grass}
  <div class="wrap">
    <div class="split">
      <div>
        <p class="eyebrow">${ico('noPoison')}Vores overbevisning</p>
        <h2>Gift forsvinder ikke, <span class="hl2">bare fordi rotten gør.</span></h2>
        <p class="lead">Den vandrer videre – til uglen, ræven, katten og åen. Derfor arbejder vi uden gift i naturen og vandmiljøet. Udendørs regulerer vi rotter med luftriffel og termisk sigte: hurtigt, humant og præcist. Muldvarpe, mosegrise og husmår fanges i fælder.</p>
        <div class="cta-row"><a class="btn btn-y" href="/giftfri-metode/">${ico('leaf')}Læs om metoden</a></div>
      </div>
      <figure class="photo">${IMG.rotter()}</figure>
    </div>
    ${chain}
    ${compare}
  </div>
</section>

<section class="yel stats"><div class="wrap">
  <div><b>0 g</b><span>gift lagt ud i naturen</span></div>
  <div><b>9+</b><span>skadedyr, vi bekæmper</span></div>
  <div><b>1.200 kr.</b><span>faste priser fra</span></div>
  <div><b>24/7</b><span>vinterberedskab nov.–marts</span></div>
</div></section>

<section>
  <div class="wrap">
    <div class="sec-head c"><p class="eyebrow">${ico('calc')}Prøv selv</p><h2>To rotter er <span class="hl">aldrig bare to rotter.</span></h2><p class="lead">En rotte kan få unger, når den er tre måneder gammel. Se, hvad der sker, hvis du venter.</p></div>
    ${ratCalc}
  </div>
</section>

<section class="tint">${grass}
  <div class="wrap">
    <div class="guar">
      ${seal('Fangst-<br>garanti', 'FANGSTGARANTI PÅ MULDVARP • RISMOSENS PEST CONTROL • ')}
      <div><p class="eyebrow">${ico('badge')}Vores garanti</p><h2>Har du muldvarp i haven, <span class="hl">garanterer vi fangst.</span></h2><p class="lead">Vi sætter fælder direkte i de aktive gange. Skånsomt, uden gift og gas i din jord – og haven kan bruges, som den plejer, imens.</p><div class="cta-row"><a class="btn btn-g" href="/muldvarp-og-mosegrise/">Se muldvarpebekæmpelse ${ico('arrow')}</a></div></div>
    </div>
  </div>
</section>

<section>
  <div class="wrap">
    <div class="sec-head"><p class="eyebrow">${ico('plus')}Fra skadedyr til naturpleje</p><h2>Vi klarer også det, der gror – <span class="hl">og det, der falder.</span></h2><p class="lead">Mange begynder med et hvepsebo og ender med at ringe, når brombærrene har overtaget skellet, eller sneen lukker indkørslen.</p></div>
    <div class="cards">
      <a class="card" href="/naturpleje/">${IMG.klipper({ sizes: '(max-width:900px) 100vw, 33vw' })}<div class="bd"><h3>Rydning og naturpleje</h3><p>Fjernstyret slagleklipper på bælter til græs, brombær, krat og siv – også hvor det er stejlt og vådt.</p><span class="more">Fra 800 kr./time ${ico('arrow')}</span></div></a>
      <a class="card" href="/vintertjeneste/">${IMG.sne({ sizes: '(max-width:900px) 100vw, 33vw' })}<div class="bd"><h3>Vintertjeneste</h3><p>Snerydning, saltning og grusning med ATV og sneslynge. Beredskab døgnet rundt fra 1. november til 31. marts.</p><span class="more">Parcelhus fra 1.000 kr. ${ico('arrow')}</span></div></a>
      <a class="card" href="/naturpleje/#drone">${IMG.drone({ sizes: '(max-width:900px) 100vw, 33vw' })}<div class="bd"><h3>Drone og sprøjtning</h3><p>Inspektion fra luften af tage og arealer. Og S2-autoriseret sprøjtning af ukrudt, svampe og skadedyr.</p><span class="more">Droneinspektion 2.000 kr. ${ico('arrow')}</span></div></a>
    </div>
  </div>
</section>

<section class="dark">${grass}
  <div class="wrap split top">
    <div>
      <p class="eyebrow">${ico('pin')}Hvor arbejder vi?</p>
      <h2>Lokalt – <span class="hl2">derfor hurtigt fremme.</span></h2>
      <p class="lead">Vi kører dagligt i ${AREAS.slice(0, 4).join(', ')} og på Møn – og i omegnen, når der er brug for det.</p>
      <ul class="tags">${[...AREAS, 'Sydsjælland'].map(a => `<li>${ico('pin')}${a}</li>`).join('')}</ul>
    </div>
    <ul class="iconlist two">
      <li>${ico('home')}Parcelhuse og villaer</li><li>${ico('cabin')}Sommerhuse</li>
      <li>${ico('barn')}Landbrug, stalde og lader</li><li>${ico('factory')}Lagerhaller og erhverv</li>
      <li>${ico('recycle')}Genbrugspladser</li><li>${ico('horse')}Rideskoler</li>
      <li>${ico('sprout')}Planteskoler</li><li>${ico('deer')}Dyrehaver og zoo</li>
      <li>${ico('school')}Institutioner</li><li>${ico('users')}Boligforeninger</li>
    </ul>
  </div>
</section>

<section>
  <div class="wrap split">
    <figure class="photo g">${IMG.portraet()}</figure>
    <div>
      <p class="eyebrow">${ico('heart')}Hvem er vi?</p>
      <h2>Når du ringer, <span class="hl">får du fat i os.</span></h2>
      <p class="lead">Rismosens Pest Control er ikke et callcenter. Vi er et lille, lokalt firma – med autorisationen i orden, respekt for naturen og en telefon, vi selv tager.</p>
      <ul class="checks"><li>Professionel og diskret service</li><li>Effektive og lovlige bekæmpelsesmetoder</li><li>Høj kvalitet – hver gang</li></ul>
      <div class="cta-row"><a class="btn btn-g" href="/om-os/">Læs om os ${ico('arrow')}</a></div>
    </div>
  </div>
</section>

<section class="tint">${grass}
  <div class="wrap narrow">
    <div class="sec-head c"><p class="eyebrow">${ico('search')}Ofte stillede spørgsmål</p><h2>Godt at vide, <span class="hl">før du ringer.</span></h2></div>
    ${faqHtml(homeFaq)}
  </div>
</section>`,
});

/* ---------- Skadedyr: oversigt + undersider ---------- */
page({
  path: '/skadedyrsbekaempelse/', title: 'Skadedyrsbekæmpelse på Sydsjælland | Rismosens Pest Control',
  desc: 'Professionel skadedyrsbekæmpelse i Vordingborg, Præstø og på Møn: rotter, mus, hvepse, muldvarpe, mosegrise, myrer, husmår, duer og egeprocessionsspinder.',
  crumbs: [['Skadedyrsbekæmpelse', '/skadedyrsbekaempelse/']],
  body: `${head({ crumbs: [['Skadedyrsbekæmpelse', '/skadedyrsbekaempelse/']], eyebrow: 'Skadedyrsbekæmpelse', eIco: 'target', h1: 'Alle skadedyr. <span class="hl">Én telefon.</span>', lead: 'Uanset om du er privat boligejer, landmand, virksomhed eller sommerhusejer, får du hurtig udrykning, professionel rådgivning og en løsning, der holder.', art: ill('rotte', 512) })}
<section><div class="wrap">
  ${quiz}
  <div class="sec-head mt-l"><h2>Vælg dit <span class="hl">skadedyr</span></h2></div>
  ${pestGrid()}
  <p class="mt muted">Har du et andet skadedyr? Vi bekæmper også andre arter efter aftale – ring på <a href="${TEL_HREF}">${TEL}</a>.</p>
</div></section>
<section class="tint">${grass}<div class="wrap">
  <div class="sec-head"><p class="eyebrow">${ico('star')}Mere end én opgave?</p><h2>Premium-pakken: <span class="hl">et helt år uden skadedyr.</span></h2><p class="lead">Ét års abonnement på skadedyrsbekæmpelse for 8.000 kr. Til dig, der vil have ro i maven og ét fast nummer at ringe til.</p></div>
  <div class="cards">
    <div class="card"><div class="bd">${ico('calendar', 'badge')}<h3>Serviceaftaler</h3><p>Faste aftaler til både private og erhverv med løbende tilsyn og bekæmpelse.</p></div></div>
    <div class="card"><div class="bd">${ico('search', 'badge')}<h3>Udvidet inspektion</h3><p>Grundig gennemgang og rådgivning, fx før et hus- eller sommerhuskøb.</p></div></div>
    <div class="card"><div class="bd">${ico('lock', 'badge')}<h3>Forebyggelse og sikring</h3><p>Sikring af ejendomme, så skadedyrene slet ikke kommer ind.</p></div></div>
  </div>
</div></section>`,
});

for (const p of pests) {
  const c = [['Skadedyrsbekæmpelse', '/skadedyrsbekaempelse/'], [p.nav, `/${p.slug}/`]];
  const x = PX[p.slug];
  const others = pests.filter(o => o !== p);
  page({
    path: `/${p.slug}/`, title: p.title, desc: p.desc, crumbs: c,
    schema: [faqSchema(p.faq), { '@type': 'Service', name: p.service, serviceType: p.service, provider: { '@id': SITE + '/#virksomhed' }, areaServed: [...AREAS, 'Sydsjælland'], url: `${SITE}/${p.slug}/` }],
    body: `${head({ crumbs: c, eyebrow: p.eyebrow, eIco: 'target', h1: p.h1.replace('<em>', '<span class="hl">').replace('</em>', '</span>'), lead: p.lead, art: ill(x.ill, 512), extra: `<nav class="jump" aria-label="På denne side"><b>${p.from}</b><a href="#tegn">Tegn</a><a href="#metode">Sådan gør vi</a><a href="#priser">Priser</a><a href="#svar">Spørgsmål</a></nav>` })}
<section><div class="wrap layout">
  <div class="prose">
    <h2 id="tegn">Tegn på ${p.signsOf}</h2>
    <ul class="signs">${p.signs.map((s, i) => `<li>${ico(SIGN_ICO[i % SIGN_ICO.length])}<span>${s}</span></li>`).join('')}</ul>
    ${p.note ? `<div class="note">${ico('alert')}<div>${p.note}</div></div>` : ''}
    <h2 id="metode">Sådan gør vi</h2>
    ${x.photo ? `<figure class="photo" style="margin:0 0 1.8rem">${IMG[x.photo]({ sizes: '(max-width:960px) 100vw, 55vw' })}</figure>` : ''}
    ${p.method}
    ${p.photos ? `<div class="gallery mt">${p.photos.map(k => IMG[k] ? `<figure>${IMG[k]({ sizes: '(max-width:860px) 50vw, 25vw' })}</figure>` : '').join('')}</div>${p.photoCap ? `<p class="cap">${p.photoCap}</p>` : ''}` : ''}
    <h2 id="priser">Priser 2027</h2>
    <div class="tscroll"><table class="ptable"><thead><tr><th>Ydelse</th><th>Pris</th></tr></thead><tbody>${p.prices.map(([a, b, s]) => `<tr><td>${a}${s ? `<small>${s}</small>` : ''}</td><td>${b}</td></tr>`).join('')}</tbody></table></div>
    <p class="small muted" style="margin-top:.8rem">Større eller særlige opgaver får et skræddersyet tilbud. Se hele <a href="/priser/">prislisten</a>.</p>
    <h2 id="svar">Spørgsmål og svar</h2>
    ${faqHtml(p.faq)}
  </div>
  <aside class="aside">${callBox()}${promise}<div class="box"><h3>Andre skadedyr</h3><ul class="checks" style="margin:0">${others.map(o => `<li><a href="/${o.slug}/">${o.nav}</a></li>`).join('')}</ul></div></aside>
</div></section>
${p.slug === 'rottebekaempelse' ? `<section class="tint">${grass}<div class="wrap"><div class="sec-head c"><p class="eyebrow">${ico('calc')}Prøv selv</p><h2>Hvor hurtigt <span class="hl">går det?</span></h2><p class="lead">Se, hvad to rotter kan blive til, hvis du venter.</p></div>${ratCalc}</div></section>` : ''}`,
  });
}

/* ---------- Giftfri metode ---------- */
// Animeret infografik ("film") i sidehovedet: fem scener á 4 sekunder, der kører i sløjfe.
const igI = (n, cls) => `<img class="${cls}" src="/assets/ill/${n}-256.webp" alt="" width="256" height="256">`;
const igDot = '<span class="ig-dot" aria-hidden="true"></span>';
const giftFilm = `<figure class="ig" aria-label="Animeret infografik: Sådan vandrer rottegift gennem fødekæden – og hvad vi gør i stedet">
  <div class="ig-stage" aria-hidden="true">
    <div class="ig-s s1">
      <div class="ig-row"><div class="ig-wrap ig-run">${igI('rotte', 'ig-an ig-hop')}<span class="ig-dot ig-got" aria-hidden="true"></span></div><div class="ig-bait"><span class="ig-dot ig-eaten" aria-hidden="true"></span><b>Gift</b></div></div>
      <p class="ig-cap"><b>1</b>Rotten æder giften</p>
    </div>
    <div class="ig-s s2">
      <div class="ig-days">${[1, 2, 3, 4, 5].map(d => `<span style="--d:${d}">Dag ${d}</span>`).join('')}</div>
      <div class="ig-row"><div class="ig-wrap ig-stagger">${igI('rotte', 'ig-an ig-fade')}${igDot}<svg class="ig-dizzy" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 20c0-3 4-3 4 0s-8 5-8-1 12-8 13 1-14 12-17 1" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></div></div>
      <p class="ig-cap"><b>2</b>Giften virker langsomt – rotten lever i dagevis, sløv og nem at fange</p>
    </div>
    <div class="ig-s s3">
      <div class="ig-row"><div class="ig-wrap">${igI('rotte', 'ig-an ig-prey')}<span class="ig-dot ig-jump" aria-hidden="true"></span></div><div class="ig-wrap"><span class="ig-shadow" aria-hidden="true"></span><div class="ig-swoop">${igI('ugle', 'ig-an ig-flap')}</div></div></div>
      <p class="ig-cap"><b>3</b>Uglen tager den svækkede rotte – og får giften med</p>
    </div>
    <div class="ig-s s4">
      <div class="ig-row ig-chain">
        <div class="ig-wrap ig-pop" style="--i:0">${igI('rotte', 'ig-an')}${igDot}</div><i>→</i>
        <div class="ig-wrap ig-pop" style="--i:1">${igI('ugle', 'ig-an')}${igDot}</div><i>→</i>
        <div class="ig-wrap ig-pop" style="--i:2">${igI('raev', 'ig-an')}${igDot}</div><i>→</i>
        <div class="ig-wrap ig-pop ig-water" style="--i:3"><svg viewBox="0 0 64 64"><path d="M4 24c7-8 14-8 21 0s14 8 21 0 10-6 14-2M4 40c7-8 14-8 21 0s14 8 21 0 10-6 14-2" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/></svg>${igDot}</div>
      </div>
      <p class="ig-cap"><b>4</b>Giften vandrer videre i fødekæden – og ud i vandmiljøet</p>
    </div>
    <div class="ig-s s5">
      <div class="ig-zero"><strong>0 g</strong><span>gift i naturen</span></div>
      <ul class="ig-chips"><li style="--i:0">${ico('check')}Fælder</li><li style="--i:1">${ico('check')}Regulering</li><li style="--i:2">${ico('check')}Sikring</li></ul>
      <p class="ig-cap"><b>5</b>Derfor gør vi det anderledes</p>
    </div>
  </div>
  <figcaption class="sr">Rotten æder giften. Giften virker langsomt, så rotten lever i dagevis og er nem at fange. Uglen tager rotten og får giften med. Giften vandrer videre gennem fødekæden og ud i vandmiljøet. Derfor bruger vi fælder, regulering og sikring – 0 gram gift i naturen.</figcaption>
</figure>`;


const giftFaq = [
  ['Virker bekæmpelse uden gift lige så godt?', 'Ja – og ofte bedre på den lange bane. Gift fjerner dyrene, men ikke årsagen. Når adgangsvejene lukkes, og bestanden reguleres målrettet, løser man problemet i stedet for at udskyde det.'],
  ['Hvorfor er rottegift et problem for naturen?', 'De mest brugte rottegifte virker langsomt. En forgiftet gnaver lever i flere dage og bliver et let bytte. Sådan ender giften i ugler, rovfugle, ræve, mår og katte – det kaldes sekundær forgiftning, og danske undersøgelser har fundet rester af rottegift i en stor del af de undersøgte rovdyr og rovfugle.'],
  ['Bruger I slet ingen bekæmpelsesmidler?', 'Vi lægger ikke gift ud i naturen eller vandmiljøet. Ved fx hvepsebo, myrer og sprøjteopgaver bruges godkendte midler målrettet, i små mængder og kun dér, hvor de skal virke – udført med autorisation.'],
  ['Er luftriffel en lovlig metode til rotter?', 'Ja. Regulering udføres med de nødvendige tilladelser og efter gældende regler. Med termisk sigte kan rotterne ses i mørke, og hvert skud afgives kontrolleret og præcist.'],
];
page({
  path: '/giftfri-metode/', title: 'Skadedyrsbekæmpelse uden gift i naturen | Rismosens Pest Control',
  desc: 'Ingen gift i naturen eller vandmiljøet. Læs hvorfor vi bekæmper rotter med luftriffel og termisk sigte, fælder og sikring – sikkert for børn og kæledyr.',
  crumbs: [['Uden gift', '/giftfri-metode/']], schema: [faqSchema(giftFaq)],
  body: `${head({ crumbs: [['Uden gift', '/giftfri-metode/']], eyebrow: 'Metode og overbevisning', eIco: 'noPoison', h1: 'Ingen gift i naturen <span class="hl">eller vandmiljøet.</span>', lead: 'Det står på alt, hvad vi sender ud – og det er ikke et slogan. Det er en beslutning om, hvordan arbejdet skal gøres. Se hvorfor på 20 sekunder.', media: giftFilm })}
<section><div class="wrap">
  <div class="split">
    <div class="prose">
      <h2>Giften stopper <span class="hl">ikke ved rotten</span></h2>
      <p>Klassisk rottegift er blodfortyndende og virker langsomt. Det er med vilje: Rotten skal ikke nå at forbinde maddingen med faren. Men det betyder også, at en forgiftet rotte eller mus lever i dagevis – sløv, ude i det åbne og nem at fange.</p>
      <p>Den, der fanger den, får giften med. En ugle. En tårnfalk. En ræv, en husmår, naboens kat. Giften ophobes op gennem fødekæden, og danske undersøgelser har fundet rester af rottegift i en stor del af de rovfugle og rovdyr, man har undersøgt.</p>
      <p>De dyr, giften rammer, er netop dem, der selv holder gnavere nede. Et uglepar tager et stort antal mus og rotter på et år – helt gratis.</p>
    </div>
    <figure class="photo g">${IMG.natur()}</figure>
  </div>
</div></section>
<section class="dark">${grass}<div class="wrap">
  <div class="sec-head c"><p class="eyebrow">${ico('alert')}Fødekæden</p><h2>Sådan vandrer <span class="hl2">giften videre</span></h2></div>
  ${chain}${compare}
</div></section>
<section><div class="wrap">
  <div class="sec-head"><p class="eyebrow">${ico('check')}Alternativet</p><h2>Det gør vi <span class="hl">i stedet</span></h2></div>
  <div class="cards two">
    <div class="card">${IMG.rotter({ sizes: '(max-width:900px) 100vw, 50vw' })}<div class="bd"><h3>Luftriffel med termisk sigte</h3><p>På gårde, i lader, lagerhaller, på genbrugspladser og i dyrehaver regulerer vi rotter aften og nat, når de er fremme. Det termiske sigte viser dyrenes varme i mørket. Hurtigt, humant og præcist – og der efterlades intet, som andre dyr kan blive syge af.</p></div></div>
    <div class="card">${IMG.muldvarp({ sizes: '(max-width:900px) 100vw, 50vw' })}<div class="bd"><h3>Fælder</h3><p>Muldvarpe, mosegrise, mus, husmår og tamduer bekæmpes med fælder. En fælde rammer kun det dyr, den er sat til, og den virker med det samme. På muldvarpe giver vi fangstgaranti.</p></div></div>
    <div class="card"><div class="bd">${ico('lock', 'badge')}<h3>Sikring og forebyggelse</h3><p>Den mest giftfri bekæmpelse er den, der aldrig bliver nødvendig. Rotter og mus kommer, fordi der er føde, ly og en vej ind. Fjerner man det, bliver de væk. Derfor hører rådgivning, sikring af bygninger og lukning af adgangsveje med til opgaven.</p></div></div>
    <div class="card"><div class="bd">${ico('spray', 'badge')}<h3>Målrettet, når midler er nødvendige</h3><p>Et hvepsebo i hulmuren eller en myrekoloni under terrassen kan ikke fanges i en fælde. Her bruger vi godkendte midler – målrettet, i små mængder og kun dér, hvor de skal virke. Vi er S2-autoriserede, og det er din sikkerhed for, at det bliver gjort korrekt.</p></div></div>
  </div>
</div></section>
<section class="yel stats"><div class="wrap" style="grid-template-columns:repeat(auto-fit,minmax(14rem,1fr))">
  <div><b>Præcist</b><span>Rammer skadedyret – ikke pindsvinet, uglen eller hunden</span></div>
  <div><b>Humant</b><span>Hurtig aflivning uden unødig lidelse</span></div>
  <div><b>Holdbart</b><span>Årsagen fjernes, så de ikke kommer igen</span></div>
</div></section>
<section><div class="wrap narrow"><div class="sec-head c"><h2>Om gift og <span class="hl">alternativerne</span></h2></div>${faqHtml(giftFaq)}</div></section>`,
});

/* ---------- Naturpleje ---------- */
page({
  path: '/naturpleje/', title: 'Naturpleje, rydning af krat og droneinspektion | Rismosens Pest Control',
  desc: 'Rydning af græs, brombær, krat og siv med fjernstyret slagleklipper fra 800 kr. pr. time. Bekæmpelse af vild pastinak, S2-sprøjtning og droneinspektion på Sydsjælland.',
  crumbs: [['Naturpleje', '/naturpleje/']],
  schema: [{ '@type': 'Service', name: 'Naturpleje og rydning med slagleklipper', provider: { '@id': SITE + '/#virksomhed' }, areaServed: [...AREAS, 'Sydsjælland'] }],
  body: `${head({ crumbs: [['Naturpleje', '/naturpleje/']], eyebrow: 'Fra skadedyr til naturpleje', eIco: 'sprout', h1: 'Rydning, hvor <span class="hl">andre ikke kan komme frem.</span>', lead: 'Brombær, der har overtaget skellet. Siv, der lukker søbredden. En skråning, ingen tør køre på. Med en fjernstyret slagleklipper på bælter bliver det ryddet – effektivt og sikkert.', art: ill('raev', 512) })}
<section><div class="wrap">
  <div class="split">
    <figure class="photo">${IMG.klipper()}<span class="tag">Fjernstyret</span></figure>
    <div>
      <h2>Slagleklipper <span class="hl">på bælter</span></h2>
      <p class="lead">Maskinen styres på afstand. Derfor klarer den stejlt, vådt og svært terræn, hvor en traktor synker i eller vælter – og føreren står i sikkerhed.</p>
      <ul class="iconlist two">
        <li>${ico('sprout')}Græs, brombær, krat og siv</li><li>${ico('ruler')}Arealpleje, spor og stier</li>
        <li>${ico('deer')}Natur- og vildtpleje</li><li>${ico('cabin')}Grunde og sommerhuse</li>
        <li>${ico('barn')}Marker og erhvervsarealer</li><li>${ico('leaf')}Uden sprøjtemidler</li>
      </ul>
    </div>
  </div>
  <div class="mt-l">${mowerCalc}</div>
  <div class="sec-head mt-l"><p class="eyebrow">${ico('eye')}Før og efter</p><h2>Fra uigennemtrængeligt <span class="hl">til åbent land</span></h2><p class="lead">Materialet findeles og bliver liggende som et jævnt lag. Bagefter er arealet til at gå på – og til at holde ved lige.</p></div>
  <div class="cards two">
    <figure class="card" style="margin:0">${IMG.slagle({ sizes: '(max-width:900px) 100vw, 50vw' })}<div class="bd"><h3>Under rydning</h3><p>Slagleklipperen i gang i mandshøje tagrør.</p></div></figure>
    <figure class="card" style="margin:0">${IMG.ryddet({ sizes: '(max-width:900px) 100vw, 50vw' })}<div class="bd"><h3>Efter rydning</h3><p>Samme type areal, når maskinen har været igennem.</p></div></figure>
  </div>
  <div class="tscroll mt"><table class="ptable"><thead><tr><th>Rydning med slagleklipper</th><th>Pris</th></tr></thead><tbody>
    <tr><td>Startpris</td><td>800 kr.</td></tr>
    <tr><td>Græs, brombær eller krat<small>Samme timepris uanset bevoksning</small></td><td>800 kr./time</td></tr>
    <tr><td>Tillæg<small>Meget ujævnt terræn, sten og rødder, ekstra vanskelig adgang</small></td><td>Efter aftale</td></tr>
  </tbody></table></div>
</div></section>
<section class="tint">${grass}<div class="wrap">
  <div class="sec-head"><p class="eyebrow">${ico('leaf')}Natur og biodiversitet</p><h2>Pleje, der giver <span class="hl">plads til mere liv</span></h2></div>
  <div class="cards">
    <div class="card"><div class="bd">${ico('alert', 'badge')}<h3>Vild pastinak</h3><p>En invasiv plante, der breder sig hurtigt langs veje og på åbne arealer og skygger alt andet væk. Plantesaften kan give forbrændinger på huden i sollys. Bekæmpelsen skåner biodiversiteten og giver hjemmehørende arter lyset tilbage.</p></div></div>
    <div class="card"><div class="bd">${ico('deer', 'badge')}<h3>Naturarealer til vildtet</h3><p>Pleje og åbning af arealer, så der opstår lysninger, spor og dækning til gavn for vildtet – og for alt det, der lever af det samme.</p></div></div>
    <div class="card"><div class="bd">${ico('spray', 'badge')}<h3>Sprøjtning – S2-autoriseret</h3><p>Hvor det er den rigtige løsning, udfører vi sprøjtning af ukrudt, svampe og skadedyr. Med S2-autorisation, de rigtige midler og den rigtige dosering. Ring for tilbud.</p></div></div>
  </div>
</div></section>
<section id="drone"><div class="wrap split">
  <div>
    <p class="eyebrow">${ico('drone')}Droneinspektion</p>
    <h2>Se det hele <span class="hl">fra oven</span></h2>
    <p class="lead">Vi er uddannede dronepiloter, og en drone ser det, man ikke kan se fra jorden: tagrygge, skorstene, tagrender, store haller og arealer, der er svære at overskue.</p>
    <ul class="checks"><li>Inspektion af tage og bygninger</li><li>Overblik over arealer før og efter rydning</li><li>Lokalisering af bo, skader og adgangsveje i højden</li></ul>
    <h3>Droneinspektion: 2.000 kr. <small style="font-size:.6em">(efter aftale)</small></h3>
  </div>
  <figure class="photo">${IMG.drone()}</figure>
</div></section>`,
});

/* ---------- Vintertjeneste ---------- */
page({
  path: '/vintertjeneste/', title: 'Snerydning og vintertjeneste i Vordingborg | Rismosens Pest Control',
  desc: 'Snerydning, saltning og grusning i Vordingborg, Nyråd, Ørslev, Præstø og på Møn. Parcelhus fra 1.000 kr. Abonnement til virksomheder og boligforeninger. Beredskab døgnet rundt.',
  crumbs: [['Vintertjeneste', '/vintertjeneste/']],
  schema: [{ '@type': 'Service', name: 'Snerydning og glatførebekæmpelse', provider: { '@id': SITE + '/#virksomhed' }, areaServed: AREAS }],
  body: `${head({ crumbs: [['Vintertjeneste', '/vintertjeneste/']], eyebrow: 'Vintertjeneste · 1. november – 31. marts', eIco: 'snow', h1: 'Når sneen falder, <span class="hl">rykker vi ud.</span>', lead: 'Snerydning og glatførebekæmpelse for parcelhuse, virksomheder og boligforeninger i Vordingborg, Nyråd, Ørslev, Præstø og på Møn. Beredskab døgnet rundt i hele vintersæsonen.', art: ico('snow') })}
<section class="trust"><div class="wrap">
  <div>${ico('bolt')}<span><b>Hurtig udrykning</b>Klar, når sneen falder</span></div>
  <div>${ico('wrench')}<span><b>Driftssikker maskine</b>Honda ATV med 150 cm plov</span></div>
  <div>${ico('frost')}<span><b>Salt og grus</b>Glatførebekæmpelse som tilvalg</span></div>
  <div>${ico('users')}<span><b>Fast kontakt</b>Du kender den, der kommer</span></div>
</div></section>
<section><div class="wrap">
  <div class="split">
    <div><h2>Sikre arealer <span class="hl">hele vinteren</span></h2><p class="lead">Vi holder jeres arealer sikre og fremkommelige. Med ATV og professionel sneskovl klarer vi både store og små opgaver hurtigt – og du ved, hvem der kommer.</p>
      <ul class="checks"><li>Udrykning efter aftale – fx ved 3 cm sne eller efter behov</li><li>Honda Foreman 520 ATV med 150 cm sneskovl</li><li>Fejet, brændstof og almindeligt slid er inkluderet</li><li>Prioriteret udrykning i hele vintersæsonen</li></ul></div>
    <figure class="photo">${IMG.sne()}<span class="tag">Døgnet rundt</span></figure>
  </div>
  <div class="mt-l">${snowCalc}</div>
  <div class="cards two mt-l">
    <div class="card"><div class="bd">${ico('home', 'badge')}<h3>Standard parcelhus</h3><p>Vi rydder dit fortov med sneslynge til fast pris. Indkørsel kan tilkøbes.</p>
      <div class="tscroll"><table class="ptable"><tbody><tr><td>Rydning af fortov<small>Pr. gang, fast pris</small></td><td>1.000 kr.</td></tr><tr><td>Vinterabonnement<small>Inkl. saltning</small></td><td>3.500 kr.</td></tr><tr><td>Indkørsel</td><td>Merpris</td></tr></tbody></table></div>
      <p class="small muted" style="margin:1rem 0 0"><strong>Saml din vej</strong> – går I flere naboer sammen, får I et billigere tilbud.</p></div></div>
    <div class="card"><div class="bd">${ico('clock', 'badge')}<h3>Timepris – erhverv</h3><p>Til enkeltopgaver og arealer, der ikke passer i en pakke.</p>
      <div class="tscroll"><table class="ptable"><tbody><tr><td>Snerydning med ATV<small>Inkl. fører, brændstof, sneskovl og almindeligt slid</small></td><td>950 kr./time</td></tr><tr><td>Nat, weekend og helligdage</td><td>+25–50 %</td></tr><tr><td>Saltning, grusning, ekstra rydning</td><td>Tilvalg</td></tr></tbody></table></div>
      <p class="small muted" style="margin:1rem 0 0">Erhvervspriser er ekskl. moms.</p></div></div>
  </div>
  <div class="mt-l">
    <h2>Abonnement med <span class="hl">pris pr. udkald</span></h2>
    <div class="tscroll"><table class="ptable multi"><thead><tr><th>Kundetype</th><th>Areal (ca.)</th><th>Sæsonabonnement</th><th>Pris pr. udkald</th></tr></thead><tbody>
      <tr><td>Lille virksomhed<small>Kontor, butik, mindre ejendom</small></td><td>Op til 500 m²</td><td>5.000 kr.</td><td>700 kr.</td></tr>
      <tr><td>Mellemstor virksomhed<small>Lager, værksted, større ejendom</small></td><td>500–1.500 m²</td><td>8.000 kr.</td><td>1.000 kr.</td></tr>
      <tr><td>Stor virksomhed / boligforening<small>Industrigrund, parkeringspladser, fællesarealer</small></td><td>1.500–3.000 m²+</td><td>13.000 kr.</td><td>1.400 kr.</td></tr>
    </tbody></table></div>
    <p class="small muted" style="margin-top:.8rem">Priser er ekskl. moms. Abonnementet gælder for perioden 1. november – 31. marts.</p>
  </div>
  <div class="mt-l">
    <h2>Fast pris for <span class="hl">hele vinteren</span></h2>
    <p class="lead">Inkl. alle rydninger i perioden (efter aftale). Så er budgettet det samme, uanset hvad vejret finder på.</p>
    <div class="tscroll"><table class="ptable"><tbody>
      <tr><td>Mindre virksomhed<small>Op til ca. 500 m²</small></td><td>15.000 – 20.000 kr.</td></tr>
      <tr><td>Mellemstor virksomhed<small>500–1.500 m²</small></td><td>20.000 – 35.000 kr.</td></tr>
      <tr><td>Stor virksomhed / boligforening<small>1.500 m²+</small></td><td>35.000 – 60.000 kr.</td></tr>
    </tbody></table></div>
  </div>
  <div class="note mt">${ico('eye')}<div><p><strong>Gratis besigtigelse.</strong> Vi kommer gerne forbi og giver et uforpligtende tilbud. Ring på <a href="${TEL_HREF}">${TEL}</a>.</p></div></div>
</div></section>`,
});

/* ---------- Priser ---------- */
const PR = [
  ['Rotter og mus', 'rotte', [['Rottebekæmpelse – standard', '1.500 kr.'], ['Rottebekæmpelse – bygningsinspektion', '1.500 kr.', 'Lovpligtig'], ['Rotteskydning', '800 kr./time', 'Aften og nat'], ['Musebekæmpelse', '1.500 kr.']]],
  ['Hvepse og gedehamse', 'hveps', [['Hvepsebo fjernes', '1.200 kr.'], ['Stort hvepsebo', '1.500 kr.'], ['Gedehamsebo fjernes', '1.200 kr.'], ['Stort gedehamsebo', '1.500 kr.'], ['Ekstra bo', 'Fra 250 kr.', 'Pr. bo ved samme besøg']]],
  ['Muldvarpe og mosegrise', 'muldvarp', [['Muldvarpebekæmpelse', '1.500 kr.', 'Op til 1.500 m² – med fangstgaranti'], ['Muldvarpebekæmpelse', '2.000 kr.', 'Op til 3.000 m²'], ['Mosegrisebekæmpelse', '1.500 kr.', 'Op til 1.500 m²'], ['Mosegrisebekæmpelse', '2.000 kr.', 'Op til 3.000 m²']]],
  ['Myrer', 'myre', [['Myrebasis', '1.500 kr.', '3 behandlinger'], ['Myrefri sommer', '2.500 kr.'], ['Myre serviceaftale', '3.500 kr.']]],
  ['Øvrige skadedyr', 'husmaar', [['Husmår', '2.000 kr.', 'Inkl. opsætning af fælder (efter aftale)'], ['Duebekæmpelse', '800 kr./time', 'Regulering af tamduer på ejendom eller lagerhal'], ['Edderkopper', '1.500 kr.', 'Enkelt udendørs'], ['Tusindben og bænkebidere', '1.000 kr.', 'Enkelt udendørs']]],
  ['Pakker, inspektion og naturpleje', 'ugle', [['Premium-pakke på skadedyr', '8.000 kr.', '1 års abonnement'], ['Droneinspektion', '2.000 kr.', 'Efter aftale'], ['Slagleklipper – startpris', '800 kr.'], ['Rydning af græs, brombær og krat', '800 kr./time']]],
];
page({
  path: '/priser/', title: 'Priser 2027 – Skadedyrsbekæmpelse | Rismosens Pest Control',
  desc: 'Prisliste 2027: Rottebekæmpelse 1.500 kr., hvepsebo fra 1.200 kr., muldvarp fra 1.500 kr., myrer fra 1.500 kr., husmår 2.000 kr. Prøv prisberegneren og få et overslag.',
  crumbs: [['Priser', '/priser/']],
  schema: [{ '@type': 'OfferCatalog', name: 'Prisliste 2027', itemListElement: PR.flatMap(r => r[2]).filter(r => /^\d/.test(r[1]) && !r[1].includes('time')).map(([n, p, s]) => ({ '@type': 'Offer', name: s ? `${n} (${s})` : n, price: p.replace(/\D/g, ''), priceCurrency: 'DKK' })) }],
  body: `${head({ crumbs: [['Priser', '/priser/']], eyebrow: 'Prisliste 2027', eIco: 'tag', h1: 'Klare priser. <span class="hl">Ingen overraskelser.</span>', lead: 'Du skal vide, hvad det koster, før vi går i gang. Klik dig frem til en pris i beregneren – eller se hele listen herunder.', art: ico('tag') })}
<section><div class="wrap">
  ${priceCalc}
  <div class="layout mt-l">
    <div>
      ${PR.map(([t, il, rows]) => `<div class="pgroup"><div class="calc-head" style="margin-bottom:.8rem">${ill(il, 96)}<h3 style="margin:0">${t}</h3></div><div class="tscroll"><table class="ptable"><tbody>${rows.map(([a, b, s]) => `<tr><td>${a}${s ? `<small>${s}</small>` : ''}</td><td>${b}</td></tr>`).join('')}</tbody></table></div></div>`).join('')}
      <div class="pgroup"><h3>Øvrige ydelser</h3><ul class="checks"><li>Udvidet inspektion og rådgivning</li><li>Forebyggelse og sikring af ejendomme</li><li>Serviceaftaler – privat og erhverv</li><li>Bekæmpelse af flere skadedyr – efter behov</li><li><a href="/vintertjeneste/">Vintertjeneste og snerydning</a> – se særskilte priser</li></ul></div>
      <div class="note">${ico('star')}<div><p><strong>Skræddersyet tilbud.</strong> Har du en større ejendom, flere skadedyr på én gang eller en opgave, der ikke står på listen? Kontakt os, så finder vi en løsning og en pris, der passer.</p></div></div>
    </div>
    <aside class="aside">${callBox('Få en fast pris')}${promise}</aside>
  </div>
</div></section>`,
});

/* ---------- Om os ---------- */
page({
  path: '/om-os/', title: 'Om os | Rismosens Pest Control',
  desc: 'Rismosens Pest Control er autoriseret skadedyrsbekæmper, S2-autoriseret og dronepilot. Lokalt i Vordingborg og på Sydsjælland – og overbevist om, at gift ikke hører hjemme i naturen.',
  crumbs: [['Om os', '/om-os/']],
  body: `${head({ crumbs: [['Om os', '/om-os/']], eyebrow: 'Om os', eIco: 'heart', h1: 'Rismosens Pest Control. <span class="hl">Det er os, du får fat i.</span>', logoArt: true, lead: 'Rismosens Pest Control er et lille, lokalt firma. Det betyder, at den, der tager telefonen, også er den, der kommer – og den, der står inde for arbejdet bagefter.' })}
<section><div class="wrap split top">
  <figure class="photo g">${IMG.portraet({ eager: true })}</figure>
  <div class="prose">
    <h2>Fra skadedyr <span class="hl">til naturpleje</span></h2>
    <p>Rismosens Pest Control er autoriseret skadedyrsbekæmper, og vi arbejder lokalt i Vordingborg og på Sydsjælland. Vores kunder er parcelhusejere, sommerhusejere, landmænd, virksomheder, genbrugspladser, rideskoler – og en dyrehave og en zoo ind imellem.</p>
    <p>Det, de har til fælles, er, at de gerne vil af med et problem uden at få et nyt. Derfor arbejder vi uden gift i naturen og vandmiljøet, og derfor bruger vi lige så meget tid på at finde ud af, <em>hvorfor</em> dyrene er der, som på at fjerne dem.</p>
    <p>Rismosens Pest Control har altid hørt hjemme udenfor. Det er nok også derfor, arbejdet er vokset: fra rotter og hvepsebo til rydning af krat og siv, pleje af naturarealer til vildtet, bekæmpelse af vild pastinak – og snerydning, når vinteren melder sig. Ét opkald, mange løsninger.</p>
    <h2>Papirerne i orden</h2>
    <ul class="iconlist"><li>${ico('shield')}Autoriseret skadedyrsbekæmper</li><li>${ico('spray')}S2-autoriseret til sprøjtning af ukrudt, svampe og skadedyr</li><li>${ico('drone')}Dronepilot – inspektion fra luften</li><li>${ico('badge')}CVR-nr. ${CVR}</li></ul>
  </div>
</div></section>
<section class="tint">${grass}<div class="wrap">
  <div class="cards">
    <figure class="card" style="margin:0">${IMG.muldvarp({ sizes: '(max-width:900px) 100vw, 33vw' })}<div class="bd"><h3>I haven</h3><p>Fælder frem for gift.</p></div></figure>
    <figure class="card" style="margin:0">${IMG.kunde({ sizes: '(max-width:900px) 100vw, 33vw' })}<div class="bd"><h3>Hos kunden</h3><p>Ærlig besked og klar pris.</p></div></figure>
    <figure class="card" style="margin:0">${IMG.natur({ sizes: '(max-width:900px) 100vw, 33vw' })}<div class="bd"><h3>I naturen</h3><p>Den skal der passes på.</p></div></figure>
  </div>
</div></section>
<section class="dark">${grass}<div class="wrap">
  <div class="sec-head c"><p class="eyebrow">${ico('star')}Derfor vælger kunderne os</p><h2>Fem gode <span class="hl2">grunde</span></h2></div>
  <ul class="iconlist" style="grid-template-columns:repeat(auto-fit,minmax(14rem,1fr))">
    <li>${ico('shield')}Autoriseret skadedyrsbekæmper</li><li>${ico('bolt')}Hurtig udrykning</li><li>${ico('eye')}Professionel og diskret service</li><li>${ico('check')}Effektive og lovlige metoder</li><li>${ico('star')}Høj kvalitet – hver gang</li>
  </ul>
</div></section>`,
});

/* ---------- Kontakt ---------- */
page({
  path: '/kontakt/', title: 'Kontakt – ring 50 50 14 95 | Rismosens Pest Control',
  desc: 'Kontakt Rismosens Pest Control på telefon 50 50 14 95 eller rismosen@gmail.com. Autoriseret skadedyrsbekæmper i Vordingborg, Præstø, Møn og på Sydsjælland.',
  crumbs: [['Kontakt', '/kontakt/']], cta: false,
  body: `<section class="page-head page-head-slim"><div class="wrap"><h1>Ring i dag – <span class="hl">vi hjælper året rundt.</span></h1></div></section>
<section><div class="wrap split top">
  <figure class="photo">${IMG.telefon({ sizes: '(max-width:860px) 90vw, 40vw' })}</figure>
  <div>
    <p class="eyebrow">${ico('phone')}Ring til os</p>
    <a class="bigtel" href="${TEL_HREF}">${ico('phone')}${TEL}</a>
    <p class="lead"><a href="mailto:${MAIL}">${MAIL}</a><br>CVR-nr. ${CVR}</p>
    <h3 class="mt">Gør opkaldet nemt</h3>
    <ul class="iconlist"><li>${ico('eye')}Hvad ser eller hører du – og hvor?</li><li>${ico('clock')}Hvor længe har det stået på?</li><li>${ico('home')}Bolig, sommerhus, landbrug eller erhverv?</li><li>${ico('search')}Tag gerne et billede, du kan sende</li></ul>
    <ul class="tags">${[...AREAS, 'Sydsjælland'].map(a => `<li>${ico('pin')}${a}</li>`).join('')}</ul>
  </div>
</div></section>
<section class="tint" id="skriv"><div class="wrap narrow">
  <form class="calc" name="kontakt" method="POST" action="/tak/" data-netlify="true" netlify-honeypot="website">
    <input type="hidden" name="form-name" value="kontakt">
    <input type="hidden" name="subject" value="Besked fra rismosens.dk">
    <div class="calc-head">${ico('mail')}<div><h3>Skriv til os</h3><p>Vi svarer hurtigst muligt.</p></div></div>
    <p class="hp"><label>Udfyld ikke dette felt <input name="website" tabindex="-1" autocomplete="off"></label></p>
    <div class="form-grid">
      <div><label for="f-navn">Navn</label><input id="f-navn" type="text" name="navn" required autocomplete="name"></div>
      <div><label for="f-tlf">Telefon</label><input id="f-tlf" type="tel" name="telefon" required autocomplete="tel"></div>
      <div><label for="f-mail">E-mail</label><input id="f-mail" type="email" name="email" autocomplete="email"></div>
      <div><label for="f-by">Postnr. og by</label><input id="f-by" type="text" name="by" autocomplete="address-level2"></div>
      <div class="full"><label for="f-emne">Hvad drejer det sig om?</label><select id="f-emne" name="emne">${pests.map(p => `<option>${p.nav}</option>`).join('')}<option>Naturpleje / rydning</option><option>Vintertjeneste</option><option>Droneinspektion</option><option>Andet</option></select></div>
      <div class="full"><label for="f-besked">Besked</label><textarea id="f-besked" name="besked" required placeholder="Fortæl kort, hvad du oplever"></textarea></div>
      <div class="full"><button class="btn btn-y" type="submit">Send besked ${ico('arrow')}</button><p class="small muted" style="margin:.9rem 0 0">Dine oplysninger bruges kun til at besvare din henvendelse.</p></div>
    </div>
  </form>
</div></section>`,
});

page({
  path: '/tak/', title: 'Tak for din besked | Rismosens Pest Control', desc: 'Tak for din henvendelse til Rismosens Pest Control.', noindex: true, cta: false,
  body: `<section class="page-head"><div class="wrap"><div><p class="eyebrow">${ico('check')}Modtaget</p><h1>Tak – <span class="hl">vi vender tilbage.</span></h1><p class="lead">Din besked er sendt. Haster det, så ring på <a href="${TEL_HREF}">${TEL}</a>.</p><div class="cta-row"><a class="btn btn-y" href="/">Til forsiden</a></div></div></div></section>`,
});
page({
  path: '/404.html', title: 'Siden blev ikke fundet | Rismosens Pest Control', desc: 'Siden findes ikke.', noindex: true,
  body: `<section class="page-head"><div class="wrap"><div><p class="eyebrow">404</p><h1>Den side <span class="hl">er stukket af.</span></h1><p class="lead">Måske er den flyttet. Prøv forsiden – eller ring, hvis det er et skadedyr, du leder efter.</p><div class="cta-row"><a class="btn btn-y" href="/">Til forsiden</a><a class="btn btn-ghost" href="/skadedyrsbekaempelse/">Se skadedyr</a></div></div><div class="ph-ill">${ill('mus', 512)}</div></div></section>`,
});

/* ---------- Skriv filer ---------- */
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(join(root, 'src/assets'), join(out, 'assets'), { recursive: true });
// Cache-busting: alle /assets/-adresser får ?v=<hash af indholdet>, så browsere
// aldrig viser gammel CSS, JS eller gamle billeder efter en opdatering.
const hash = createHash('sha1');
for (const f of readdirSync(join(root, 'src/assets'), { recursive: true, withFileTypes: true }).filter(f => f.isFile()).map(f => join(f.parentPath, f.name)).sort()) hash.update(f).update(readFileSync(f));
const V = hash.digest('hex').slice(0, 10);
const bust = t => t.replace(/(\/assets\/[\w\-./]+\.(?:css|js|webp|jpg|png|woff2))(?!\?)/g, `$1?v=${V}`);
for (const f of ['site.css', 'site.js']) writeFileSync(join(out, 'assets', f), bust(readFileSync(join(out, 'assets', f), 'utf8')));
for (const p of pages) {
  let html = bust(layout(p));
  if (p.noindex) html = html.replace('<link rel="canonical"', '<meta name="robots" content="noindex">\n<link rel="canonical"');
  const file = p.path.endsWith('.html') ? join(out, p.path) : join(out, p.path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}
const today = new Date().toISOString().slice(0, 10);
writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter(p => !p.noindex).map(p => `  <url><loc>${SITE}${p.path}</loc><lastmod>${today}</lastmod><priority>${p.path === '/' ? '1.0' : '0.8'}</priority></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
// Beregnerne ligger nu på de sider, de handler om
writeFileSync(join(out, '_redirects'), `/beregnere/ /skadedyrsbekaempelse/ 301\n/beregnere /skadedyrsbekaempelse/ 301\n/om-jes/ /om-os/ 301\n/om-jes /om-os/ 301\n`);
console.log(`Byggede ${pages.length} sider til dist/`);
