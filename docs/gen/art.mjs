// Our own decorative sock drawings (inline SVG), drawn by design.c for Sovereign Website. No Feetfables artwork,
// logo or photograph: each sock carries a small emblem of the story it stands for, in our own hand, as a
// placeholder until Feet Fables' real product photographs replace it. Same signatures as before, so content.mjs
// is unchanged: oneSock({ id, a, b, c, pattern }), socksRow({}), and mark() for the header.

const INK = '#1f1a17';

// One emblem per story, drawn in a 60 x 60 box, keyed by the card id (sk-<story>).
const MOTIF = {
  alice: (b, c) => `<circle cx="30" cy="32" r="17" fill="${b}" stroke="${INK}" stroke-width="3"/><path d="M30 32V21M30 32l8 5" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><rect x="26" y="9" width="8" height="6" rx="2" fill="${c}" stroke="${INK}" stroke-width="2.5"/>`,
  tom: (b, c) => `<path d="M10 50V20l5-6 5 6v30M25 50V18l5-6 5 6v32M40 50V20l5-6 5 6v30" fill="${b}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M8 34h44" stroke="${INK}" stroke-width="2.5"/><path d="M44 10l8-6" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
  dracula: (b, c) => `<path d="M40 8a18 18 0 1 0 12 30A15 15 0 1 1 40 8z" fill="${b}"/><path d="M6 40q6-8 12-2q4-8 12-6q8-2 12 6q6-6 12 2q-6 0-9 6q-5-4-9 2q-4-6-6-6q-2 0-6 6q-4-6-9-2q-3-6-9-6z" fill="${INK}"/>`,
  moby: (b, c) => `<path d="M30 42c-2-12-12-20-22-22c6 6 8 12 6 18c6-4 12-2 16 4zm0 0c2-12 12-20 22-22c-6 6-8 12-6 18c-6-4-12-2-16 4z" fill="${b}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M4 50q6-5 13 0t13 0t13 0t13 0" stroke="${c}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
  red: (b, c) => `<path d="M30 8c-12 0-18 12-18 22v22h36V30c0-10-6-22-18-22z" fill="${b}" stroke="${INK}" stroke-width="2.5"/><circle cx="30" cy="31" r="8" fill="#f7e3d0" stroke="${INK}" stroke-width="2.5"/><path d="M22 52l-6 6h28l-6-6" fill="${c}" stroke="${INK}" stroke-width="2"/>`,
  thumb: (b, c) => `${[0, 72, 144, 216, 288].map((r) => `<ellipse cx="30" cy="17" rx="7" ry="11" fill="${b}" stroke="${INK}" stroke-width="2.5" transform="rotate(${r} 30 30)"/>`).join('')}<circle cx="30" cy="30" r="6" fill="${c}" stroke="${INK}" stroke-width="2.5"/>`,
  moon: (b, c) => `<path d="M46 10a20 20 0 1 0 8 28A16 16 0 1 1 46 10z" fill="${b}" stroke="${INK}" stroke-width="2.5"/><path d="M8 50l14-14m-3 0h3v3" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M18 36l8-8 4 4-8 8z" fill="${c}" stroke="${INK}" stroke-width="2"/>`,
  jack: (b, c) => `<path d="M30 56C24 44 36 36 30 24S34 10 30 4" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M30 44q-14-2-16-12q12 0 16 12zM30 30q14-2 16-12q-12 0-16 12zM30 16q-10-2-12-10q9 0 12 10z" fill="${b}" stroke="${INK}" stroke-width="2.2"/>`,
  cuquedo: (b0, c) => { const b = '#f2d6a2'; return `<circle cx="30" cy="28" r="15" fill="${b}" stroke="${INK}" stroke-width="2.5"/><ellipse cx="13" cy="26" rx="8" ry="11" fill="${b}" stroke="${INK}" stroke-width="2.5"/><ellipse cx="47" cy="26" rx="8" ry="11" fill="${b}" stroke="${INK}" stroke-width="2.5"/><path d="M30 34q0 14 8 18" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="25" cy="25" r="2.2" fill="${INK}"/><circle cx="35" cy="25" r="2.2" fill="${INK}"/>`; },
};

const PATTERN = {
  stripes: (id, a, b) => `<pattern id="${id}p" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)"><rect width="20" height="20" fill="${a}"/><rect width="20" height="6" fill="${b}"/></pattern>`,
  dots: (id, a, b) => `<pattern id="${id}p" width="18" height="18" patternUnits="userSpaceOnUse"><rect width="18" height="18" fill="${a}"/><circle cx="5" cy="5" r="2.6" fill="${b}"/><circle cx="14" cy="14" r="2.6" fill="${b}"/></pattern>`,
  stars: (id, a, b) => `<pattern id="${id}p" width="28" height="28" patternUnits="userSpaceOnUse"><rect width="28" height="28" fill="${a}"/><path d="M8 4l1.4 3 3.2.4-2.4 2.2.7 3.2L8 11.2 5.1 12.8l.7-3.2-2.4-2.2 3.2-.4z" fill="${b}"/><circle cx="21" cy="20" r="1.6" fill="${b}"/></pattern>`,
  waves: (id, a, b) => `<pattern id="${id}p" width="30" height="16" patternUnits="userSpaceOnUse"><rect width="30" height="16" fill="${a}"/><path d="M0 10q7.5-7 15 0t15 0" stroke="${b}" stroke-width="2.5" fill="none"/></pattern>`,
  zigzag: (id, a, b) => `<pattern id="${id}p" width="20" height="14" patternUnits="userSpaceOnUse"><rect width="20" height="14" fill="${a}"/><path d="M0 10l5-6 5 6 5-6 5 6" stroke="${b}" stroke-width="2.5" fill="none"/></pattern>`,
};

// The sock: a ribbed cuff, the leg with its pattern, a contrasting heel and toe, and the story's emblem on the leg.
export function sock({ id = 's', a = '#a8431f', b = '#e9b44c', c = '#1d5a6b', pattern = 'stripes' } = {}) {
  const key = String(id).replace(/^.*?sk-/, '');
  const motif = MOTIF[key];
  const leg = 'M42 30h70v104c0 6 3 11 9 15l32 22c20 14 12 47-14 47H64c-20 0-32-13-32-32V30z';
  const ribs = [50, 60, 70, 80, 90, 100].map((x) => `<path d="M${x} 10v20" stroke="${INK}" stroke-opacity=".35" stroke-width="2"/>`).join('');
  return `<g><defs>${(PATTERN[pattern] || PATTERN.stripes)(id, a, b)}<clipPath id="${id}c"><path d="${leg}"/></clipPath></defs>
<path d="${leg}" fill="url(#${id}p)"/>
<g clip-path="url(#${id}c)"><path d="M110 150c22 2 44 16 44 40v40H100z" fill="${c}"/><path d="M28 182c0 20 14 34 34 34h10v20H20z" fill="${c}"/><path d="M42 30h22v200H42z" fill="#fff" fill-opacity=".12"/></g>
<path d="${leg}" fill="none" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<rect x="38" y="8" width="78" height="26" rx="7" fill="${c}" stroke="${INK}" stroke-width="4"/>${ribs}
${motif ? `<g transform="translate(47 52) scale(1)"><circle cx="30" cy="30" r="31" fill="#fffdf8" stroke="${INK}" stroke-width="3"/>${motif(b, c)}</g>` : ''}</g>`;
}

// The home page scene: four socks drying on a line, pegged, under a low sun. Ours, decorative.
export function socksRow({ w = 600, h = 340, bg = '#fbf6ee', title = '' } = {}) {
  const hang = [
    { id: 'k1-sk-dracula', a: '#5a1620', b: '#e9b44c', c: '#1f1a17', pattern: 'stars', x: 22, y: 64, r: -5 },
    { id: 'k2-sk-moby', a: '#1d5a6b', b: '#cfe6ea', c: '#e9b44c', pattern: 'waves', x: 162, y: 80, r: 4 },
    { id: 'k3-sk-thumb', a: '#e58fa8', b: '#fff2c9', c: '#3d5a2a', pattern: 'dots', x: 302, y: 80, r: -3 },
    { id: 'k4-sk-jack', a: '#3d7a3a', b: '#c8e2a8', c: '#a87a2f', pattern: 'zigzag', x: 442, y: 64, r: 6 },
  ];
  const socks = hang.map((s) => `<g transform="translate(${s.x} ${s.y}) rotate(${s.r} 77 20) scale(.62)">${sock(s)}</g><rect x="${s.x + 40}" y="${s.y - 10}" width="10" height="26" rx="3" fill="#a87a2f" stroke="${INK}" stroke-width="2.5"/><rect x="${s.x + 60}" y="${s.y - 10}" width="10" height="26" rx="3" fill="#a87a2f" stroke="${INK}" stroke-width="2.5"/>`).join('');
  return `<svg class="art" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 340" width="${w}" height="${h}"${title ? ` role="img" aria-label="${title}"` : ' aria-hidden="true" focusable="false"'}><rect width="600" height="340" fill="${bg}"/><circle cx="470" cy="270" r="120" fill="#e9b44c" opacity=".28"/><path d="M0 300q300-40 600 0v40H0z" fill="#1d5a6b" opacity=".12"/><path d="M-10 66q310 46 620 0" stroke="${INK}" stroke-width="3" fill="none"/>${socks}</svg>`;
}

export function oneSock(o) {
  return `<svg class="art" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 250" width="200" height="250" aria-hidden="true" focusable="false"><rect width="200" height="250" fill="${o.bg || '#fffdf8'}"/><g transform="translate(16 4)">${sock(o)}</g></svg>`;
}

// The proof of concept's own mark: a sock whose cuff opens like the pages of a book. Ours, not Feet Fables' logo.
export function mark(size = 36) {
  return `<svg class="ff-mark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="${size}" height="${size}" aria-hidden="true" focusable="false"><path d="M15 16h16v14c0 2 1 3 3 4l6 4c4 3 2 9-3 9H18c-5 0-8-3-8-8V16z" fill="currentColor"/><path d="M8 8q8-4 15 0v8H8zM23 8q8-4 15 0v8H23z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M23 8v8" stroke="currentColor" stroke-width="3"/></svg>`;
}
