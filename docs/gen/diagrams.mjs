// Diagrams of how this site was made, drawn as inline SVG (our own drawings). Used on /admin/ and in the deck.
// Colours come from the page's own variables (--fg, --muted, --accent, --panel, --line), so light and dark both work.
const STYLE = `<style>
.dg-t{font:600 15px system-ui,-apple-system,"Segoe UI",sans-serif;fill:var(--fg,#1f1a17)}
.dg-s{font:13px system-ui,-apple-system,"Segoe UI",sans-serif;fill:var(--muted,#5a4f47)}
.dg-l{font:italic 12.5px system-ui,-apple-system,"Segoe UI",sans-serif;fill:var(--muted,#5a4f47)}
.dg-b{fill:var(--panel,#fffdf8);stroke:var(--line,#d9cdbb);stroke-width:1.5}
.dg-p{fill:var(--accent,#a8431f)}.dg-p+.dg-t,.dg-pt{fill:#fff}
.dg-a{fill:var(--panel,#fffdf8);stroke:var(--accent,#a8431f);stroke-width:2}
.dg-q{fill:var(--panel,#fffdf8);stroke:var(--fg,#1f1a17);stroke-width:1.5;stroke-dasharray:5 4}
.dg-k{fill:none;stroke:var(--fg,#1f1a17);stroke-width:1.6}
.dg-k2{fill:none;stroke:var(--accent,#a8431f);stroke-width:1.6;stroke-dasharray:6 4}
.dg-ah{fill:var(--fg,#1f1a17)}.dg-ah2{fill:var(--accent,#a8431f)}
.dg-dot{fill:var(--accent,#a8431f)}.dg-axis{stroke:var(--line,#d9cdbb);stroke-width:3}
.dg-gap{stroke:var(--line,#d9cdbb);stroke-width:3;stroke-dasharray:2 6}
</style>`;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const defs = (id) => `<defs><marker id="${id}-h" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="dg-ah"/></marker><marker id="${id}-h2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="dg-ah2"/></marker></defs>`;
// A box centred on (x, y): cls dg-b (agent), dg-p (person), dg-a (keeper), dg-q (pipeline or group).
function box(x, y, w, h, cls, title, sub = '') {
  const tcls = cls === 'dg-p' ? 'dg-t dg-pt' : 'dg-t';
  const scls = cls === 'dg-p' ? 'dg-s dg-pt' : 'dg-s';
  return `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="10" class="${cls}"/><text x="${x}" y="${sub ? y - 4 : y + 5}" text-anchor="middle" class="${tcls}">${esc(title)}</text>${sub ? `<text x="${x}" y="${y + 15}" text-anchor="middle" class="${scls}">${esc(sub)}</text>` : ''}`;
}
const line = (id, d, alt = false) => `<path d="${d}" class="${alt ? 'dg-k2' : 'dg-k'}" marker-end="url(#${id}-${alt ? 'h2' : 'h'})"/>`;
const label = (x, y, t, anchor = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}" class="dg-l">${esc(t)}</text>`;
const svg = (id, w, h, title, desc, inner) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="${id}-t ${id}-d" xmlns="http://www.w3.org/2000/svg"><title id="${id}-t">${esc(title)}</title><desc id="${id}-d">${esc(desc)}</desc>${STYLE}${defs(id)}${inner}</svg>`;

// 1. Who did what: one person, five agents, a team of sub-agents and the pipelines.
export function agentMap(id = 'dg1') {
  const g = [
    box(500, 50, 230, 58, 'dg-p', 'Dinis Cruz', 'asks, decides, says yes'),
    box(500, 165, 230, 58, 'dg-b', 'c.maestro', 'starts and coordinates agents'),
    box(830, 165, 250, 58, 'dg-q', 'Five sub-agents', 'one reader, four designers'),
    box(170, 285, 230, 58, 'dg-b', 'c.factory', 'writes the request'),
    box(500, 285, 240, 58, 'dg-a', 'c.feet-fables', 'the keeper: builds the site'),
    box(830, 285, 230, 58, 'dg-b', 'design.c', 'design round 2'),
    box(170, 405, 230, 58, 'dg-q', 'Org apply, DNS apply', 'pipelines in the IaC repo'),
    box(500, 405, 260, 58, 'dg-b', 'The repository', 'Site__Company__Feet-Fables'),
    box(500, 520, 260, 58, 'dg-q', 'Pages pipeline', 'signers, build, six checks'),
    box(830, 520, 230, 58, 'dg-p', 'The live site', 'feet-fables.company...'),
  ].join('');
  const l = [
    line(id, 'M500 79 V134'), label(512, 112, 'start a new agent for feetfables.com', 'start'),
    line(id, 'M385 50 C 250 50 170 120 170 254', true), label(214, 120, '"Yes merge it"', 'end'),
    line(id, 'M615 50 C 700 50 700 285 622 285', true), label(708, 92, 'asks directly', 'start'),
    line(id, 'M390 172 C 300 200 220 225 190 254'), label(268, 206, 'write the request', 'end'),
    line(id, 'M500 194 V254'), label(512, 230, 'build the site', 'start'),
    line(id, 'M600 262 C 650 230 690 205 720 192'),
    line(id, 'M622 292 H713'), label(667, 314, 'brief', 'middle'),
    line(id, 'M170 314 V374'), label(182, 350, 'merged request', 'start'),
    line(id, 'M287 405 H368'), label(327, 440, 'creates, seeds', 'middle'),
    line(id, 'M500 314 V374'), label(512, 350, 'signed commits', 'start'),
    line(id, 'M790 314 C 760 360 680 395 632 400', true), label(745, 372, 'branch, merged by keeper', 'start'),
    line(id, 'M500 434 V489'), label(512, 466, 'every push to dev', 'start'),
    line(id, 'M632 520 H713'), label(672, 510, 'deploys', 'middle'),
  ].join('');
  return svg(id, 1000, 560, 'Who made this site', 'Dinis Cruz asked c.maestro to start a new agent. c.maestro had c.factory write the request and started c.feet-fables, the keeper. Dinis said yes to the request in c.factory’s session and asked the keeper directly for changes. The keeper ran five sub-agents (one reader, four designers) and briefed design.c for a second design round. The merged request ran Org apply and DNS apply, which created and seeded the repository. The keeper’s signed commits, and design.c’s branch merged by the keeper, go to the repository; every push to dev runs the Pages pipeline, which checks and deploys the live site.', l + g);
}

// 2. The timeline, 26 November 2026 (UTC), from the commits and the sessions' messages.
export const TIMELINE = [
  ['21:00', 'Dinis asks c.maestro for a proof of concept of feetfables.com'],
  ['21:29', 'c.feet-fables starts: reads the seed and live Sovereign Website sites'],
  ['21:30', 'A reader sub-agent reads 27 public pages; c.factory writes the request'],
  ['21:36', 'Four design sub-agents make designs 2 to 5 in parallel'],
  ['21:43', 'Screenshots of the local build go to Dinis'],
  ['21:46', 'Dinis says yes to the request, in c.factory’s session'],
  ['21:48', 'Org apply creates the repository and seeds 23 files'],
  ['21:50', 'The keeper publishes its key, then pushes the site'],
  ['21:52', 'v0.1.1 is live, every check passed'],
  ['gap'],
  ['22:42', 'A WordPress page, measured against their site (v0.1.2)'],
  ['22:56', 'design.c’s design round 2: type, mark, drawings (v0.1.3)'],
  ['23:36', 'The admin pages, two decks and their PDFs'],
];
export function timeline(id = 'dg2') {
  const rowH = 44, top = 30; let y = top; const parts = [];
  const first = top, last = top + (TIMELINE.length - 1) * rowH;
  parts.push(`<line x1="96" y1="${first}" x2="96" y2="${last}" class="dg-axis"/>`);
  for (const [t, what] of TIMELINE) {
    if (t === 'gap') { parts.push(`<line x1="96" y1="${y - rowH / 2 + 6}" x2="96" y2="${y + rowH / 2 - 6}" class="dg-gap"/>`, label(116, y + 5, 'Dinis looks, then asks for more', 'start')); y += rowH; continue; }
    parts.push(`<text x="78" y="${y + 5}" text-anchor="end" class="dg-t">${t}</text><circle cx="96" cy="${y}" r="7" class="dg-dot"/><text x="116" y="${y + 5}" class="dg-s">${esc(what)}</text>`);
    y += rowH;
  }
  return svg(id, 720, last + 30, 'The timeline, 26 November 2026, UTC', TIMELINE.filter((r) => r[0] !== 'gap').map((r) => `${r[0]}: ${r[1]}.`).join(' '), parts.join(''));
}

// 3. From request to live: the pipeline every Sovereign Website goes through.
export function pipeline(id = 'dg3') {
  const steps = [
    ['A request', 'one JSON file in IaC'], ['Dinis says yes', 'recorded, then merged'], ['Org apply', 'repo, seed, Pages, rules'], ['DNS apply', 'the address'],
    ['Keeper’s key', 'its own, published'], ['Signed commits', 'to dev, never main'], ['Six checks', 'or nothing ships'], ['Live', 'versioned and tagged'],
  ];
  const parts = []; const w = 210, h = 62;
  steps.forEach(([t, s], i) => {
    const row = i < 4 ? 0 : 1, col = row ? 7 - i : i; // the second row runs right to left, like a snake
    const x = 130 + col * 245, y = 60 + row * 140;
    parts.push(box(x, y, w, h, i === 7 ? 'dg-p' : i === 4 || i === 5 ? 'dg-a' : i === 6 ? 'dg-q' : 'dg-b', t, s));
    if (i < 7) {
      if (i === 3) parts.push(line(id, `M${x} ${y + h / 2} V${y + 140 - h / 2 - 2}`));
      else if (row === 0) parts.push(line(id, `M${x + w / 2} ${y} H${x + 245 - w / 2 - 2}`));
      else parts.push(line(id, `M${x - w / 2} ${y} H${x - 245 + w / 2 + 2}`));
    }
  });
  parts.push(label(500, 262, 'The checks: who signed each commit, link previews, links, house style and leak scan, HTML validity, accessibility.', 'middle'));
  return svg(id, 1000, 280, 'From request to live', 'A request is one JSON file in the IaC repository. Dinis says yes and it is merged. Org apply creates the repository, seeds it, turns on Pages and sets the rules; DNS apply adds the address. The keeper publishes its own key, then pushes signed commits to dev. Six checks run on every push; if one fails nothing ships. Then the site is live, versioned and tagged.', parts.join(''));
}

// 4. From their public website to these pages.
export function contentFlow(id = 'dg4') {
  const parts = [
    box(110, 70, 190, 62, 'dg-p', 'feetfables.com', '27 public pages read'),
    box(330, 70, 190, 62, 'dg-b', 'docs/facts.md', 'each fact, URL, date'),
    box(550, 70, 190, 62, 'dg-b', 'content.mjs', 'pages, with sources'),
    box(770, 70, 170, 62, 'dg-a', 'build.mjs', 'one command'),
    box(640, 210, 200, 62, 'dg-b', '8 pages', 'and markdown twins'),
    box(870, 210, 200, 62, 'dg-b', '5 designs', 'one renderer each'),
    box(410, 210, 200, 62, 'dg-b', 'llms.txt, sources', 'for AI and people'),
    box(180, 210, 200, 62, 'dg-q', 'GitHub Pages', 'after the checks'),
  ];
  const l = [
    line(id, 'M205 70 H233'), line(id, 'M425 70 H453'), line(id, 'M645 70 H683'),
    line(id, 'M770 101 C 770 140 700 160 660 178'), line(id, 'M790 101 C 820 140 860 160 868 178'), line(id, 'M750 101 C 700 150 470 160 430 178'),
    line(id, 'M310 210 H282'),
  ];
  parts.push(label(15, 122, 'read with a headless browser, robots.txt respected', 'start'));
  return svg(id, 1000, 270, 'From their website to these pages', 'Sovereign Website read 27 public pages of feetfables.com. Each fact went into docs/facts.md with its source and date, then into content.mjs as pages with their sources. One command, build.mjs, writes eight pages with markdown twins, five designs, llms.txt and the sources page; after the checks, GitHub Pages serves them.', parts.join('') + l.join(''));
}

export const figure = (svgHtml, caption, label) => `<figure class="dg"><div class="dg-wrap" tabindex="0" role="region" aria-label="${esc(label)}. On a narrow screen it scrolls sideways.">${svgHtml}</div><figcaption class="ph-note">${caption}</figcaption></figure>`;

// 5. The org chart: every Claude session and pipeline that worked on this site, and who started whom.
export const SESSIONS = [
  ['Dinis Cruz', 'person', 'Asked for the site, said yes to the repository, asked for each change.', ''],
  ['c.maestro', 'Claude session, since 22 Nov', 'Account C’s orchestrator: started the keeper and c.factory, relayed Dinis’s ask, kept status.', 'https://claude.ai/code/session_01Kw9UwEYkVCthc5KiVo3bAp'],
  ['c.factory', 'Claude session, started by c.maestro', 'Wrote the request (2a29656 in SovereignWebsite__IaC), checked Dinis’s yes in its own session, pushed it.', 'https://claude.ai/code/session_01Kw9UwFQ86g2ZeXQ2edTAjh'],
  ['c.feet-fables', 'Claude session, started by c.maestro at 21:29', 'The keeper: read the standards, ran the sub-agents, wrote the pages, the generator and these pages, checked and merged every change.', 'https://claude.ai/code/session_01Kw9UwD4bYAVn4psobs55t5'],
  ['Reader sub-agent', 'inside the keeper’s session', 'Read 27 public pages of feetfables.com with a headless browser and wrote the facts file.', ''],
  ['Four design sub-agents', 'inside the keeper’s session, in parallel', 'Each made one of designs 2 to 5 in round 1, in its own copy, checked against the same rules.', ''],
  ['c.conductor', 'Claude session', 'Started design.c, and claimed the files design.c would change for round 2.', ''],
  ['design.c', 'Claude session, started by c.conductor, since 23 Nov', 'The design agent: round 2 (type, mark, drawings, picker), the design rationale; its branch merged by the keeper.', 'https://claude.ai/code/session_01Kw9UwFAkBTBoUvV1eCnMsY'],
  ['Org apply and DNS apply', 'GitHub Actions in SovereignWebsite__IaC', 'Created the repository, seeded 23 files, turned on Pages, set the rules, added the address.', ''],
  ['Pages and Signers', 'GitHub Actions in this repository', 'On every push: who signed each commit, build, six checks, deploy, version tag.', ''],
];
export function orgChart(id = 'dg5') {
  const B = (x, y, w, cls, t, s) => box(x, y, w, 60, cls, t, s);
  const g = [
    B(500, 45, 240, 'dg-p', 'Dinis Cruz', 'the only one who instructs'),
    B(290, 160, 250, 'dg-b', 'c.maestro', 'orchestrator, since 22 Nov'),
    B(740, 160, 250, 'dg-b', 'c.conductor', 'conductor'),
    B(140, 290, 230, 'dg-b', 'c.factory', 'writes requests'),
    B(450, 290, 250, 'dg-a', 'c.feet-fables', 'keeper of this site'),
    B(800, 290, 230, 'dg-b', 'design.c', 'design agent'),
    B(140, 420, 230, 'dg-q', 'Org apply, DNS apply', 'IaC pipelines'),
    B(450, 420, 290, 'dg-q', '5 sub-agents in one session', 'reader, designers 2, 3, 4, 5'),
    B(450, 545, 290, 'dg-b', 'Site__Company__Feet-Fables', 'Pages and Signers pipelines'),
    B(830, 545, 220, 'dg-p', 'The live site', 'feet-fables.company...'),
  ].join('');
  const l = [
    line(id, 'M440 72 C 380 90 320 105 300 129'), line(id, 'M560 72 C 640 95 720 110 735 129'),
    line(id, 'M250 190 C 200 220 160 240 150 259'), line(id, 'M330 190 C 380 220 430 240 440 259'),
    line(id, 'M760 190 C 780 220 800 240 800 259'),
    line(id, 'M450 320 V389'), line(id, 'M140 320 V389'),
    line(id, 'M255 420 C 300 470 340 520 304 540'),
    line(id, 'M330 316 C 265 360 265 500 318 515'),
    line(id, 'M560 290 H684', true), line(id, 'M326 290 H254', true), line(id, 'M790 320 C 760 420 650 520 597 540', true),
    line(id, 'M596 545 H719'),
  ].join('');
  const legend = `<line x1="40" y1="590" x2="80" y2="590" class="dg-k"/><text x="88" y="594" class="dg-l">started, or works on</text><line x1="270" y1="590" x2="310" y2="590" class="dg-k2"/><text x="318" y="594" class="dg-l">messages between sessions, or a branch to merge</text>`;
  return svg(id, 1000, 610, 'The org chart: every session that worked on this site', 'Dinis Cruz instructs. c.maestro, account C’s orchestrator, started c.factory and c.feet-fables, the keeper. c.conductor started design.c. c.factory’s request ran Org apply and DNS apply, which created the repository. The keeper ran five sub-agents inside its own session (a reader and four designers), exchanged messages with c.factory and design.c, and merged design.c’s branch. The repository’s Pages and Signers pipelines check every push and deploy the live site.', l + g + legend);
}
