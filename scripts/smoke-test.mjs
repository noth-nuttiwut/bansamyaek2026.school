// Smoke test against a running production server (no dependencies; Node 20+).
//
//   npm run build && npm start -- -p 3100
//   npm run test:smoke                      # or: node scripts/smoke-test.mjs http://localhost:3100
//
// Checks routes in both languages (status, <html lang>, canonical, noindex), every sitemap URL
// (title, description, canonical, hreflang both ways, JSON-LD, unique titles), static files,
// the /th redirects, 404 pages and that archived Flash source files are not served.
// Content that comes from Google Drive (albums, subjects) is taken from the sitemap, so the test
// does not depend on particular folders existing.

const base = (process.argv[2] ?? process.env.SMOKE_BASE ?? 'http://localhost:3100').replace(/\/$/, '');
let failures = 0;
let requests = 0;
const fail = (message) => {
  failures++;
  console.log(`FAIL ${message}`);
};

async function get(path, init = {}) {
  for (let attempt = 0; ; attempt++) {
    try {
      requests++;
      return await fetch(base + path, { redirect: 'manual', ...init });
    } catch (error) {
      if (attempt === 2) throw new Error(`${path}: ${error.message}`);
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
  }
}

const decode = (s) => s?.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'");
const norm = (url) => decodeURI(url ?? '').replace(/\/$/, '');
const attr = (tag, name) => tag.match(new RegExp(`\\b${name}="([^"]*)"`, 'i'))?.[1];

function parsePage(html) {
  const head = html.slice(0, html.indexOf('</head>'));
  return {
    lang: html.match(/<html[^>]*\blang="([^"]+)"/)?.[1],
    title: decode(head.match(/<title>([^<]*)<\/title>/)?.[1]),
    description: decode(head.match(/<meta name="description" content="([^"]*)"/)?.[1]),
    canonical: head.match(/<link rel="canonical" href="([^"]+)"/)?.[1],
    noindex: /<meta name="robots" content="[^"]*noindex/.test(head),
    alternates: [...head.matchAll(/<link rel="alternate"[^>]*>/g)]
      .map((m) => ({ hreflang: attr(m[0], 'hrefLang'), href: decode(attr(m[0], 'href')) }))
      .filter((a) => a.hreflang),
    jsonLd: [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]),
  };
}

// 1. Sitemap: the list of indexable pages.
const sitemapResponse = await get('/sitemap.xml');
if (sitemapResponse.status !== 200) throw new Error(`/sitemap.xml status ${sitemapResponse.status}`);
const sitemap = await sitemapResponse.text();
const entries = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => ({
  loc: decode(m[1].match(/<loc>([^<]+)<\/loc>/)[1]),
  hreflangs: [...m[1].matchAll(/hreflang="([^"]+)"/g)].map((a) => a[1]).sort().join(','),
}));
const site = new URL(entries[0].loc).origin;
const indexable = new Set(entries.map((e) => norm(new URL(e.loc).pathname)));
const pages = new Map();

for (const { loc, hreflangs } of entries) {
  const path = new URL(loc).pathname;
  const response = await get(path);
  if (response.status !== 200) {
    fail(`${decodeURI(path)} (sitemap) status ${response.status}`);
    continue;
  }
  const page = parsePage(await response.text());
  pages.set(norm(loc), page);
  const label = decodeURI(path);
  const lang = path === '/en' || path.startsWith('/en/') ? 'en' : 'th';
  if (page.lang !== lang) fail(`${label} html lang ${page.lang}, expected ${lang}`);
  if (!page.title) fail(`${label} has no title`);
  if (!page.description) fail(`${label} has no meta description`);
  if (norm(page.canonical) !== norm(loc)) fail(`${label} canonical ${page.canonical}`);
  if (page.noindex) fail(`${label} is in the sitemap but noindex`);
  const pageHreflangs = page.alternates.map((a) => a.hreflang).sort().join(',');
  if (pageHreflangs !== hreflangs) fail(`${label} hreflang [${pageHreflangs}] differs from sitemap [${hreflangs}]`);
  for (const block of page.jsonLd) {
    try {
      JSON.parse(block);
    } catch {
      fail(`${label} JSON-LD does not parse`);
    }
  }
}
for (const [loc, page] of pages) {
  for (const alternate of page.alternates) {
    if (alternate.hreflang === 'x-default') continue;
    const other = pages.get(norm(alternate.href));
    if (!other) fail(`${decodeURI(loc)} hreflang ${alternate.hreflang} points outside the sitemap: ${alternate.href}`);
    else if (!other.alternates.some((a) => norm(a.href) === loc)) fail(`${alternate.href} does not link back to ${decodeURI(loc)}`);
  }
}
const titles = new Map();
for (const [loc, page] of pages) titles.set(page.title, [...(titles.get(page.title) ?? []), decodeURI(loc)]);
for (const [title, locs] of titles) if (locs.length > 1) fail(`duplicate title "${title}": ${locs.join(', ')}`);

// 2. Fixed routes in both languages; English pages outside the sitemap must be noindex.
const departments = ['academic-affairs-administration', 'budget-finance-administration', 'personnel-administration', 'general-administration'];
const routes = ['/', '/about', '/ita', ...Array.from({ length: 43 }, (_, i) => `/ita/O${i + 1}`), '/gallery', '/staff-gallery', '/staff',
  ...departments.map((d) => `/staff/${d}`), '/e-learning', '/e-learning/flowchart', '/announcements', '/news'];
for (const route of routes) {
  for (const lang of ['th', 'en']) {
    const path = lang === 'th' ? route : route === '/' ? '/en' : `/en${route}`;
    const response = await get(path);
    if (response.status !== 200) {
      fail(`${path} status ${response.status}`);
      continue;
    }
    const page = parsePage(await response.text());
    if (page.lang !== lang) fail(`${path} html lang ${page.lang}`);
    if (norm(new URL(page.canonical ?? '/', site).pathname) !== norm(path)) fail(`${path} canonical ${page.canonical}`);
    if (page.noindex === indexable.has(norm(path))) fail(`${path} noindex=${page.noindex} but ${indexable.has(norm(path)) ? 'in' : 'not in'} the sitemap`);
  }
}

// 3. Static files and the Flash lesson files that pages use.
for (const file of ['/robots.txt', '/favicon.ico', '/logo.png', '/hero/building.jpg', '/flash-player/ตัวเปิด.swf', '/flash-player/ก่อนเรียน.swf']) {
  const response = await get(encodeURI(file), { method: 'HEAD' });
  if (response.status !== 200) fail(`${file} status ${response.status}`);
}
const robots = await (await get('/robots.txt')).text();
if (!robots.includes(`Sitemap: ${site}/sitemap.xml`)) fail('robots.txt does not name the sitemap');

// 4. The /th prefix redirects to the single Thai URL.
for (const [from, to] of [['/th', '/'], ['/th/about', '/about'], ['/th/ita/O7', '/ita/O7']]) {
  const response = await get(from);
  const location = response.headers.get('location');
  if (response.status !== 308 || new URL(location ?? '', base).pathname !== to) fail(`${from} -> ${response.status} ${location}`);
}

// 5. Not-found pages in the right language.
for (const [path, lang, text] of [['/nope', 'th', 'ไม่พบหน้าที่ต้องการ'], ['/en/nope', 'en', 'Page not found'], ['/ita/O99', 'th', 'ไม่พบหน้าที่ต้องการ'],
  ['/staff/nope', 'th', 'ไม่พบหน้าที่ต้องการ'], ['/en/staff/toString', 'en', 'Page not found'], ['/e-learning/nope', 'th', 'ไม่พบหน้าที่ต้องการ'],
  ['/announcements/nope', 'th', 'ไม่พบหน้าที่ต้องการ'], ['/en/announcements/nope', 'en', 'Page not found']]) {
  const response = await get(path);
  const html = await response.text();
  if (response.status !== 404 || parsePage(html).lang !== lang || !html.includes(text)) fail(`${path} not-found page: status ${response.status}`);
}

// 6. Flash source files moved to archive/ are not served.
for (const file of ['ตัวเปิด.exe', 'ตัวอย่าง.pptx', 'แบบทดสอบก่อนเรียน.swf', 'ตัวแก้ไข/ตัวเปิด.fla']) {
  const response = await get(encodeURI(`/flash-player/${file}`), { method: 'HEAD' });
  if (response.status !== 404) fail(`/flash-player/${file} should be 404, got ${response.status}`);
}

console.log(`${pages.size} sitemap pages, ${requests} requests, ${failures} failures`);
process.exitCode = failures ? 1 : 0;
