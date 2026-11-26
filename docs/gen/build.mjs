// Writes the site's pages into site/ from docs/gen/content.mjs, docs/gen/shell.mjs and the five design renderers.
// node docs/gen/build.mjs   (then bash tools/check.sh). The written HTML is committed; this script is how it is made.
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as shell from './shell.mjs';
import { PAGES, READ } from './content.mjs';
import { adminBody, nextBody } from './admin.mjs';
import { madeSlides, nextSlides, deckPage } from './deck.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const out = (rel, s) => { const f = join(root, 'site', rel); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, s); };
const { HOST, page, esc } = shell;

// A page body with its mark, heading and lede in front.
const full = (p) => `<div class="mark">${p.mark}</div>\n<h1>${p.h1}</h1>\n<p class="lede">${p.lede}</p>\n${p.body}`;

// Markdown twin: a plain reading of the page for agents and people who prefer text.
export function toMd(html) {
  let s = html.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<figure[^>]*>|<\/figure>|<figcaption>|<\/figcaption>/g, '');
  s = s.replace(/<h1>([\s\S]*?)<\/h1>/g, '\n# $1\n').replace(/<h2[^>]*>([\s\S]*?)<\/h2>/g, '\n## $1\n').replace(/<h3>([\s\S]*?)<\/h3>/g, '\n### $1\n');
  s = s.replace(/<dt>([\s\S]*?)<\/dt>/g, '\n**$1**\n').replace(/<dd>([\s\S]*?)<\/dd>/g, '$1\n');
  s = s.replace(/<li[^>]*>/g, '\n- ').replace(/<\/li>/g, '');
  s = s.replace(/<strong>([\s\S]*?)<\/strong>/g, '**$1**');
  s = s.replace(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g, (m, h, t) => `[${t}](${h.startsWith('/') ? `https://${HOST}${h}` : h})`);
  s = s.replace(/<span class="src">([\s\S]*?)<\/span>/g, ' _($1)_').replace(/<p[^>]*>/g, '\n').replace(/<\/p>/g, '\n').replace(/<blockquote[^>]*>/g, '\n> ').replace(/<[^>]+>/g, '');
  s = s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
  return s.split('\n').map((l) => l.trim()).join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
}
const mdPath = (p) => (p.path === '/' ? '/index.md' : `${p.path}index.md`);
const mdHead = (p) => `> ${shell.BANNER_TEXT}\n> Page: https://${HOST}${p.path}\n\n`;

// 1. The six content pages, each with its markdown twin.
for (const p of PAGES) {
  out(p.path.slice(1) + 'index.html', page({ path: p.path, title: p.title, description: p.description, body: full(p), md: mdPath(p) }));
  out(mdPath(p).slice(1), mdHead(p) + toMd(full(p)));
}

// 2. Sources: every feetfables.com page this site cites.
const cited = new Map();
for (const p of PAGES) for (const m of p.body.matchAll(/href="(https:\/\/feetfables\.com[^"]*)"/g)) { if (!cited.has(m[1])) cited.set(m[1], new Set()); cited.get(m[1]).add(p); }
const rows = [...cited].sort().map(([u, ps]) => `<tr><td><a href="${u}">${u.replace('https://', '')}</a></td><td>${[...ps].map((p) => `<a href="${p.path}">${p.nav}</a>`).join(', ')}</td><td>${READ}</td></tr>`).join('\n');
const sources = { path: '/sources/', nav: 'Sources', mark: 'Sources', h1: 'Where every fact comes from', title: 'Sources (Feetfables proof of concept)',
  description: 'Every page of feetfables.com this proof of concept cites, with the date it was read.',
  lede: `Every fact about Feet Fables on this site comes from their public website, read on ${READ}. The pages cited are below; the full notes are published at <a href="/sources/facts.md">sources/facts.md</a> (docs/facts.md in the repository).`,
  body: `<div class="table-wrap"><table><caption class="ph-note">Pages of feetfables.com cited on this site</caption><thead><tr><th scope="col">Page read</th><th scope="col">Cited on</th><th scope="col">Read</th></tr></thead><tbody>
${rows}
</tbody></table></div>
<h2>What we did not use</h2>
<ul class="plain">
<li>No photographs, logo or illustrations from feetfables.com: their site states no licence to reuse them (“Copyright © Feetfables”). The sock drawings here are our own placeholders.</li>
<li>No prices: their site shows them in euros and pounds, and they differ between pages. Their shop has the current ones.</li>
<li>No personal details of anyone. The illustrators are named as Feet Fables names them, with their role.</li>
<li>No reviews, quotes or claims that are not on their site.</li>
</ul>
<h2>What we could not find</h2>
<p>Their site does not publish founders, a founding year, delivery times or costs in English, a questions page or a blog. This site leaves those out, and marks where Feet Fables could add them.</p>` };
out('sources/index.html', page({ path: sources.path, title: sources.title, description: sources.description, body: full(sources), md: '/sources/index.md' }));
out('sources/index.md', mdHead(sources) + toMd(full(sources)));
out('sources/facts.md', readFileSync(join(root, 'docs/facts.md'), 'utf8'));

// 3. The seed's own pages (start, agents, admin), in this site's shell.
const seedPage = (name, title, description, extra = '') => {
  const body = readFileSync(join(root, 'docs/gen/seed-pages', name + '.html'), 'utf8') + extra;
  out(`${name}/index.html`, page({ path: `/${name}/`, title, description, body }));
};
seedPage('start', 'Start here (Feetfables proof of concept)', 'For Feet Fables: how this proof of concept becomes your own site, and how to take it over.',
  `<h2>Before any of this: a proof of concept</h2>\n<p class="note">This site was made by Sovereign Website from Feet Fables’ public website, without their involvement, to show what their site could be. It is marked “noindex” so search engines leave it out. If Feet Fables wants it, they take it over as above; if not, it is taken down.</p>`);
seedPage('agents', 'Use with your AI (Feetfables proof of concept)', 'How to use this proof of concept with an AI assistant: llms.txt, markdown twins of every page, and the agents that work on it.',
  `<h2>Markdown twins</h2>\n<p>Every content page has a plain markdown twin beside it: <a href="/index.md">/index.md</a>, <a href="/story/index.md">/story/index.md</a>, <a href="/products/index.md">/products/index.md</a>, <a href="/illustrators/index.md">/illustrators/index.md</a>, <a href="/questions/index.md">/questions/index.md</a>, <a href="/wordpress/index.md">/wordpress/index.md</a>, <a href="/contact/index.md">/contact/index.md</a> and <a href="/sources/index.md">/sources/index.md</a>.</p>`);
// The admin page (how it was made), the next-steps page and the two decks.
const DECKS = { made: '/admin/deck/', madePdf: '/admin/deck/feet-fables-how-it-was-made.pdf', next: '/next/deck/', nextPdf: '/next/deck/feet-fables-next-steps.pdf' };
const adminP = { path: '/admin/', title: 'How this site was made (Feetfables proof of concept)', description: 'How this proof of concept was made, by whom and how to copy it: one person, five Claude sessions and six sub-agents, with the org chart, timeline, the conversation and a slide deck.' };
const adminB = adminBody(READ, DECKS);
out('admin/index.html', page({ ...adminP, body: adminB, md: '/admin/index.md' }));
out('admin/index.md', mdHead(adminP) + toMd(adminB));
const nextP = { path: '/next/', title: 'What next (Feetfables proof of concept)', description: 'What held this proof of concept back, what we need from Feet Fables (photographs, logo, permissions, a design choice) and how they can make it better.' };
const nextB = nextBody();
out('next/index.html', page({ ...nextP, body: nextB, md: '/next/index.md' }));
out('next/index.md', mdHead(nextP) + toMd(nextB));
out('admin/deck/index.html', deckPage(shell, { path: '/admin/deck/', title: 'How we made it: the deck (Feetfables proof of concept)', description: 'A slide deck: how one person and five Claude sessions made the Feet Fables proof of concept in an evening, and how to make it yours.', slides: madeSlides(), pdf: DECKS.madePdf }));
out('next/deck/index.html', deckPage(shell, { path: '/next/deck/', title: 'Make it real: next steps (Feetfables proof of concept)', description: 'A slide deck for Feet Fables: the limits of this proof of concept and what we need to make it real: photographs, logo, permissions and a design choice.', slides: nextSlides(), pdf: DECKS.nextPdf }));

// 4. The design directions page and the five one-page prototypes.
const { DESIGNS } = shell;
const blurb = {
  1: ['Live now', 'One page per topic, warm paper, a serif headline and cards. Calm and easy to read; each page can be linked on its own.', 'Weakest at showing the whole brand at a glance.'],
  2: ['Prototype', 'All of it on one scroll, told in chapters like a storybook, with a chapter index beside it.', 'Weakest for linking to one topic, and long on a phone.'],
  3: ['Prototype', 'A gallery: every sock design as a large tile, the story and the questions as tiles too. Made for the artwork.', 'Needs the real photographs to shine; with placeholders it is plainer.'],
  4: ['Prototype', 'A short opening, then tabs, one topic at a time. No script: plain form controls and CSS.', 'Hidden tabs do not print, and the browser cannot search them.'],
  5: ['Prototype', 'Dark, bold and playful, like a shop window at night, with big type and bright socks.', 'Strongest personality, so it is the furthest from a neutral shop.'],
};
const cards = DESIGNS.map((d) => `<li class="card"><img class="dthumb" src="/assets/designs/d${d.n}.jpg" alt="Screenshot of design ${d.n}, ${d.name}" width="640" height="400" loading="lazy"><span class="ph-note">${blurb[d.n][0]}</span><h3>${d.n}. ${d.name}</h3><p>${blurb[d.n][1]}</p><p>${blurb[d.n][2]}</p><p><a href="/designs/${d.n}/">Open design ${d.n}</a></p></li>`).join('\n');
const designsPage = { path: '/designs/', nav: 'Designs', mark: 'Design', h1: 'Choose a design', title: 'Design directions (Feetfables proof of concept)',
  description: 'Five designs for the Feet Fables proof of concept: the same content in five structures. Feet Fables picks one.',
  lede: 'Five directions for this site. They differ in how the content is arranged and moved through, not only in colour. Every prototype carries the same content as the live pages.',
  body: `<h2>The five designs</h2>\n<ul class="grid">\n${cards}\n</ul>\n<p>The live pages stay on design 1 until Feet Fables picks. None of the five copies Feet Fables’ own logo, photographs or illustrations; the palettes and drawings are ours, and their real images would replace the placeholders.</p>` };
out('designs/index.html', page({ path: '/designs/', title: designsPage.title, description: designsPage.description, body: full(designsPage), current: 0 }));

// Unique ids per section, so the same drawings can appear more than once in a one-page prototype.
const uniq = (html, prefix) => html.replace(/\bid="([^"]+)"/g, `id="${prefix}-$1"`).replace(/url\(#([^)]+)\)/g, `url(#${prefix}-$1)`).replace(/href="#([^"]+)"/g, `href="#${prefix}-$1"`);
const slug = (p) => (p.path === '/' ? 'home' : p.path.replace(/\//g, ''));
const ctx = { ...shell, PAGES: PAGES.map((p) => ({ ...p, slug: slug(p), bodyU: uniq(p.body, slug(p)) })), full, uniq };
for (const d of DESIGNS) {
  const { render } = await import(`./designs/d${d.n}.mjs`);
  out(`designs/${d.n}/index.html`, render({ ...ctx, n: d.n, d }));
}
console.log(`wrote ${PAGES.length} content pages, sources, start, agents, admin, designs and ${DESIGNS.length} prototypes`);
