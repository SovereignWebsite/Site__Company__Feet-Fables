// The admin pages: how this site was made (/admin/) and what comes next (/next/). Facts here are about how the site was
// built: commits, sessions and messages, each checkable in the repositories named. Dinis Cruz's words are quoted as he wrote them.
import { agentMap, timeline, pipeline, contentFlow, orgChart, figure, SESSIONS } from './diagrams.mjs';
const REPO = 'https://github.com/SovereignWebsite/Site__Company__Feet-Fables';
const IAC = 'https://github.com/SovereignWebsite/SovereignWebsite__IaC';
const HOST = 'feet-fables.company.sovereignweb.site';
const c = (sha, label) => `<a href="${REPO}/commit/${sha}"><code>${sha}</code></a>${label ? ' ' + label : ''}`;
const q = (s) => `<blockquote class="tale"><p>“${s}”</p></blockquote>`;

export const ASKS = [
  ['about 21:00', 'to c.maestro (relayed)', 'can you start a new agent to create a site for https://feetfables.com/ ... This is a PoC to show them and a UK company that is working on this site ... We can use this since all is public'],
  ['21:4x', 'to the keeper', 'What is the url?'],
  ['21:44', 'to the keeper', 'Can you merge it'],
  ['about 21:46', 'to c.factory', 'Yes merge it'],
  ['about 22:35', 'to the keeper', 'Great first pass, can you ask the designer agent to really work on this , since one of the target audiences is a design and branding company in the UK'],
  ['about 22:35', 'to the keeper', 'Also can you add a Wordpress angle since isn’t the original site using Wordpress?'],
  ['about 23:15', 'to the keeper', 'can you also create and put on a website on the admin page section that explains, so a detailed section on the admin, how it was built, who built it, and also instructions, the whole talk to the LLM ... give them instructions so that they can replicate it in their side. Also, really explain how this was done, especially the role of the multiple agents ... create multiple visualizations of how we got here, including this sort of slide deck ... with a link to download the PDF, which should be generated programmatically.'],
  ['about 23:20', 'to the keeper', 'please check this gallery view, right? Because it should show screenshots of the actual sites. Sorry, the actual designs.'],
  ['about 23:22', 'to the keeper', 'I think you should also have a separate presentation. Just for what to take next, and that should have that request for like the photography, logo, and permissions ... we should also put the limitations that we had at the moment ... It’s very important for him to understand the org chart that we built ... the thing that he was quite impressed was our ability to run multiple agents. So here you want a screenshot and you want an infographic that actually shows the multiple agents that were in play and the multiple Claude sessions.'],
  ['about 23:24', 'to the keeper', 'can you try to get as much data out of that WordPress? ... it will be a killer if we can actually show you some insights that they don’t have.'],
  ['about 23:25', 'to the keeper', 'Can you also see what’s going on with SSL here?'],
];

const BRIEFS = [
  ['c.maestro to the keeper, 21:29', 'Build a Sovereign Website version of Feetfables’ public website as a proof of concept. Read the seed and two or three live sites for the standard. Read feetfables.com with a headless browser, respect robots.txt, record each fact with its source URL and date. Only public facts; no personal details; no photos or logo unless their site makes them reusable. Pages: Home, Story, Products, Questions, Contact (link to their contact page, no forms). Five designs. A proof-of-concept banner on every page and noindex. Screenshots to Dinis. When the repository exists, publish your own key, push to dev after the checks pass. Use lighter sub-agents for reading and for the designs.'],
  ['The keeper to the reader sub-agent', 'Fetch robots.txt first and respect it. Load every same-site public page linked from the navigation and footer, about 40 at most, with a small delay. Write a facts file: each fact as plain text, its source URL and date read. Record prices only to note we will not show them. Business contact only as the company publishes it. Do not submit forms, add to cart, log in or sign up.'],
  ['The keeper to each design sub-agent', 'You are designing one of five prototypes. Work only in your own copy and change only your renderer and your stylesheet. Your own palette, not Feet Fables’ brand orange. No JavaScript, no em dashes, British English, light and dark mode with AA contrast, no sideways scroll at 390 pixels. The banner stays clearly visible. Run the build, the checks and screenshots; iterate until it is polished and distinct from design 1.'],
  ['The keeper to design.c', 'A real design round, at the standard a branding studio would respect: typography (self-hosted open-licence fonts), a stronger identity for the proof of concept that does not copy Feet Fables’ logo or brand, proper illustration, phone first. Lift all five or recommend fewer, stronger ones. Write a short rationale a studio would read. Hard rules: the banner word for word, noindex, no Feet Fables material, static, every check passing. Hand back a signed branch for the keeper to review and merge.'],
  ['The keeper to the WordPress research sub-agent', 'Read-only, public GET requests to their WordPress and WooCommerce APIs, politely. No personal data, no user listings, no prices. Find what their WordPress publishes that the website does not show, as aggregate insights with the API address and time read for each number.'],
];

export const REPLICATE_PROMPT = `You are working for Feet Fables on our own copy of a Sovereign Website proof of concept.
1. Clone https://github.com/SovereignWebsite/Site__Company__Feet-Fables (branch dev) and push it,
   with its history, to our new repository OUR-ORG/OUR-REPO on GitHub (default branch: dev).
2. Read CLAUDE.md, README.md, site/llms.txt and docs/design-rationale.md first, and follow CLAUDE.md.
3. Replace every "SovereignWebsite/Site__Company__Feet-Fables" with "OUR-ORG/OUR-REPO" and every
   "${HOST}" with "OUR-DOMAIN" in docs/ and site/, and put OUR-DOMAIN in site/CNAME.
4. Make your own signing key: bash tools/setup-signing.sh <your-name>@<our-org> <your-session-link>,
   and commit only site/keys/<your-name>.json first, signed, with the Agent: and Claude-Session: trailers.
5. Rebuild with: node docs/gen/build.mjs   then check with: bash tools/check.sh   (all checks must pass).
6. Push to dev. Tell me what to set in GitHub (Pages from GitHub Actions, the custom domain, the DNS record).
Never invent a fact, a price or a customer. Keep the proof-of-concept banner and noindex until we decide.`;

export function adminBody(READ, decks) {
  const sessionRows = SESSIONS.map(([n, kind, did, url]) => `<tr><th scope="row">${n}</th><td>${kind}</td><td>${did}</td><td>${url ? `<a href="${url}">session</a>` : ''}</td></tr>`).join('\n');
  return `<div class="mark">How this site was made</div>
<h1>One person, five Claude sessions, six sub-agents: one evening</h1>
<p class="lede">This proof of concept went from Dinis Cruz’s one-line ask to a live, checked site in under an hour, then grew in public. Everything here can be checked: the commits, the sessions, the request and the rules.</p>
<ul class="grid stats">
<li class="card"><p class="big">52 min</p><p>from the ask (about 21:00 UTC) to v0.1.1 live (21:52), 26 November 2026</p></li>
<li class="card"><p class="big">5</p><p>Claude sessions worked on it, plus six sub-agents and four pipelines</p></li>
<li class="card"><p class="big">27</p><p>public pages of feetfables.com read; every fact cites its page</p></li>
<li class="card"><p class="big">0</p><p>photographs, logos, prices, forms or trackers taken or added</p></li>
</ul>
<p><a class="cta" href="${decks.made}">Play the deck: how we made it</a> <a class="cta alt" href="${decks.madePdf}" download>Download the PDF</a></p>
<p><a class="cta alt" href="${decks.next}">The next-steps deck</a> <a class="cta alt" href="/next/">What we need from Feet Fables</a></p>

<h2 id="org">The org chart: who worked on it</h2>
<p>Each box is a separate Claude session or pipeline, with its own instructions, its own key and its own record. They talk by sending each other messages, and no one but Dinis instructs.</p>
${figure(orgChart(), 'Every session and pipeline that worked on this site, and who started whom. Our own drawing.', 'The org chart')}
<div class="table-wrap"><table><caption class="ph-note">The sessions and agents, and what each did</caption><thead><tr><th scope="col">Who</th><th scope="col">What it is</th><th scope="col">What it did</th><th scope="col">Record</th></tr></thead><tbody>
${sessionRows}
</tbody></table></div>
<figure class="shot"><img src="/assets/shots/commits.jpg" alt="The repository’s commit list on GitHub: the seed by the factory’s app, then the keeper’s key and site, the WordPress page, design.c’s key and its design round" width="1280" height="900" loading="lazy"><figcaption class="ph-note">The commits on dev, from GitHub, at 23:30 UTC. GitHub marks the agents’ commits “Unverified” because their keys are published in the repository, not on a GitHub account; the site’s own signer check verifies each one before anything is deployed (the green ticks).</figcaption></figure>

<h2 id="flow">How the work moved</h2>
${figure(agentMap(), 'Who asked whom for what, from the ask to the live site.', 'Who asked whom')}
<h2 id="timeline">The timeline</h2>
${figure(timeline(), 'From the commits and the sessions’ messages, 26 November 2026, UTC.', 'The timeline')}
<h2 id="pipeline">From request to live</h2>
${figure(pipeline(), 'The same path every Sovereign Website takes. No step can be skipped.', 'From request to live')}
<h2 id="content">From their website to these pages</h2>
${figure(contentFlow(), 'Facts first, then pages: nothing on this site about Feet Fables is unsourced.', 'From their website to these pages')}

<h2 id="talk">The conversation, word for word</h2>
<p>Dinis Cruz is the only one who instructs. These are his messages that shaped this site, as he wrote them (some trimmed where marked with ...):</p>
<ol class="talk">
${ASKS.map(([t, to, s]) => `<li><span class="ph-note">${t} UTC, ${to}</span>${q(s)}</li>`).join('\n')}
</ol>
<h3>What each agent was told</h3>
<dl class="qa">
${BRIEFS.map(([who, s]) => `<dt>${who}</dt><dd>${s}</dd>`).join('\n')}
</dl>
<p>The messages between sessions stay in each session’s record; the commits carry an <code>Agent:</code> and a <code>Claude-Session:</code> line naming who made them.</p>

<h2 id="checks">What every change passes</h2>
<ul class="plain">
<li><strong>Who signed it</strong>: each commit must carry a signature by the agent’s own published key (site/keys/), or be a person’s commit GitHub verified.</li>
<li><strong>Link previews</strong>: every page has its Open Graph and Twitter tags and a 1200 by 630 share card.</li>
<li><strong>Links and house style</strong>: every link inside the site resolves, links out answer, no em dashes, no secrets in any file.</li>
<li><strong>HTML validity</strong> (html-validate) and <strong>accessibility</strong> (axe-core) on every page.</li>
</ul>
<p>If one fails, nothing is published. The version at the foot of each page links to the run that checked it.</p>

<h2 id="replicate">Make it yours: copy it into your own GitHub</h2>
<p>For Feet Fables or the studio working with them. The whole site is plain files with its full history; nothing needs our servers.</p>
<ol>
<li><strong>Make an empty repository</strong> in your GitHub organisation, for example <code>feetfables-site</code>.</li>
<li><strong>Copy this one into it, with its history</strong>:<pre>git clone --branch dev https://github.com/SovereignWebsite/Site__Company__Feet-Fables.git feetfables-site
cd feetfables-site
git remote set-url origin https://github.com/OUR-ORG/feetfables-site.git
git push -u origin dev</pre>Then set <code>dev</code> as the default branch (Settings, General).</li>
<li><strong>Point it at your address</strong>: replace this site’s address and repository name with yours, then rebuild:<pre>grep -rl "SovereignWebsite/Site__Company__Feet-Fables" docs site | xargs sed -i "s#SovereignWebsite/Site__Company__Feet-Fables#OUR-ORG/feetfables-site#g"
grep -rl "${HOST}" docs site | xargs sed -i "s#${HOST}#OUR-DOMAIN#g"
echo "OUR-DOMAIN" &gt; site/CNAME
node docs/gen/build.mjs &amp;&amp; bash tools/check.sh</pre>The pages use addresses from the root of the site, so serve it on its own domain or subdomain (for example <code>new.feetfables.com</code>), not under a folder.</li>
<li><strong>Turn on GitHub Pages</strong>: Settings, Pages, Source: GitHub Actions. Under Custom domain enter OUR-DOMAIN, and at your DNS provider add a CNAME record from it to <code>OUR-ORG.github.io</code>. Tick Enforce HTTPS once GitHub has issued the certificate.</li>
<li><strong>Push to dev</strong> and watch the Actions tab: the Pages workflow builds, checks and publishes. Edits made on github.com are signed by GitHub and pass the signer check. Commits from a computer must be signed: with an AI assistant, let it make its own key first (step 4 below).</li>
<li><strong>When Feet Fables agrees</strong>, take out the proof-of-concept banner and noindex (docs/gen/shell.mjs and site/robots.txt), and put in the real photographs, logo and words.</li>
</ol>
<h3>Or let your AI assistant do it</h3>
<p>Paste this into Claude Code (or another coding assistant with access to your GitHub), replacing the capitals:</p>
<pre>${REPLICATE_PROMPT.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</pre>
<p>Or ask us, and we hand the repository itself over: its files, history and address move to you.</p>

<h2>The record</h2>
<ul class="plain">
<li>The request: <a href="${IAC}/blob/dev/requests/2026-11-26__feet-fables/site.json">requests/2026-11-26__feet-fables/site.json</a> in SovereignWebsite__IaC.</li>
<li>The commits: <a href="${REPO}/commits/dev">every change on dev</a>, including ${c('fd71e0c', '(the keeper’s key)')}, ${c('5ffa06e', '(the site)')}, ${c('d6058a9', '(WordPress)')} and ${c('eec0b99', '(design round 2)')}.</li>
<li>The runs: <a href="${REPO}/actions">each check and publish</a>.</li>
<li>The agents and their sessions: <a href="/data/agents.json">data/agents.json</a>; their keys in <a href="${REPO}/tree/dev/site/keys">site/keys/</a>.</li>
<li>The facts: <a href="/sources/">sources</a>; the design rationale: <a href="${REPO}/blob/dev/docs/design-rationale.md">docs/design-rationale.md</a>.</li>
<li>The slide player is slides.d’s deck template (account D, PrompTugal__News__Website, Apache-2.0), restyled for this site.</li>
</ul>`;
}

export function nextBody() {
  return `<div class="mark">What next</div>
<h1>Make it real: what we need from Feet Fables</h1>
<p class="lede">This proof of concept was made only from what feetfables.com publishes, under rules that kept it honest. Here is what held it back, and what would make it the real thing.</p>
<p><a class="cta" href="/next/deck/">Play the next-steps deck</a> <a class="cta alt" href="/next/deck/feet-fables-next-steps.pdf" download>Download the PDF</a></p>
<h2>What held this version back</h2>
<ul class="grid">
<li class="card"><h3>No photographs</h3><p>Their site gives no licence to reuse its photographs, so every image here is our own placeholder drawing, marked with where the real one goes.</p></li>
<li class="card"><h3>No logo or illustrations</h3><p>The Feet Fables wordmark and the illustrators’ artwork belong to them. We used our own small mark and simple emblems instead.</p></li>
<li class="card"><h3>No prices, no shop</h3><p>Their prices differ between pages and currencies, and a proof of concept must not sell. Every “buy” goes to feetfables.com.</p></li>
<li class="card"><h3>Only what is published</h3><p>No founders, founding year, delivery terms in English, questions page or reviews are published, so none are here. We invent nothing.</p></li>
<li class="card"><h3>Kept out of search</h3><p>Every page says noindex and carries a banner saying it is not their site, until Feet Fables agrees.</p></li>
<li class="card"><h3>No personal details</h3><p>The illustrators are named only as Feet Fables names them; no one else is named.</p></li>
</ul>
<h2>What we need from Feet Fables</h2>
<ol>
<li><strong>Photographs</strong>: the product shots (each sock on a plain ground, portrait), the lifestyle photographs (socks on feet), and the right to publish them on this site. Original files, the largest size they have.</li>
<li><strong>The logo and brand</strong>: the wordmark as SVG, the brand colours and typefaces, and any brand guidelines.</li>
<li><strong>The illustrators’ permission</strong>, through Feet Fables: to show each illustrator’s artwork and portrait, and how each wants to be credited and linked.</li>
<li><strong>Their words</strong>: how the brand began and who is behind it; delivery times and costs; sizing and care; their own questions and answers; any reviews they are happy to publish.</li>
<li><strong>A design choice</strong>: one of the five directions, or our recommendation of three (Shelf, Gallery, Night shelf).</li>
<li><strong>The shop</strong>: which of the <a href="/wordpress/">three WordPress paths</a> they prefer: keep WordPress and publish from it, keep WooCommerce for the checkout only, or move fully.</li>
<li><strong>A yes to go public</strong>: then the banner and noindex come out, and the site moves to their own domain and their own GitHub, with its history.</li>
</ol>
<h2>How they can make it better, themselves</h2>
<ul class="plain">
<li>Edit any page on GitHub, or ask their own AI assistant: the site is written for both (<a href="/agents/">use with your AI</a>, <a href="/llms.txt">llms.txt</a>).</li>
<li>Copy it into their own GitHub today and try it: <a href="/admin/#replicate">the steps</a>.</li>
<li>Ask for another pass: <a href="https://github.com/SovereignWebsite/Site__Company__Feet-Fables/issues/new">open an issue</a> saying what to change.</li>
</ul>
${figure(orgChart('dg5n'), 'The team behind this site: one person and five Claude sessions, each with its own job, key and record.', 'The org chart')}`;
}
