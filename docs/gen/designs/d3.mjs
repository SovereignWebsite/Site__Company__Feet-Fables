// Design 3, Gallery: made for the artwork. A mosaic of large tiles in CSS grid: every sock design is a tile,
// and the story, illustrators, questions and contact are tiles too. No script; its own stylesheet.
const down = (h) => h.replace(/<h3([\s>])/g, '<h4$1').replace(/<\/h3>/g, '</h4>').replace(/<h2([\s>])/g, '<h3$1').replace(/<\/h2>/g, '</h3>');

export function render(c) {
  const nav = c.PAGES.map((p) => `<a href="#${p.slug}">${p.nav}</a>`).join('');
  const sections = c.PAGES.map((p) => `<section id="${p.slug}" class="g-sec g-${p.slug}" aria-labelledby="${p.slug}-h">
<header class="g-head"><p class="mark">${p.mark}</p><h2 id="${p.slug}-h">${p.h1}</h2><p class="lede">${p.lede}</p></header>
<div class="g-body">
${down(p.bodyU)}
</div>
</section>`).join('\n');
  return `${c.head({ path: '/designs/3/', title: 'Design 3, Gallery (Feetfables proof of concept)', description: 'Design 3, Gallery: a preview of the Feet Fables proof of concept as a mosaic of large tiles, made for the artwork.', css: '/designs/3/style.css' })}
<body>
<a class="skip" href="#main">Skip to content</a>
${c.FAMILY}
${c.bannerHtml}
${c.picker(3)}
<header class="g-top">
  <a class="g-name" href="/designs/3/">${c.mark(30)}Feet Fables <span>Gallery</span></a>
  <nav class="g-nav" aria-label="Sections of this page">${nav}</nav>
</header>
<main id="main">
<div class="g-intro">
<p class="mark">Design 3 of 5: Gallery</p>
<h1>Every sock a picture, every topic a tile</h1>
<p class="lede">This is design 3 of 5, a preview. The live pages use design 1. Here the artwork leads: big tiles for each sock, with the story, illustrators, questions and contact laid out as tiles around them.</p>
</div>
${sections}
</main>
${c.footer()}
</body>
</html>
`;
}
