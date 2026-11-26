// Our own decorative sock drawings (inline SVG). No Feetfables artwork.
export function sock({ id = 's', a = '#a8431f', b = '#e9b44c', c = '#1d5a6b', pattern = 'stripes', label = '' } = {}) {
  const pat = {
    stripes: `<pattern id="${id}p" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="${a}"/><rect width="20" height="7" fill="${b}"/></pattern>`,
    dots: `<pattern id="${id}p" width="18" height="18" patternUnits="userSpaceOnUse"><rect width="18" height="18" fill="${a}"/><circle cx="9" cy="9" r="3.5" fill="${b}"/></pattern>`,
    stars: `<pattern id="${id}p" width="26" height="26" patternUnits="userSpaceOnUse"><rect width="26" height="26" fill="${a}"/><path d="M13 5l2.4 5 5.4.6-4 3.7 1.1 5.3L13 17l-4.9 2.6 1.1-5.3-4-3.7 5.4-.6z" fill="${b}"/></pattern>`,
    waves: `<pattern id="${id}p" width="30" height="14" patternUnits="userSpaceOnUse"><rect width="30" height="14" fill="${a}"/><path d="M0 9q7.5-7 15 0t15 0" stroke="${b}" stroke-width="3" fill="none"/></pattern>`,
    zigzag: `<pattern id="${id}p" width="20" height="14" patternUnits="userSpaceOnUse"><rect width="20" height="14" fill="${a}"/><path d="M0 10l5-6 5 6 5-6 5 6" stroke="${b}" stroke-width="3" fill="none"/></pattern>`,
  }[pattern];
  return `<g>${`<defs>${pat}</defs>`}<path d="M40 10h70v120c0 8 4 14 12 20l34 26c18 14 10 44-14 44H60c-18 0-28-12-28-30V10z" fill="url(#${id}p)" stroke="#1f1a17" stroke-width="4" stroke-linejoin="round"/><rect x="36" y="6" width="78" height="24" rx="6" fill="${c}" stroke="#1f1a17" stroke-width="4"/><path d="M118 168c14 0 30 8 30 24" stroke="${c}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M34 186c0 12 10 22 26 22h12" stroke="${c}" stroke-width="16" fill="none" stroke-linecap="round"/></g>`;
}
export function socksRow({ w = 600, h = 300, bg = '#fbf6ee', title = '' } = {}) {
  const s = [
    sock({ id: 'k1', a: '#a8431f', b: '#e9b44c', c: '#1d5a6b', pattern: 'stars' }),
    sock({ id: 'k2', a: '#1d5a6b', b: '#f2d6a2', c: '#a8431f', pattern: 'waves' }),
    sock({ id: 'k3', a: '#e9b44c', b: '#a8431f', c: '#1f1a17', pattern: 'dots' }),
    sock({ id: 'k4', a: '#6b3b5a', b: '#e9b44c', c: '#1d5a6b', pattern: 'zigzag' }),
  ];
  const g = s.map((x, i) => `<g transform="translate(${30 + i * 140} ${40 + (i % 2) * 24}) rotate(${[-8, 6, -4, 9][i]} 90 110) scale(.95)">${x}</g>`).join('');
  return `<svg class="art" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300" width="${w}" height="${h}"${title ? ` role="img" aria-label="${title}"` : ' aria-hidden="true" focusable="false"'}><rect width="600" height="300" fill="${bg}"/><circle cx="520" cy="60" r="40" fill="#e9b44c" opacity=".35"/><circle cx="70" cy="250" r="60" fill="#1d5a6b" opacity=".12"/>${g}</svg>`;
}
export function oneSock(o) {
  return `<svg class="art" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 240" width="200" height="240" aria-hidden="true" focusable="false"><rect width="200" height="240" fill="${o.bg || '#fffdf8'}"/><g transform="translate(14 8)">${sock(o)}</g></svg>`;
}
