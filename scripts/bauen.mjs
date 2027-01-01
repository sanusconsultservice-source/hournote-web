/** Erzeugt alle Seiten aus texte/*.json, angaben.mjs und recht/*.json (Kopien aus der App): `node scripts/bauen.mjs`. Braucht keine Pakete. */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { ADRESSE, ANBIETER, APP_NAME, LOHN_APP, STORES } from './angaben.mjs';

/** Reihenfolge in der Sprachauswahl. Neue Sprache: texte/<kürzel>.json, recht/<kürzel>.json und die Bilder dazulegen, hier eintragen. */
const SPRACHEN = [
  'de', 'en', 'es', 'ca', 'gl', 'eu', 'fr', 'pt', 'it', 'sc', 'fur', 'co', 'ro', 'la', 'eo', 'nl', 'af', 'fy', 'da', 'sv', 'nb', 'nn', 'is', 'fi',
  'et', 'lv', 'lt', 'pl', 'cs', 'sk', 'sl', 'hr', 'bs', 'sr', 'mk', 'bg', 'sq', 'el', 'hu', 'mt', 'ga', 'cy', 'tr', 'az', 'ru', 'uk', 'be', 'ka',
  'hy', 'kk', 'ky', 'uz', 'tg', 'mn', 'ar', 'he', 'fa', 'ps', 'ku', 'ckb', 'ur', 'hi', 'bn', 'as', 'ne', 'si', 'gu', 'pa', 'mr', 'or', 'ta', 'te',
  'kn', 'ml', 'th', 'lo', 'km', 'my', 'vi', 'id', 'ms', 'jv', 'fil', 'ceb', 'mg', 'sw', 'am', 'so', 'ha', 'yo', 'zu', 'sn', 'rw', 'ht', 'zh',
  'zh-Hant', 'ja', 'ko',
];
/** Kennung im HTML, wo sie vom Kürzel abweicht. */
const KENNUNG = { pt: 'pt-BR', zh: 'zh-Hans', sr: 'sr-Latn' };
const RECHTS_NACH_LINKS = ['ar', 'fa', 'ur', 'he', 'ps', 'ckb'];
/** Fraunces kann nur Latein. Dort stehen auch Überschriften in der Textschrift (siehe style.css). */
const OHNE_FRAUNCES = ['ru', 'uk', 'be', 'bg', 'mk', 'kk', 'ky', 'mn', 'tg', 'ha', 'el', 'hy', 'ka', 'am', 'he', 'ar', 'fa', 'ur', 'ps', 'ckb', 'hi', 'bn', 'as', 'ne', 'si', 'gu', 'pa', 'mr', 'or', 'ta', 'te', 'kn', 'ml', 'my', 'km', 'lo', 'th', 'zh', 'zh-Hant', 'ja', 'ko'];
const DATEI = { start: 'index.html', support: 'support.html', datenschutz: 'privacy.html', impressum: 'legal-notice.html', agb: 'terms.html' };
const DATEI_DE = { ...DATEI, datenschutz: 'datenschutz.html', impressum: 'impressum.html', agb: 'agb.html' };

const lies = (pfad) => JSON.parse(readFileSync(pfad, 'utf8'));
const TEXTE = Object.fromEntries(SPRACHEN.map((s) => [s, {
  ...lies(`scripts/texte/${s}.json`),
  kennung: KENNUNG[s] ?? s,
  seiten: s === 'de' ? DATEI_DE : Object.fromEntries(Object.entries(DATEI).map(([k, v]) => [k, `${s}/${v}`])),
}]));
/** Namen der Knöpfe in der App, auf die die AGB verweisen. */
const KNOEPFE = lies('scripts/knoepfe.json');
/** Oben im Menü stehen die ersten vier, die AGB nur im Fuß. */
const SEITEN = ['start', 'support', 'datenschutz', 'impressum', 'agb'];
const h = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const oeffentlich = (pfad) => ADRESSE + pfad.replace(/(^|\/)index\.html$/, '$1');

/** Macht Adressen im Text antippbar. rtl: Zeilen ohne arabische oder hebräische Schrift behalten ihre Richtung, sonst stünde die Postleitzahl hinter dem Ort. */
const LINKS = ['apple.com/legal/privacy', 'policies.google.com/privacy', 'docs.github.com/site-policy', 'reportaproblem.apple.com'];
const verlinkt = (s, rtl = false) => {
  let t = h(s).replaceAll(ANBIETER.email, `<a dir="ltr" href="mailto:${ANBIETER.email}">${ANBIETER.email}</a>`);
  t = t.replaceAll(ANBIETER.telefon, `<a dir="ltr" href="tel:${ANBIETER.telefon.replace(/ /g, '')}">${ANBIETER.telefon}</a>`);
  for (const l of LINKS) t = t.replaceAll(l, `<a dir="ltr" href="https://${l}" rel="noopener">${l}</a>`);
  return t.split('\n').map((z) => (rtl && !/[\p{Script=Arabic}\p{Script=Hebrew}]/u.test(z) ? `<bdi dir="ltr">${z}</bdi>` : z)).join('<br>');
};

const SYMBOLE = {
  orte: '<path d="M12 21s-6.5-5.4-6.5-11a6.5 6.5 0 0 1 13 0C18.5 15.6 12 21 12 21z"/><circle cx="12" cy="10" r="2.3"/>',
  felder: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  zwei: '<rect x="8" y="3.5" width="11.5" height="14" rx="2"/><path d="M16 20.5H7a2.5 2.5 0 0 1-2.5-2.5V7M11.5 8.5h4.5M11.5 12.5h4.5"/>',
  belege: '<path d="M4 8.5h3.5l1.5-2.5h6l1.5 2.5H20v11H4z"/><circle cx="12" cy="13.5" r="3.2"/>',
  team: '<circle cx="9" cy="8.5" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0M15 5.8a3 3 0 0 1 0 5.4M17 14.2a5.5 5.5 0 0 1 3.5 4.8"/>',
  ueber: '<circle cx="11" cy="12" r="7.5"/><path d="M11 8v4l2.5 1.5M18.5 4v5M16 6.5h5"/>',
  monat: '<path d="M5 20V11M12 20V5M19 20v-6"/>',
  glocke: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15zM10 20.5h4"/>',
  papier: '<path d="M7 9V4h10v5M7 17H5a1.5 1.5 0 0 1-1.5-1.5V11A2 2 0 0 1 5.5 9h13a2 2 0 0 1 2 2v4.5A1.5 1.5 0 0 1 19 17h-2"/><path d="M7 14h10v6.5H7z"/>',
  kalender: '<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M4 10h16M8 3v4M16 3v4M9 15l2 2 4-4"/>',
  widget: '<rect x="4" y="4" width="16" height="7" rx="2"/><rect x="4" y="14" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="14" width="6.5" height="6.5" rx="2"/>',
  versand: '<path d="M20.5 3.5L3.5 10.5l6.5 3 3 6.5zM10 13.5l4.5-4.5"/>',
};
const TOENE = { orte: 'terrakotta', felder: 'schiefer', zwei: 'petrol', belege: 'gold', team: 'petrol', ueber: 'blau', monat: 'violett', glocke: 'terrakotta', papier: 'schiefer', kalender: 'blau', widget: 'schiefer', versand: 'terrakotta' };
const symbol = (id) => `<span class="symbol ton-${TOENE[id]}"><svg viewBox="0 0 24 24" aria-hidden="true">${SYMBOLE[id]}</svg></span>`;

const rahmen = (sprache, seite, inhalt) => {
  const t = TEXTE[sprache];
  const w = sprache === 'de' ? '' : '../';
  const link = (s, ziel = sprache) => w + TEXTE[ziel].seiten[s];
  const { titel, beschreibung } = t[seite];
  const adresse = oeffentlich(t.seiten[seite]);
  return `<!DOCTYPE html>
<html lang="${t.kennung}"${RECHTS_NACH_LINKS.includes(sprache) ? ' dir="rtl"' : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${h(titel)}</title>
<meta name="description" content="${h(beschreibung)}">
<link rel="canonical" href="${adresse}">
${SPRACHEN.map((s) => `<link rel="alternate" hreflang="${TEXTE[s].kennung}" href="${oeffentlich(TEXTE[s].seiten[seite])}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${oeffentlich(TEXTE.en.seiten[seite])}">
<link rel="icon" href="${w}favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="${w}img/icon-32.png">
<link rel="apple-touch-icon" href="${w}img/apple-touch-icon.png">
<meta name="theme-color" content="#1f6f63">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${APP_NAME}">
<meta property="og:title" content="${h(titel)}">
<meta property="og:description" content="${h(beschreibung)}">
<meta property="og:url" content="${adresse}">
<meta property="og:image" content="${ADRESSE}img/vorschau-${sprache}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="${t.ort}">
<meta name="twitter:card" content="summary_large_image">
${OHNE_FRAUNCES.includes(sprache) ? '' : `<link rel="preload" href="${w}schriften/fraunces.woff2" as="font" type="font/woff2" crossorigin>\n`}<link rel="stylesheet" href="${w}style.css">
</head>
<body>
<a class="sprung" href="#inhalt">${t.zumInhalt}</a>
<header>
  <div class="breite kopf">
    <a class="marke" href="${link('start')}"><img src="${w}img/icon-192.png" alt="" width="44" height="44"><span><strong>${APP_NAME}</strong><small>${t.untertitel}</small></span></a>
    <nav aria-label="${t.menue}">
      ${SEITEN.slice(0, 4).map((s) => `<a href="${link(s)}"${s === seite ? ' aria-current="page"' : ''}>${t.nav[s]}</a>`).join('\n      ')}
    </nav>
    <details class="sprachen">
      <summary aria-label="${t.sprache}: ${t.name}">${t.name}</summary>
      <ul>
        ${SPRACHEN.map((s) => `<li><a href="${link(seite, s)}" lang="${TEXTE[s].kennung}" hreflang="${TEXTE[s].kennung}"${s === sprache ? ' aria-current="true"' : ''}><bdi>${TEXTE[s].name}</bdi></a></li>`).join('\n        ')}
      </ul>
    </details>
  </div>
</header>
<main id="inhalt" class="breite${seite === 'start' ? '' : ' schmal'}">
${inhalt(t, w, link, sprache)}
</main>
<footer>
  <div class="breite fuss">
    <span>© ${new Date().getFullYear()} ${ANBIETER.firma}</span>
    ${SEITEN.slice(1).map((s) => `<a href="${link(s)}">${t.nav[s]}</a>`).join('\n    ')}
  </div>
</footer>
</body>
</html>
`;
};

const stores = (t, w, sprache) => {
  const apple = STORES.apple && `<a href="${STORES.apple}" rel="noopener"><img src="${w}img/badges/appstore-${sprache}.svg" alt="${t.storeApple}" height="48"></a>`;
  const google = STORES.google && `<a href="${STORES.google}" rel="noopener"><img src="${w}img/badges/googleplay-${sprache}.svg" alt="${t.storeGoogle}" height="48"></a>`;
  return `<p class="stores">${apple}${google}</p>`;
};

const bild = (t, w, sprache, id, alt = t.start.bilder[id], art = 'loading="lazy"') =>
  `<img src="${w}img/screens/${sprache}-${id}.jpg" alt="${h(alt)}" width="585" height="1266" decoding="async" ${art}>`;

const karten = (liste) => `<div class="karten">
    ${liste.map(([id, titel, text]) => `<div class="karte">${symbol(id)}<h3>${titel}</h3><p>${text}</p></div>`).join('\n    ')}
  </div>`;

const start = (t, w, link, sprache) => {
  const s = t.start;
  return `
<section class="auftakt">
  <div>
    <h1>${s.h1}</h1>
    <p class="lead">${s.lead}</p>
    <ul class="kurz">${s.kurz.map((p) => `<li>${p}</li>`).join('')}</ul>
    ${stores(t, w, sprache)}
  </div>
  <div class="handy">${bild(t, w, sprache, 'start', undefined, 'fetchpriority="high"')}</div>
</section>

<section aria-labelledby="weg">
  <h2 id="weg">${s.wegTitel}</h2>
  <ol class="weg">
    ${s.weg.map(([titel, text], i) => `<li>${bild(t, w, sprache, ['zettel', 'unterschrift', 'vorschau'][i])}<h3>${titel}</h3><p>${text}</p></li>`).join('\n    ')}
  </ol>
  <p class="klein">${s.bilderHinweis}</p>
</section>

<section aria-labelledby="kann">
  <h2 id="kann">${s.kannTitel}</h2>
  ${karten(s.kann)}
</section>

<section aria-labelledby="plan">
  <h2 id="plan">${s.planTitel}</h2>
  <ul class="weg">
    ${s.plan.slice(0, 3).map(([, titel, text], i) => `<li>${bild(t, w, sprache, ['erfassen', 'dienstplan', 'urlaub'][i], `${APP_NAME}: ${titel}`)}<h3>${titel}</h3><p>${text}</p></li>`).join('\n    ')}
  </ul>
  ${karten(s.plan.slice(3))}
</section>

<section class="daten" aria-labelledby="daten">
  <h2 id="daten">${s.datenTitel}</h2>
  <p>${s.datenText}</p>
  <p><a href="${link('datenschutz')}">${s.datenLink}</a></p>
</section>

<section aria-labelledby="preis">
  <h2 id="preis">${s.preisTitel}</h2>
  <div class="preise">
    <div class="karte"><h3>${s.frei}</h3><ul>${s.freiPunkte.map((p) => `<li>${p}</li>`).join('')}</ul></div>
    <div class="karte voll"><h3>${s.voll}</h3><p class="preis"><strong>${s.preis}</strong> ${s.einmalig}</p><ul>${s.vollPunkte.map((p) => `<li>${p}</li>`).join('')}</ul></div>
  </div>
  <p class="klein">${s.preisFuss}</p>
</section>

<p class="mehr"><a href="${link('support')}">${s.mehr}</a></p>`;
};

const support = (t, w) => {
  const s = t.support;
  return `
<h1>${s.h1}</h1>
<p class="lead">${s.lead}</p>
<div class="karte kontakt">
  <img src="${w}img/jan-lukas-maushagen.jpg" alt="${ANBIETER.inhaber}" width="112" height="140">
  <div>
    <p class="name">${ANBIETER.inhaber}</p>
    <p class="klein">${s.rolle}</p>
    <blockquote>${s.motivation}</blockquote>
    <p>${s.email}: ${verlinkt(ANBIETER.email)}<br>${s.telefon}: ${verlinkt(ANBIETER.telefon)}</p>
    <address><bdi dir="ltr">${ANBIETER.strasse}, ${ANBIETER.ort}</bdi><br>${s.land}</address>
  </div>
</div>
<p class="klein">${s.hinweis}</p>
<h2>${s.faqTitel}</h2>
${s.faq.map(([gruppe, fragen], g) => `<h3>${gruppe}</h3>\n<div class="fragen">${fragen.map(([f, a], i) => `<details${g + i === 0 ? ' open' : ''}><summary>${f}</summary><p>${verlinkt(a)}</p></details>`).join('\n')}</div>`).join('\n')}`;
};

const einsetzen = (s, sprache) => s.replace(/\{(\w+)\}/g, (ganz, k) => ({ app: APP_NAME, lohnApp: LOHN_APP, ...ANBIETER, ...KNOEPFE[sprache] })[k] ?? ganz);
/** Die beiden Zwischentitel im Abschnitt „Widerrufsbelehrung“ der AGB: Abschnitt und Absätze */
const istZwischentitel = (id, abschnitt, absatz) => id === 'agb' && abschnitt === 4 && (absatz === 0 || absatz === 5);

/** Rechtstext aus der App. Mit zusatz steht der Abschnitt über die Website vor dem letzten Abschnitt (Stand). */
const recht = (id, zusatz) => (t, w, link, sprache) => {
  const abschnitte = lies(`recht/${sprache}.json`)[id];
  const alle = zusatz ? [...abschnitte.slice(0, -1), t[zusatz], abschnitte.at(-1)] : abschnitte;
  const absatz = (a, i, j) => (istZwischentitel(id, i, j) ? `<h3>${h(a)}</h3>` : `<p>${verlinkt(einsetzen(a, sprache), RECHTS_NACH_LINKS.includes(sprache))}</p>`);
  return `
<h1>${t[id].h1}</h1>${t[id].lead ? `\n<p class="lead">${t[id].lead}</p>` : ''}
${alle.map(({ titel, absaetze }, i) => `<h2>${h(einsetzen(titel, sprache))}</h2>\n${absaetze.map((a, j) => absatz(a, i, j)).join('\n')}`).join('\n')}`;
};

const INHALT = { start, support, datenschutz: recht('datenschutz', 'webDatenschutz'), impressum: recht('impressum', 'webImpressum'), agb: recht('agb') };

for (const sprache of SPRACHEN) {
  if (sprache !== 'de') mkdirSync(sprache, { recursive: true });
  for (const seite of SEITEN) writeFileSync(TEXTE[sprache].seiten[seite], rahmen(sprache, seite, INHALT[seite]));
}

// GitHub zeigt 404.html auch für tiefere Pfade, deshalb hier volle Adressen.
writeFileSync('404.html', `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${TEXTE.de.fehlt.titel}</title>
<link rel="stylesheet" href="${ADRESSE}style.css">
</head>
<body>
<main class="breite fehlt">
<h1>404</h1>
<div>
${SPRACHEN.map((s) => `<section lang="${TEXTE[s].kennung}"${RECHTS_NACH_LINKS.includes(s) ? ' dir="rtl"' : ''}><h2>${TEXTE[s].fehlt.titel}</h2><p>${TEXTE[s].fehlt.text} <a href="${oeffentlich(TEXTE[s].seiten.start)}">${TEXTE[s].fehlt.link}</a></p></section>`).join('\n')}
</div>
</main>
</body>
</html>
`);
writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${SPRACHEN.flatMap((s) => SEITEN.map((x) => `<url><loc>${oeffentlich(TEXTE[s].seiten[x])}</loc></url>`)).join('\n')}
</urlset>
`);
