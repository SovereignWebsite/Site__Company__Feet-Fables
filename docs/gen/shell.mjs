// The shared page shell for every page of the Feetfables proof of concept: head (Open Graph, noindex),
// the family credit, the design picker, the proof-of-concept banner, the header and the footer.
// node docs/gen/build.mjs writes site/ from docs/gen/content.mjs with this shell.
export const HOST = 'feet-fables.company.sovereignweb.site';
export const REPO = 'Site__Company__Feet-Fables';
export const SITE = 'Feetfables: a proof of concept';
export const BANNER = 'A proof of concept by Sovereign Website, made from Feetfables’ public website. Not the official Feetfables site: visit <a href="https://feetfables.com/">feetfables.com</a>.';
export const BANNER_TEXT = 'A proof of concept by Sovereign Website, made from Feetfables’ public website. Not the official Feetfables site: visit feetfables.com.';

import { mark } from './art.mjs';
export { mark };

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const DESIGNS = [
  { n: 1, name: 'Shelf', desc: 'One page per topic' },
  { n: 2, name: 'Storybook', desc: 'Chapters on one scroll' },
  { n: 3, name: 'Gallery', desc: 'Pairs as tiles' },
  { n: 4, name: 'Workshop', desc: 'Tabs, one topic at a time' },
  { n: 5, name: 'Night shelf', desc: 'Dark, bold, playful' },
];

// Small thumbnails drawn for the picker (own drawings, no images).
const THUMBS = {
  1: '<rect x="1" y="1" width="118" height="74" rx="2" class="tp-bg"/><rect x="6" y="6" width="108" height="5" rx="2" class="tp-fg"/><rect x="6" y="16" width="62" height="7" rx="2" class="tp-ac"/><rect x="6" y="28" width="100" height="3" rx="2" class="tp-fg"/><rect x="6" y="34" width="88" height="3" rx="2" class="tp-fg"/><rect x="6" y="42" width="34" height="26" rx="2" class="tp-ac"/><rect x="43" y="42" width="34" height="26" rx="2" class="tp-fg"/><rect x="80" y="42" width="34" height="26" rx="2" class="tp-fg"/>',
  2: '<rect x="1" y="1" width="118" height="74" rx="2" class="tp-bg"/><rect x="6" y="6" width="24" height="64" rx="2" class="tp-fg"/><rect x="36" y="6" width="78" height="14" rx="2" class="tp-ac"/><rect x="36" y="24" width="78" height="3" rx="2" class="tp-fg"/><rect x="36" y="31" width="70" height="3" rx="2" class="tp-fg"/><rect x="36" y="40" width="78" height="14" rx="2" class="tp-ac"/><rect x="36" y="58" width="78" height="3" rx="2" class="tp-fg"/><rect x="36" y="65" width="60" height="3" rx="2" class="tp-fg"/>',
  3: '<rect x="1" y="1" width="118" height="74" rx="2" class="tp-bg"/><rect x="6" y="6" width="34" height="30" rx="2" class="tp-ac"/><rect x="43" y="6" width="34" height="30" rx="2" class="tp-fg"/><rect x="80" y="6" width="34" height="30" rx="2" class="tp-ac"/><rect x="6" y="40" width="34" height="30" rx="2" class="tp-fg"/><rect x="43" y="40" width="34" height="30" rx="2" class="tp-ac"/><rect x="80" y="40" width="34" height="30" rx="2" class="tp-fg"/>',
  4: '<rect x="1" y="1" width="118" height="74" rx="2" class="tp-bg"/><rect x="6" y="6" width="70" height="7" rx="2" class="tp-ac"/><rect x="6" y="18" width="100" height="3" rx="2" class="tp-fg"/><rect x="6" y="27" width="20" height="8" rx="2" class="tp-ac"/><rect x="28" y="27" width="20" height="8" rx="2" class="tp-fg"/><rect x="50" y="27" width="20" height="8" rx="2" class="tp-fg"/><rect x="72" y="27" width="20" height="8" rx="2" class="tp-fg"/><rect x="6" y="38" width="108" height="32" rx="2" class="tp-fg"/>',
  5: '<rect x="1" y="1" width="118" height="74" rx="2" class="tp-dk"/><circle cx="24" cy="22" r="10" class="tp-ac"/><rect x="40" y="14" width="70" height="7" rx="2" class="tp-lt"/><rect x="40" y="25" width="50" height="3" rx="2" class="tp-lt"/><rect x="6" y="40" width="50" height="30" rx="6" class="tp-ac"/><rect x="62" y="40" width="52" height="30" rx="6" class="tp-lt"/>',
};

export function picker(current) {
  const items = DESIGNS.map((d) => {
    const cur = current === d.n ? ' aria-current="page"' : '';
    const tag = d.n === 1 ? 'Live now' : 'Preview';
    return `<li><a href="/designs/${d.n}/"${cur}><img src="/assets/designs/d${d.n}.jpg" alt="" width="640" height="400" loading="lazy"><span class="pn"><strong>${d.n} ${d.name}</strong> <span class="pt">${tag}</span></span><span class="pd">${d.desc}</span></a></li>`;
  }).join('');
  const now = DESIGNS.find((d) => d.n === current);
  return `<nav class="picker" aria-label="Choose a design"><details><summary><span class="pk-l">Choose a design</span>${now ? ` <span class="pk-now">${now.n} ${now.name}</span>` : ''}</summary><div class="pk-panel"><p class="ph">Feet Fables has not picked one; every page uses design 1 until then. <a href="/designs/">About the five</a></p><ul>${items}</ul></div></details></nav>`;
}

export const FAMILY = `<details class="family-credit">
  <summary>Sovereign Website</summary>
  <ul>
    <li><a href="/start/">Start here</a></li>
    <li><a href="/agents/">Use with your AI</a></li>
    <li class="family-gap"><a href="/admin/">How this site was made</a></li>
    <li><a href="https://sovereignwebsite.ai/">Sovereign Website</a></li>
    <li><a href="https://sovereignwebsite.org/">Principles</a></li>
    <li><a href="https://sovereignwebsite.site/">Hosted</a></li>
    <li><a href="https://hub.sovereignweb.site/">Hub</a></li>
    <li><a href="https://agents.sovereignweb.site/">Agents</a></li>
    <li><a href="https://vault.sovereignwebsite.site/">Vault</a></li>
    <li><a href="https://agenticcells.ai/">AgentiCCells</a></li>
    <li><a href="https://riskmandate.ai/">RiskMandate</a></li>
    <li><a href="https://newsroom.sgit.ai/">Newsroom</a></li>
  </ul>
</details>`;

export function head({ path, title, description, css, md }) {
  const url = `https://${HOST}${path}`;
  const t = esc(title), d = esc(description);
  return `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t}</title>
<meta name="description" content="${d}">
<meta name="robots" content="noindex, nofollow">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(SITE)}">
<meta property="og:locale" content="en_GB">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${t}">
<meta property="og:description" content="${d}">
<meta property="og:image" content="https://${HOST}/assets/share/card-1200x630.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Feetfables, a proof of concept by Sovereign Website: socks with stories, drawn as decorative art">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${t}">
<meta name="twitter:description" content="${d}">
<meta name="twitter:image" content="https://${HOST}/assets/share/card-1200x630.jpg">
<link rel="canonical" href="${url}">
${md ? `<link rel="alternate" type="text/markdown" href="${md}">\n` : ''}<link rel="preload" href="/assets/fonts/fraunces.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/base.css">
<link rel="stylesheet" href="${css}">
</head>`;
}

export const NAV = [
  ['/', 'Home'],
  ['/story/', 'Our story'],
  ['/products/', 'Products'],
  ['/illustrators/', 'Illustrators'],
  ['/questions/', 'Questions'],
  ['/wordpress/', 'WordPress'],
  ['/contact/', 'Contact'],
];

export function header(path) {
  const links = NAV.map(([h, l]) => `<a href="${h}"${h === path ? ' aria-current="page"' : ''}>${l}</a>`).join('');
  return `<header class="top">
  <a class="name" href="/">${mark(34)}<span class="brand">Feet Fables</span> <span class="poc">proof of concept</span></a>
  <nav class="own" aria-label="This site">${links}</nav>
</header>`;
}

export const bannerHtml = `<aside class="poc-banner" aria-label="About this site"><p>${BANNER}</p></aside>`;

export function footer() {
  return `<footer>
<nav class="site-links" aria-label="About this site">
  <a href="/sources/">Sources</a>
  <a href="/next/">What next</a>
  <a href="/designs/">Design directions</a>
  <a href="/start/">Start here</a>
  <a href="/agents/">Use with your AI</a>
  <a href="/admin/">How this site was made</a>
  <a href="/policy/">How this site is governed</a>
</nav>
<p>${BANNER} Every fact about Feetfables on this site comes from a page of feetfables.com, listed with the date it was read on the <a href="/sources/">sources</a> page. No prices, no orders, no forms: to buy, or to get in touch, use <a href="https://feetfables.com/">feetfables.com</a>.</p>
<p>A sovereign website, made with the <a href="https://sovereignwebsite.org/">open pattern</a>. Source: <a href="https://github.com/SovereignWebsite/${REPO}">github.com/SovereignWebsite/${REPO}</a>.</p>
</footer>`;
}

export function page({ path, title, description, body, md, current = 1 }) {
  return `${head({ path, title, description, css: '/assets/site.css', md })}
<body>
<a class="skip" href="#main">Skip to content</a>
${FAMILY}
${bannerHtml}
${picker(current)}
${header(path)}
<main id="main">
${body}
</main>
${footer()}
</body>
</html>
`;
}
