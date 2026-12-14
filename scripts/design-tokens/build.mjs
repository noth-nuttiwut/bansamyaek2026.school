// Generates the navy/pink/gold/ink scales in docs/design/DESIGN_SYSTEM.md and checks WCAG contrast.
// Run: node scripts/design-tokens/build.mjs  (writes scales.json next to this file)
// The Phase 2 scales (navy/pink chroma 0.20/0.21) are kept in themes.mjs as V1.
import { hexToOklch, toHex, contrast } from './palette.mjs';
for (const [n,h] of Object.entries({logoBlue:'#0107fe',logoPink:'#ff00f7',logoFlower:'#157bc0',logoYellow:'#fed601',logoOrange:'#e8620c'})) { const o=hexToOklch(h); console.log(n,h,`oklch(${o.L.toFixed(3)} ${o.C.toFixed(3)} ${o.H.toFixed(1)})`); }
const steps = [50,100,200,300,400,500,600,700,800,900,950];
const Ls    = [0.975,0.945,0.885,0.80,0.70,0.60,0.51,0.43,0.36,0.29,0.22];
const scale = (name, H, cmax, shape) => {
  const out = {};
  steps.forEach((s, i) => { const t = shape(i); const r = toHex(Ls[i], cmax * t, H); out[s] = { ...r, L: Ls[i], H }; });
  return out;
};
const bell = i => [0.12,0.22,0.42,0.65,0.85,1,1,0.92,0.78,0.62,0.48][i];
const S = {
  // Palette B (chosen 2026-12-14): chroma raised from 0.20 (navy) and 0.21 (pink) to make both colours brighter.
  navy: scale('navy', 266, 0.23, i => [0.10,0.18,0.32,0.5,0.7,0.9,1,1,0.85,0.68,0.5][i]),
  pink: scale('pink', 345, 0.25, bell),
  gold: scale('gold', 88, 0.16, bell),
  ink:  scale('ink', 266, 0.025, i => [0.4,0.5,0.6,0.7,0.8,0.9,1,1,1,1,1][i]),
};
for (const [n, sc] of Object.entries(S)) console.log(n, Object.entries(sc).map(([k,v])=>`${k}:${v.hex}`).join(' '));
const ivory='#fbfaf7', white='#ffffff';
const pairs = [
  ['ink-900 on ivory', S.ink[900].hex, ivory], ['ink-700 on ivory', S.ink[700].hex, ivory], ['ink-600 on white', S.ink[600].hex, white], ['ink-500 on white', S.ink[500].hex, white],
  ['navy-700 on white', S.navy[700].hex, white], ['navy-800 on white', S.navy[800].hex, white], ['white on navy-900', white, S.navy[900].hex], ['white on navy-700', white, S.navy[700].hex],
  ['pink-600 on white', S.pink[600].hex, white], ['pink-700 on white', S.pink[700].hex, white], ['white on pink-600', white, S.pink[600].hex], ['white on pink-700', white, S.pink[700].hex],
  ['pink-300 on navy-900', S.pink[300].hex, S.navy[900].hex], ['gold-300 on navy-900', S.gold[300].hex, S.navy[900].hex], ['navy-200 on navy-900', S.navy[200].hex, S.navy[900].hex],
  ['navy-900 on gold-300', S.navy[900].hex, S.gold[300].hex], ['navy-800 on pink-50', S.navy[800].hex, S.pink[50].hex], ['pink-700 on pink-50', S.pink[700].hex, S.pink[50].hex], ['ink-500 on navy-50', S.ink[500].hex, S.navy[50].hex],
  ['pink-500 focus ring vs white (3:1 non-text)', S.pink[500].hex, white], ['navy-600 on white', S.navy[600].hex, white],
];
for (const [label,a,b] of pairs) { const c = contrast(a,b); console.log(label.padEnd(44), a, b, c.toFixed(2), c>=7?'AAA':c>=4.5?'AA':c>=3?'AA-large/UI':'FAIL'); }
import { writeFileSync } from 'node:fs';
writeFileSync(new URL('./scales.json', import.meta.url), JSON.stringify(Object.fromEntries(Object.entries(S).map(([n,sc])=>[n,Object.fromEntries(Object.entries(sc).map(([k,v])=>[k,{hex:v.hex,oklch:`oklch(${v.L} ${v.C.toFixed(3)} ${v.H})`}]))])),null,2));
