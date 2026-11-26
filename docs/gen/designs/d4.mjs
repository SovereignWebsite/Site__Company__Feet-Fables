// Design 4, Workshop: a short opening, then tabs (radio inputs and labels, no script), one topic showing at a time.
export function render(c) {
  const inputs = c.PAGES.map((p, i) => `<input class="tab-radio" type="radio" name="topic" id="tab-${p.slug}"${i === 0 ? ' checked' : ''}>`).join('\n');
  const labels = c.PAGES.map((p) => `<label class="tab-label" for="tab-${p.slug}">${p.nav}</label>`).join('\n');
  const panels = c.PAGES.map((p) => `<section class="panel" id="panel-${p.slug}" aria-labelledby="${p.slug}-h">
<div class="mark">${p.mark}</div>
<h2 id="${p.slug}-h">${p.h1}</h2>
<p class="lede">${p.lede}</p>
${p.bodyU.replace(/<h3([^>]*)>/g, '<h4$1>').replace(/<\/h3>/g, '</h4>').replace(/<h2([^>]*)>/g, '<h3$1>').replace(/<\/h2>/g, '</h3>')}
</section>`).join('\n');
  return `${c.head({ path: '/designs/4/', title: 'Design 4, Workshop (Feetfables proof of concept)', description: 'Design 4, Workshop: a short opening, then tabs showing one topic at a time, made with plain form controls and CSS.', css: '/designs/4/style.css' })}
<body>
<a class="skip" href="#main">Skip to content</a>
${c.FAMILY}
${c.bannerHtml}
${c.picker(4)}
<header class="top">
  <a class="name" href="/">${c.mark(32)}<span class="brand">Feet Fables</span> <span class="poc">proof of concept</span></a>
</header>
<main id="main">
<div class="opening">
<div class="mark">Design 4 of 5: Workshop</div>
<h1>Feet Fables, one topic on the bench at a time</h1>
<p class="lede">This is design 4 of 5, a preview. Pick a tag to open a topic; the rest are put away. The live pages use design 1.</p>
</div>
<div class="tabset">
${inputs}
<div class="tabs" role="group" aria-label="Topics">
${labels}
</div>
<div class="panels">
${panels}
</div>
</div>
</main>
${c.footer()}
</body>
</html>
`;
}
