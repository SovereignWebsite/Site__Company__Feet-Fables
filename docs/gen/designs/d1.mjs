// Design 1, Shelf: the live design. Its prototype is every topic on one page, in the live stylesheet.
export function render(c) {
  const sections = c.PAGES.map((p) => `<section aria-labelledby="${p.slug}-h" class="d1-sec">
<div class="mark">${p.mark}</div>
<h2 id="${p.slug}-h">${p.h1}</h2>
<p class="lede">${p.lede}</p>
${p.bodyU.replace(/<h2([^>]*)>/g, '<h3$1>').replace(/<\/h2>/g, '</h3>')}
</section>`).join('\n');
  return `${c.head({ path: '/designs/1/', title: 'Design 1, Shelf (Feetfables proof of concept)', description: 'Design 1, Shelf: the live design of the Feet Fables proof of concept, with every topic on one page.', css: '/assets/site.css' })}
<body>
<a class="skip" href="#main">Skip to content</a>
${c.FAMILY}
${c.bannerHtml}
${c.picker(1)}
${c.header('')}
<main id="main">
<div class="mark">Design 1 of 5: Shelf (live now)</div>
<h1>Feet Fables, every topic on one page</h1>
<p class="lede">This is the live design. On the site each topic has its own page; here they follow one another so the five designs can be compared with the same content.</p>
${sections}
</main>
${c.footer()}
</body>
</html>
`;
}
