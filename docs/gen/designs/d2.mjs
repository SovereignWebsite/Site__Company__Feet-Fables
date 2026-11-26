// Design 2, Storybook: every topic as a chapter on one scroll, with a chapter index beside it. No JavaScript.
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
export function render(c) {
  const index = c.PAGES.map((p, i) => `<li><a href="#${p.slug}-h"><span class="num" aria-hidden="true">${ROMAN[i]}</span><span>${p.nav}</span></a></li>`).join('');
  const chapters = c.PAGES.map((p, i) => `<section aria-labelledby="${p.slug}-h" class="chapter">
<p class="ch-mark"><span aria-hidden="true">Chapter ${ROMAN[i]}</span><span class="vh">Chapter ${i + 1}: </span> ${p.mark}</p>
<h2 id="${p.slug}-h">${p.h1}</h2>
<p class="lede">${p.lede}</p>
<div class="ch-body">
${p.bodyU.replace(/<h3([^>]*)>/g, '<h4$1>').replace(/<\/h3>/g, '</h4>').replace(/<h2([^>]*)>/g, '<h3$1>').replace(/<\/h2>/g, '</h3>')}
</div>
</section>`).join('\n');
  return `${c.head({ path: '/designs/2/', title: 'Design 2, Storybook (Feetfables proof of concept)', description: 'Design 2, Storybook: every topic of the Feet Fables proof of concept told as a chapter on one scroll, with a chapter index beside it.', css: '/designs/2/style.css' })}
<body>
<a class="skip" href="#main">Skip to content</a>
${c.FAMILY}
${c.bannerHtml}
${c.picker(2)}
${c.header('')}
<main id="main">
<div class="book-head">
<p class="ch-mark">Design 2 of 5: Storybook</p>
<h1>Socks with stories, told as a storybook</h1>
<p class="lede">This is design 2 of 5, a preview. The live pages use design 1. Here every topic is a chapter, read down one scroll, with an index of chapters beside it.</p>
</div>
<div class="book">
<nav class="toc" aria-label="Chapters"><p class="toc-h">Contents</p><ol>${index}</ol></nav>
<div class="chapters">
${chapters}
</div>
</div>
</main>
${c.footer()}
</body>
</html>
`;
}
