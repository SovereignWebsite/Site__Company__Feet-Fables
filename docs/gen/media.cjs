// Screenshots and PDFs, made from the built pages so they never drift from the site:
//   node docs/gen/build.mjs && node docs/gen/media.cjs [--no-github] && node docs/gen/build.mjs
// Writes site/assets/designs/d1..d5.jpg (the picker's real screenshots of each design), site/assets/shots/*.jpg (for the
// decks and /admin/), and each deck's PDF, one 1600 by 900 page per slide. Uses the Playwright already in the container.
const fs = require('fs'), path = require('path'), http = require('http');
let pw; try { pw = require('playwright'); } catch { pw = require('/opt/node-tools/node_modules/playwright'); }
const root = path.join(__dirname, '..', '..'), site = path.join(root, 'site');
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.json': 'application/json', '.pdf': 'application/pdf' };
const srv = http.createServer((q, r) => { let f = path.join(site, decodeURI(q.url.split('?')[0].split('#')[0])); if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); r.end(fs.readFileSync(f)); });
const DECKS = [['/admin/deck/', 'admin/deck/feet-fables-how-it-was-made.pdf'], ['/next/deck/', 'next/deck/feet-fables-next-steps.pdf']];
srv.listen(0, async () => {
  const base = `http://127.0.0.1:${srv.address().port}`; const b = await pw.chromium.launch();
  const snap = async (url, file, { w = 1600, h = 900, scale = 1, full = false } = {}) => {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale, colorScheme: 'light', reducedMotion: 'reduce' });
    await p.goto(url.startsWith('http') ? url : base + url, { waitUntil: 'networkidle', timeout: 60000 });
    await p.evaluate(() => document.fonts && document.fonts.ready); await p.waitForTimeout(300);
    fs.mkdirSync(path.dirname(file), { recursive: true }); await p.screenshot({ path: file, type: 'jpeg', quality: 78, fullPage: full }); await p.close();
    console.log('shot', path.relative(root, file));
  };
  for (let n = 1; n <= 5; n++) await snap(`/designs/${n}/`, path.join(site, 'assets/designs', `d${n}.jpg`), { w: 1440, h: 900, scale: 4 / 9 });
  const shots = path.join(site, 'assets/shots');
  await snap('/', path.join(shots, 'home.jpg'));
  await snap('/', path.join(shots, 'phone.jpg'), { w: 390, h: 844, scale: 2 });
  await snap('/products/', path.join(shots, 'products.jpg'));
  if (!process.argv.includes('--no-github')) await snap('https://github.com/SovereignWebsite/Site__Company__Feet-Fables/commits/dev', path.join(shots, 'commits.jpg'), { w: 1280, h: 900 }).catch((e) => console.log('github screenshot skipped:', e.message));
  for (const [url, out] of DECKS) {
    const p = await b.newPage({ viewport: { width: 1600, height: 900 }, colorScheme: 'light' });
    await p.goto(base + url, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts && document.fonts.ready);
    const n = await p.locator('.slide').count();
    await p.emulateMedia({ media: 'print' });
    const file = path.join(site, out); await p.pdf({ path: file, width: '1600px', height: '900px', printBackground: true, preferCSSPageSize: true });
    const pages = (fs.readFileSync(file, 'latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
    if (pages !== n) { console.error(`${out}: ${pages} PDF pages for ${n} slides: a slide spills over`); process.exitCode = 1; }
    console.log('pdf', out, n, 'slides', Math.round(fs.statSync(file).size / 1024), 'KB'); await p.close();
  }
  await b.close(); srv.close();
});
