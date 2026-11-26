// The content of the Feetfables proof of concept. Every fact about Feet Fables comes from a page of feetfables.com,
// read on 26 November 2026 (facts in docs/facts.md). No prices, no reviews, no quotes beyond their own published words.
// Each page: path, nav label, title, description, mark, h1, lede, body (semantic HTML shared by all five designs).
import { oneSock, socksRow } from './art.mjs';

const READ = '26 Nov 2026';
const FF = 'https://feetfables.com';
export const src = (path, label) => `<span class="src">Source: <a href="${FF}${path}">${label || 'feetfables.com' + path}</a>, read ${READ}.</span>`;
const where = (what) => `<p class="ph-note">Placeholder art drawn by Sovereign Website. ${what}</p>`;

const SOCKS = [
  { id: 'alice', t: 'Alice’s Adventures in Wonderland', by: 'Catarina Gomes', story: 'Lewis Carroll', a: '#1d5a6b', b: '#f2d6a2', c: '#a8431f', p: 'dots', page: '/en/illustrators/catarina-gomes/' },
  { id: 'tom', t: 'The Adventures of Tom Sawyer', by: 'Catarina Gomes', story: 'Mark Twain', a: '#6b8f3a', b: '#f2d6a2', c: '#1f1a17', p: 'stripes', page: '/en/illustrators/catarina-gomes/' },
  { id: 'dracula', t: 'Drácula', by: 'Catarina Sobral', story: 'Bram Stoker', a: '#5a1620', b: '#e9b44c', c: '#1f1a17', p: 'stars', page: '/en/illustrators/catarina-sobral/' },
  { id: 'moby', t: 'Moby Dick', by: 'Catarina Sobral', story: 'Herman Melville', a: '#1d5a6b', b: '#cfe6ea', c: '#e9b44c', p: 'waves', page: '/en/illustrators/catarina-sobral/' },
  { id: 'red', t: 'Little Red Riding Hood', by: 'Ana Luísa Oliveira', story: 'a classic children’s story', a: '#b3261e', b: '#f7e3d0', c: '#3d5a2a', p: 'dots', page: '/en/illustrators/ana-luisa/' },
  { id: 'thumb', t: 'Thumbelina', by: 'Ana Luísa Oliveira', story: 'a classic children’s story', a: '#e58fa8', b: '#fff2c9', c: '#3d5a2a', p: 'stars', page: '/en/illustrators/ana-luisa/' },
  { id: 'moon', t: 'From Earth to the Moon', by: 'Paulo Galindro', story: 'Jules Verne', a: '#16264d', b: '#e9b44c', c: '#b3261e', p: 'stars', page: '/en/illustrators/paulo-galindro/' },
  { id: 'jack', t: 'Jack and the Beanstalk', by: 'Paulo Galindro', story: 'a classic tale', a: '#3d7a3a', b: '#c8e2a8', c: '#a87a2f', p: 'zigzag', page: '/en/illustrators/paulo-galindro/' },
  { id: 'cuquedo', t: 'The Cuquedo, and Cuquedo’s Elephant and Giraffe', by: 'Paulo Galindro', story: 'the Cuquedo characters', a: '#e9a23b', b: '#1f1a17', c: '#b3261e', p: 'dots', page: '/en/categoria-produto/feet-fables/' },
];

const sockCards = SOCKS.map((s) => `<li class="card">${oneSock({ id: 'sk-' + s.id, a: s.a, b: s.b, c: s.c, pattern: s.p })}<h3>${s.t}</h3><p>Illustrated by ${s.by}.</p>${src(s.page, 'feetfables.com' + s.page)}</li>`).join('\n');

const home = {
  path: '/', nav: 'Home', title: 'Feet Fables: socks with stories (a proof of concept)',
  description: 'A proof of concept by Sovereign Website, made from Feetfables’ public website: socks with stories, drawn by independent illustrators. Not the official Feetfables site.',
  mark: 'Feet Fables, as a Sovereign Website',
  h1: 'The best stories start on your feet',
  lede: 'Feet Fables makes socks with stories: fairytales and classic books, each pair drawn by an independent illustrator. Alongside them, a line of everyday socks and tights called Feet Casual.',
  body: `<div class="hero"><div>
<p>That line, “The Best Stories Start On Your Feet”, is Feet Fables’ own. They describe themselves as “not just another boring sock maker” but “a fantastic way to bring adventure, magic and playfulness into your life”.</p>
${src('/en/brand/', 'feetfables.com/en/brand/')}
<p><a class="cta" href="/products/">See the socks</a> <a class="cta alt" href="https://feetfables.com/en/">Shop at feetfables.com</a></p>
</div><figure class="hero-art">${socksRow({})}<figcaption>${where('The real home page photograph, socks on feet, goes here once Feet Fables provides it.')}</figcaption></figure></div>
<h2>Two lines of socks</h2>
<ul class="grid">
<li class="card"><h3>Feet Fables: socks with stories</h3><p>Socks inspired by fairytales and classic stories, “presented in original artworks from independent creators”.</p><p><a href="/products/#stories">Socks with stories</a></p>${src('/en/categoria-produto/feet-fables/', 'feetfables.com/en/categoria-produto/feet-fables/')}</li>
<li class="card"><h3>Feet Casual: everyday socks and tights</h3><p>Plain socks and tights for women, men and kids, in many colours.</p><p><a href="/products/#casual">Everyday socks</a></p>${src('/en/categoria-produto/feet-casual/', 'feetfables.com/en/categoria-produto/feet-casual/')}</li>
<li class="card"><h3>Four illustrators</h3><p>Catarina Sobral, Catarina Gomes, Ana Luísa Oliveira and Paulo Galindro, each with their own notes on how they drew their socks.</p><p><a href="/illustrators/">Meet the illustrators</a></p>${src('/en/illustrators/', 'feetfables.com/en/illustrators/')}</li>
</ul>
<h2>Made in Portugal</h2>
<p>Their product pages say “Made in Portugal”. The company named on the contact page is Korpok Portugal Lda, in Lisbon.</p>
${src('/en/contacts/', 'feetfables.com/en/contacts/')}
<h2>What this proof of concept shows</h2>
<p class="note">This is how Feet Fables’ public website could look as a Sovereign Website: fast static pages, five designs to choose from, every fact linked to its source, no tracking, and a site the company would own outright, files, history and address. Nothing here is sold: every “buy” link goes to <a href="https://feetfables.com/">feetfables.com</a>.</p>`,
};

const story = {
  path: '/story/', nav: 'Our story', title: 'The story of Feet Fables (a proof of concept)',
  description: 'The Feet Fables story in their own words, from their About us page: the mythical Feet Fables, their code of honour and their main quest.',
  mark: 'Our story', h1: 'The mythical Feet Fables',
  lede: 'Feet Fables tells its own story as a fairytale. Here it is in their words, from their About us page.',
  body: `<blockquote class="tale"><p>“From a land far, far away, a unique brand of socks appeared. Feet Fables is not just another boring sock maker, it’s a fantastic way to bring adventure, magic and playfulness into your life.”</p></blockquote>
${src('/en/brand/', 'feetfables.com/en/brand/')}
<h2>Code of honour</h2>
<p>Three beliefs, as Feet Fables states them:</p>
<ul class="grid">
<li class="card"><h3>Play</h3><p>“We believe that play can start at the feet and go anywhere from there.” “Playfulness is a strong armor against seriousness.”</p></li>
<li class="card"><h3>Durability</h3><p>Socks “strong enough to be by your side during long adventures like the ones we portray”.</p></li>
<li class="card"><h3>Creativity and originality</h3><p>“Commissioning each and every sock to talented illustrators who transform them into authentic adventures.”</p></li>
</ul>
${src('/en/brand/', 'feetfables.com/en/brand/')}
<h2>Our main quest</h2>
<p>It begins “Once upon a time there was a brand of socks with a huge dream”, to “reach the feet of everyone who sees the world as a great adventure”.</p>
<p>“Our main quest is to ensure that we offer fantastic stories that can be dressed on, always supporting the original creators who help us illustrate our socks.”</p>
${src('/en/brand/', 'feetfables.com/en/brand/')}
<h2>Who is behind it</h2>
<p>The contact page names the company as Korpok Portugal Lda, Lisbon. Feet Fables’ website does not name founders or give a founding year, so neither does this one.</p>
${src('/en/contacts/', 'feetfables.com/en/contacts/')}
<p class="note">Where Feet Fables would add more: how the brand began, the people behind it, and the testimonies their About us page has a heading for but no entries yet.</p>`,
};

const products = {
  path: '/products/', nav: 'Products', title: 'Feet Fables socks (a proof of concept)',
  description: 'The two Feet Fables lines from their public website: socks with stories, drawn by illustrators, and Feet Casual everyday socks and tights. No prices or ordering here.',
  mark: 'Products', h1: 'Socks with stories, and everyday socks',
  lede: 'Two lines, as Feet Fables lists them. This proof of concept shows no prices and takes no orders: each item links to Feet Fables’ own pages, where they sell it.',
  body: `<h2 id="stories">Feet Fables: socks with stories</h2>
<p>Each design retells a story, drawn by one of four illustrators. Some designs are told across the pair, half of the story on each sock. Their product pages give the composition as cotton, polyamide and elastane, and say “Made in Portugal”.</p>
${src('/en/categoria-produto/feet-fables/', 'feetfables.com/en/categoria-produto/feet-fables/')}
<ul class="grid">
${sockCards}
</ul>
${where('Each real product photograph goes in place of these drawings once Feet Fables provides them; their illustrators’ artwork stays theirs.')}
<p>Feet Fables also lists The Cuquedo Collection, three pairs of Cuquedo socks, which their site shows as on pre-sale.</p>
${src('/en/categoria-produto/feet-fables/', 'feetfables.com/en/categoria-produto/feet-fables/')}
<h2 id="casual">Feet Casual: everyday socks and tights</h2>
<ul class="grid">
<li class="card"><h3>Woman</h3><p>No show and sneaker socks, short and knee-high socks, and 8, 15 and 40 denier tights and anklets. Several in ten colours.</p>${src('/en/categoria-produto/feet-casual/woman/', 'feetfables.com/en/categoria-produto/feet-casual/woman/')}</li>
<li class="card"><h3>Man</h3><p>Mostly packs of three: sneaker, no show, anti-slip and cotton socks, including Egyptian cotton.</p>${src('/en/categoria-produto/feet-casual/man/', 'feetfables.com/en/categoria-produto/feet-casual/man/')}</li>
<li class="card"><h3>Kids</h3><p>Cotton socks and tights, knee-high socks with a bow or a pompom, and short socks with a frill.</p>${src('/en/categoria-produto/feet-casual/kids/', 'feetfables.com/en/categoria-produto/feet-casual/kids/')}</li>
</ul>
<h2>Buying</h2>
<p>To see prices, sizes and colours, and to buy, use Feet Fables’ own shop: <a href="https://feetfables.com/en/shop/">feetfables.com/en/shop/</a>.</p>`,
};

const illustrators = {
  path: '/illustrators/', nav: 'Illustrators', title: 'The Feet Fables illustrators (a proof of concept)',
  description: 'The four illustrators Feet Fables names on its website, and what each says about drawing their socks.',
  mark: 'Illustrators', h1: 'Four illustrators, eight stories and the Cuquedo',
  lede: 'Feet Fables commissions every sock design from an illustrator, and gives each one a page with their own notes. In short, here is what each of them says.',
  body: `<h2>The illustrators and their socks</h2>
<ul class="grid">
<li class="card"><h3>Catarina Sobral</h3><p><strong>Drácula</strong>: colours that are “nocturnal and sanguine”, with the count’s castle, bats and a reddish moon “haunting the foot from the ankle”.</p><p><strong>Moby Dick</strong>: one design rather than a pattern, with the whale “hugging the shaft” and the Pequod in silhouette at sunset.</p>${src('/en/illustrators/catarina-sobral/', 'feetfables.com/en/illustrators/catarina-sobral/')}</li>
<li class="card"><h3>Catarina Gomes</h3><p><strong>Tom Sawyer</strong> and <strong>Alice</strong>: “It was a pleasure to illustrate this character that was part of my childhood in a pair of socks.”</p>${src('/en/illustrators/catarina-gomes/', 'feetfables.com/en/illustrators/catarina-gomes/')}</li>
<li class="card"><h3>Ana Luísa Oliveira</h3><p><strong>Little Red Riding Hood</strong>: socks meant to “have two readings” about the two characters. <strong>Thumbelina</strong>: a garden of flowers with “a very tiny character hopping around”.</p>${src('/en/illustrators/ana-luisa/', 'feetfables.com/en/illustrators/ana-luisa/')}</li>
<li class="card"><h3>Paulo Galindro</h3><p><strong>From Earth to the Moon</strong> and <strong>Jack and the Beanstalk</strong>, each told across the pair: the first half of the story on one sock, the second on the other. He also drew the Cuquedo socks.</p>${src('/en/illustrators/paulo-galindro/', 'feetfables.com/en/illustrators/paulo-galindro/')}</li>
</ul>
${where('Each illustrator’s portrait and artwork would go here, with their permission, through Feet Fables.')}`,
};

const questions = {
  path: '/questions/', nav: 'Questions', title: 'Questions about Feet Fables (a proof of concept)',
  description: 'Common questions, answered only from what Feet Fables publishes on its website, each with its source.',
  mark: 'Questions', h1: 'Questions, answered from their pages',
  lede: 'Feet Fables’ website has no questions page. These are questions a visitor might ask, written by us; every answer comes from a page of feetfables.com, linked beside it. Where their site does not say, we say so.',
  body: `<dl class="qa">
<dt>What makes a Feet Fables sock different?</dt>
<dd>Each design retells a fairytale or classic story and is drawn by an independent illustrator; some tell the story across the pair. ${src('/en/brand/', 'feetfables.com/en/brand/')}</dd>
<dt>Where are they made?</dt>
<dd>Their product pages say “Made in Portugal”. ${src('/en/loja/feet-fables/catarina-sobral-en/dracula-by-bram-stoker/', 'a Feet Fables product page')}</dd>
<dt>What are they made of?</dt>
<dd>The socks with stories list cotton, polyamide and elastane. Each product page gives its own composition. ${src('/en/categoria-produto/feet-fables/', 'feetfables.com/en/categoria-produto/feet-fables/')}</dd>
<dt>What sizes are there?</dt>
<dd>Sizes are shown on each product page and differ by product. The Drácula page, for example, lists 27/30, 31/35, 36/40 and 41/46. Check the product page before buying. ${src('/en/loja/feet-fables/catarina-sobral-en/dracula-by-bram-stoker/', 'the Drácula product page')}</dd>
<dt>Can I return something?</dt>
<dd>Feet Fables’ returns policy says returns are accepted within 14 days of the order arriving, unused, with original labels and, for hygiene, in the original untampered packaging. Email them first with your order number; return postage is paid by the customer. Read the full policy before sending anything. ${src('/en/returns-policy/', 'feetfables.com/en/returns-policy/')}</dd>
<dt>How much is delivery, and how long does it take?</dt>
<dd>Their English pages do not say. Their Portuguese home page mentions free postage on orders over 35 euros. Ask Feet Fables for the current terms. ${src('/', 'feetfables.com (Portuguese home page)')}</dd>
<dt>Can I buy here?</dt>
<dd>No. This is a proof of concept and sells nothing. Buy from <a href="https://feetfables.com/en/shop/">Feet Fables’ own shop</a>.</dd>
<dt>Who runs Feet Fables?</dt>
<dd>The contact page names Korpok Portugal Lda, Lisbon. ${src('/en/contacts/', 'feetfables.com/en/contacts/')}</dd>
</dl>
<p class="note">Where Feet Fables would add more: their own questions page, delivery times and costs, sizing advice and care instructions.</p>`,
};

const contact = {
  path: '/contact/', nav: 'Contact', title: 'Contact Feet Fables (a proof of concept)',
  description: 'How to reach Feet Fables: their own contact page and their published business email. This proof of concept collects nothing.',
  mark: 'Contact', h1: 'Get in touch with Feet Fables',
  lede: 'This proof of concept has no forms and collects nothing. To reach Feet Fables, use their own contact page.',
  body: `<p><a class="cta" href="https://feetfables.com/en/contacts/">Feet Fables’ contact page</a></p>
<p>Their published business email is <a href="mailto:geral@feetfables.com">geral@feetfables.com</a>.</p>
${src('/en/contacts/', 'feetfables.com/en/contacts/')}
<h2>Elsewhere</h2>
<ul class="plain">
<li><a href="https://www.instagram.com/feet_fables/">Instagram: feet_fables</a></li>
<li><a href="https://www.facebook.com/feetfables">Facebook: feetfables</a></li>
<li><a href="https://feetfables.com/en/shop/">Their shop</a></li>
</ul>
${src('/en/', 'feetfables.com/en/')}
<h2>About this proof of concept</h2>
<p>For questions about this site, not about socks, see <a href="/admin/">how this site was made</a>. It was made by Sovereign Website from Feet Fables’ public pages, to show them what their site could be.</p>`,
};


const SRC_SRC = `<span class="src">Source: the page source and headers of <a href="${FF}/en/">feetfables.com/en/</a>, read ${READ}.</span>`;
const wordpress = {
  path: '/wordpress/', nav: 'WordPress', title: 'From WordPress to a Sovereign Website (Feetfables proof of concept)',
  description: 'feetfables.com runs on WordPress with WooCommerce. Three ways a Sovereign Website could sit alongside it or replace it, and what each keeps.',
  mark: 'WordPress', h1: 'Keep what works in WordPress, own the rest',
  lede: 'feetfables.com is a WordPress site with a WooCommerce shop. A Sovereign Website does not have to replace that on day one. Here is what their site runs on today, measured, and three ways to go from there.',
  body: `<h2>What feetfables.com runs on</h2>
<p>Read from the public page source and response headers of their home page. We name the parts, not their version numbers: versions are for their team, not for a public page.</p>
<ul class="grid">
<li class="card"><h3>WordPress</h3><p>The content management system.</p></li>
<li class="card"><h3>WooCommerce</h3><p>The shop, cart and checkout.</p></li>
<li class="card"><h3>Elementor</h3><p>The page builder, with two add-on packs, on a ready-made theme.</p></li>
<li class="card"><h3>WPML</h3><p>The Portuguese and English versions.</p></li>
<li class="card"><h3>Google tools</h3><p>Site Kit by Google and a Google Tag Manager plugin.</p></li>
<li class="card"><h3>Hosting</h3><p>A LiteSpeed server running PHP, with a cache plugin, a forms plugin for the contact form and a side cart plugin.</p></li>
</ul>
${SRC_SRC}
<p>That is a capable, common setup: a shop, two languages, and pages anyone on the team can edit. It also means a PHP server, a database and around ten plugins to keep updated, and every visit is built by that server or its cache.</p>
<h2>Measured: one visit to each home page</h2>
<div class="table-wrap"><table><caption class="ph-note">A fresh load of each home page at 1440 pixels wide, measured by Sovereign Website with a headless browser on ${READ}.</caption>
<thead><tr><th scope="col">Measure</th><th scope="col">feetfables.com/en/</th><th scope="col">This proof of concept</th></tr></thead>
<tbody>
<tr><th scope="row">Requests</th><td>27</td><td>3</td></tr>
<tr><th scope="row">Data transferred</th><td>about 9.9 MB (images 5.8 MB, fonts 3.4 MB)</td><td>about 8 KB</td></tr>
<tr><th scope="row">Other sites contacted</th><td>4: cdn.thememattic.com, www.googletagmanager.com, www.google-analytics.com, pagead2.googlesyndication.com</td><td>none</td></tr>
</tbody></table></div>
<p class="note">Not like for like: their page carries real product photographs and this one carries none yet. With photographs added, this site would weigh more. What would not change: no scripts from other sites, no server code, no database and no plugins to patch.</p>
<h2>What their WordPress already knows</h2>
<p>A WordPress shop publishes its catalogue as data, through public interfaces any browser can read. We read only those, politely, with no logins and no personal data (41 requests, ${READ}, 23:25 to 23:28 UTC). Some of what we found is not visible anywhere on their website:</p>
<ul class="grid stats">
<li class="card"><p class="big">40</p><p>products in the shop: 28 Feet Casual (woman 11, kids 10, man 7) and 12 socks with stories</p></li>
<li class="card"><p class="big">553</p><p>size and colour combinations across those 40 products; one product alone has 51</p></li>
<li class="card"><p class="big">29</p><p>colours and 22 sizes. Black is offered on 26 products, navy on 22, dark grey on 16</p></li>
<li class="card"><p class="big">0</p><p>reviews or ratings on any product, though the shop could show them</p></li>
</ul>
<div class="bars" role="img" aria-label="Products by line: Feet Casual woman 11, kids 10, man 7; socks with stories by illustrator: Paulo Galindro 6, Catarina Gomes 2, Ana Luísa Oliveira 2, Catarina Sobral 2.">
<p class="bar"><span>Feet Casual, woman</span><b style="width:55%">11</b></p>
<p class="bar"><span>Feet Casual, kids</span><b style="width:50%">10</b></p>
<p class="bar"><span>Feet Casual, man</span><b style="width:35%">7</b></p>
<p class="bar alt"><span>Stories: Paulo Galindro</span><b style="width:30%">6</b></p>
<p class="bar alt"><span>Stories: Catarina Gomes</span><b style="width:10%">2</b></p>
<p class="bar alt"><span>Stories: Ana Luísa Oliveira</span><b style="width:10%">2</b></p>
<p class="bar alt"><span>Stories: Catarina Sobral</span><b style="width:10%">2</b></p>
</div>
<span class="src">Source: <a href="${FF}/wp-json/wc/store/v1/products?per_page=100">the WooCommerce Store API of feetfables.com</a> (and its attributes and categories), read ${READ}.</span>
<h3>Quick wins the data points to</h3>
<ul class="grid">
<li class="card"><h3>Describe the images</h3><p>116 of the 117 product images have no alternative text, so screen readers and image search get nothing. A sentence each fixes it.</p><span class="src">Source: the Store API product images, read ${READ}.</span></li>
<li class="card"><h3>Write the search snippets</h3><p>None of the 36 pages (19 Portuguese, 17 English) and 1 of the 40 products has a meta description, so search engines pick their own text.</p><span class="src">Source: the SEO data in <a href="${FF}/wp-json/wp/v2/pages">wp/v2/pages</a> and wp/v2/product, read ${READ}.</span></li>
<li class="card"><h3>Finish the English</h3><p>14 English product pages give the composition in other languages, and the English pages were last edited in May 2022 while some Portuguese ones were edited in 2025 and 2026.</p><span class="src">Source: the <a href="${FF}/en/wp-json/wc/store/v1/products?per_page=100">English Store API</a> and the modified dates in wp/v2, read ${READ}.</span></li>
<li class="card"><h3>Tell the stories in the data</h3><p>Product descriptions are one composition line (65 characters in the middle), so the stories behind the story socks live only on the illustrator pages. Moving them into the products helps search and sharing.</p><span class="src">Source: the Store API descriptions, read ${READ}.</span></li>
</ul>
<p class="note">We also noted a handful of small catalogue slips (spellings, two products sharing one English name, an empty category). We have not listed them here: Feet Fables can have the list. A Sovereign Website could rebuild pages like these from their WordPress every day, and show their team where it could improve.</p>
<h2>We have done this before</h2>
<ul class="plain">
<li><a href="https://wordpress.tool.sovereignweb.site/">wordpress.tool.sovereignweb.site</a>: what any WordPress site can give you, as data you can use.</li>
<li><a href="https://wordpress-section.demo.sovereignweb.site/">wordpress-section.demo.sovereignweb.site</a>: a demo for web agencies, a static section built from a WordPress site’s public data, so the agency keeps its WordPress.</li>
</ul>
<h2>Three ways forward</h2>
<ul class="grid">
<li class="card"><h3>1. Keep WordPress, publish from it</h3><p>The team keeps editing in WordPress, and WooCommerce keeps the shop. The public pages are published from WordPress as static files into a repository Feet Fables owns. WordPress already offers its content through its public API: their pages are listed at <a href="${FF}/en/wp-json/wp/v2/pages">feetfables.com/en/wp-json/wp/v2/pages</a>.</p><p><strong>Keeps</strong>: the editing the team knows, and the shop. <strong>Adds</strong>: fast, owned, versioned pages.</p></li>
<li class="card"><h3>2. Static site, WooCommerce for the shop only</h3><p>The story, illustrators, catalogue and questions become a Sovereign Website like this one. “Buy” buttons go to WooCommerce, which then only has to run the cart and checkout.</p><p><strong>Keeps</strong>: the shop and its orders. <strong>Adds</strong>: a much smaller WordPress to look after.</p></li>
<li class="card"><h3>3. Move fully</h3><p>Everything becomes static files in a repository, edited through GitHub or with an AI assistant, and the shop moves to a checkout service of Feet Fables’ choice. A WordPress export is kept as an archive.</p><p><strong>Keeps</strong>: every word and image, in plain files. <strong>Adds</strong>: no server to run at all.</p></li>
</ul>
<h2>What a Sovereign Website adds, whichever way</h2>
<ul class="plain">
<li>The files, their history and the address in a repository the owner controls, and can move anywhere.</li>
<li>Every change signed and checked before it is published: links, accessibility, valid pages, no secrets.</li>
<li>No cookies or tracking unless the owner decides to add them.</li>
<li>Written for people and for AI assistants: plain markdown versions of every page and an llms.txt.</li>
</ul>
<p class="note">Proposal: nothing here is agreed with Feet Fables or built for them. A next step could be a demonstration of the first way: this site rebuilt automatically from their public WordPress content, with their permission.</p>`,
};

export const PAGES = [home, story, products, illustrators, questions, wordpress, contact];
export { READ };
