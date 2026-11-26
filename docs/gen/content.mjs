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

export const PAGES = [home, story, products, illustrators, questions, contact];
export { READ };
