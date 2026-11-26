// Design 5, Night shelf: dark, bold and playful. Every topic on one page, stacked, with a top nav to anchors.
const STARS = '<svg class="d5-sky" viewBox="0 0 400 200" aria-hidden="true" focusable="false"><path class="moon" d="M300 30a42 42 0 1 0 38 62a34 34 0 0 1-38-62z"/><path class="star" d="M60 40l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/><path class="star" d="M150 120l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/><path class="star" d="M230 50l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/><circle class="dot" cx="20" cy="110" r="2"/><circle class="dot" cx="110" cy="30" r="2"/><circle class="dot" cx="200" cy="160" r="2"/><circle class="dot" cx="370" cy="150" r="2"/><circle class="dot" cx="260" cy="110" r="1.5"/></svg>';

export function render(c) {
  const nav = c.PAGES.map((p) => `<a href="#${p.slug}-h">${p.nav}</a>`).join('');
  const sections = c.PAGES.map((p, i) => `<section aria-labelledby="${p.slug}-h" class="d5-sec">
<p class="mark"><span class="d5-no" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span> ${p.mark}</p>
<h2 id="${p.slug}-h">${p.h1}</h2>
<p class="lede">${p.lede}</p>
${p.bodyU.replace(/<h3([^>]*)>/g, '<h4$1>').replace(/<\/h3>/g, '</h4>').replace(/<h2([^>]*)>/g, '<h3$1>').replace(/<\/h2>/g, '</h3>')}
</section>`).join('\n');
  return `${c.head({ path: '/designs/5/', title: 'Design 5, Night shelf (Feetfables proof of concept)', description: 'Design 5, Night shelf: a dark, bold and playful preview of the Feet Fables proof of concept, with every topic on one page.', css: '/designs/5/style.css' })}
<body>
<a class="skip" href="#main">Skip to content</a>
${c.FAMILY}
${c.bannerHtml}
${c.picker(5)}
<header class="d5-top">
  <a class="name" href="#main">${c.mark(32)}<span class="brand">Feet Fables</span> <span class="poc">proof of concept</span></a>
  <nav class="own" aria-label="On this page">${nav}</nav>
</header>
<main id="main">
<div class="d5-intro">
${STARS}
<p class="mark">Design 5 of 5: Night shelf</p>
<h1>Socks with stories, after dark</h1>
<p class="lede">This is design 5 of 5, a preview. The live pages use design 1; here every topic follows the last on one page, in a night-time look, so the five designs can be compared with the same content.</p>
</div>
${sections}
</main>
${c.footer()}
</body>
</html>
`;
}
