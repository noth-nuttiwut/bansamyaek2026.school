// ITA section accent colors: 12 hues at equal OKLCH lightness/chroma, 30° apart, starting from the
// school navy (265°). Each section gets solid (icon chip, stripe), on (content on solid), soft (tint)
// and text, for light and dark. Run: node scripts/design-tokens/ita-sections.mjs (exit 1 on a failed check).
// Paste the printed blocks into app/globals.css (:root and [data-theme="dark"]).
import { toHex, contrast } from './palette.mjs';

const RAISED = { light: '#ffffff', dark: toHex(0.25, 0.04, 266).hex };
const SURFACE = { light: '#fbfaf7', dark: toHex(0.205, 0.035, 266).hex };
const hues = Array.from({ length: 12 }, (_, i) => (265 + i * 30) % 360);

function search(L0, step, C, H, ok) {
  for (let L = L0; L > 0.2 && L < 0.98; L += step) { const c = toHex(L, C, H).hex; if (ok(c)) return { c, L: +L.toFixed(3) }; }
  throw new Error(`no lightness for hue ${H}`);
}

const out = { light: [], dark: [] };
const fails = [];
for (const H of hues) {
  // light
  {
    const soft = toHex(0.965, 0.025, H).hex;
    const solid = search(0.56, -0.005, 0.14, H, (c) => contrast(c, '#ffffff') >= 4.5).c;
    const text = search(0.52, -0.005, 0.13, H, (c) => contrast(c, RAISED.light) >= 4.5 && contrast(c, soft) >= 4.5 && contrast(c, SURFACE.light) >= 4.5).c;
    out.light.push({ H, solid, onSolid: '#ffffff', soft, text });
  }
  // dark
  {
    const soft = toHex(0.31, 0.05, H).hex;
    const onSolid = toHex(0.2, 0.04, H).hex;
    const solid = search(0.74, 0.005, 0.12, H, (c) => contrast(c, onSolid) >= 4.5).c;
    const text = search(0.8, 0.005, 0.1, H, (c) => contrast(c, RAISED.dark) >= 4.5 && contrast(c, soft) >= 4.5 && contrast(c, SURFACE.dark) >= 4.5).c;
    out.dark.push({ H, solid, onSolid, soft, text });
  }
}

for (const t of ['light', 'dark']) {
  console.log(`\n${t}  (raised ${RAISED[t]})`);
  out[t].forEach((s, i) => {
    const r = {
      onSolid: contrast(s.solid, s.onSolid), textRaised: contrast(s.text, RAISED[t]), textSoft: contrast(s.text, s.soft),
      solidVsRaised: contrast(s.solid, RAISED[t]),
    };
    const bad = r.onSolid < 4.5 || r.textRaised < 4.5 || r.textSoft < 4.5 || r.solidVsRaised < 3;
    if (bad) fails.push(`${t} s${i + 1}`);
    console.log(`s${String(i + 1).padEnd(2)} h${String(s.H).padStart(3)} solid ${s.solid} on ${r.onSolid.toFixed(2)} | text ${s.text} raised ${r.textRaised.toFixed(2)} soft ${r.textSoft.toFixed(2)} | solid/raised ${r.solidVsRaised.toFixed(2)} | soft ${s.soft} ${bad ? 'FAIL' : 'ok'}`);
  });
}
console.log(fails.length ? `\nFAIL: ${fails.join(', ')}` : '\nall 96 checks pass');
const css = (t) => out[t].map((s, i) => `  --sec-${i + 1}-solid:${s.solid};--sec-${i + 1}-on:${s.onSolid};--sec-${i + 1}-soft:${s.soft};--sec-${i + 1}-text:${s.text};`).join('\n');
console.log(`\n/*light*/\n${css('light')}\n/*dark*/\n${css('dark')}`);
process.exit(fails.length ? 1 : 0);
