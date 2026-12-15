// Semantic light/dark tokens for app/globals.css, plus WCAG contrast checks, for every palette offered to the owner:
//   navy — navy primary, pink accent (the design approved in Phase 2)
//   pink — pink primary, navy secondary, plum bands (chosen 2026-12-12)
//   b    — "B: original pink, brighter" (chosen 2026-12-14): brighter pink and navy scales, bands one step lighter,
//          dark theme tinted navy so both school colours show (the palette in globals.css)
// Run: node scripts/design-tokens/themes.mjs [navy|pink|b]
// Checks every palette, then prints the CSS variable blocks of the one named (default: b). Exits 1 on any contrast failure.
import { toHex, contrast } from './palette.mjs';

// Scales from scripts/design-tokens/build.mjs. V1 = Phase 2 scales (used by the navy and pink palettes).
const V1 = {
  navy: { 50:'#f4f7fe',100:'#e5edff',200:'#c8d9fe',300:'#a0bdff',400:'#759bf5',500:'#4d77ea',600:'#3057d6',700:'#1c3dbb',800:'#132d94',900:'#0c206d',950:'#061348' },
  pink: { 50:'#fff3f9',100:'#ffe4f2',200:'#ffc6e5',300:'#fc99d2',400:'#e96ab7',500:'#d0399c',600:'#b00e81',700:'#8d0366',800:'#6e014f',900:'#510139',950:'#350024' },
};
// Brighter scales of palette B: pink hue 345 at chroma 0.25, navy hue 266 at chroma 0.23.
const S = {
  navy: { 50:'#f3f7ff',100:'#e5edff',200:'#c8d9ff',300:'#a0bdfe',400:'#7199fe',500:'#4573fa',600:'#2851e7',700:'#1734cb',800:'#0f26a1',900:'#081a77',950:'#040f4f' },
  pink: { 50:'#fef3f9',100:'#fee4f2',200:'#fec6e4',300:'#ff96d3',400:'#f45bbc',500:'#dc0fa1',600:'#b20281',700:'#8d0166',800:'#6f004f',900:'#510039',950:'#350024' },
  gold: { 50:'#fcf6e9',100:'#f7ecd3',200:'#ecd7a7',300:'#daba6c',400:'#c2981d',500:'#9e7b03',600:'#7f6201',700:'#644c01' },
  ink:  { 50:'#f6f7fa',100:'#e9edf6',200:'#d4d9e3',300:'#b8bec9',400:'#999eab',500:'#7a808e',600:'#5f6675',700:'#49505e',800:'#373d4b',900:'#252b38',950:'#151a26' },
};
const tint = (H) => (L, C) => toHex(L, C, H).hex; // dark surfaces tinted towards a hue
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(' ');
const neutral = { surface: '#fbfaf7', 'surface-raised': '#ffffff', fg: S.ink[900], 'fg-muted': S.ink[600], border: S.ink[200], 'border-strong': S.ink[300], 'gold-soft': S.gold[100], 'gold-text': S.gold[700] };
const neutralDark = (dk) => ({ fg: S.ink[100], 'fg-muted': S.ink[300], border: dk(0.35, 0.035), 'border-strong': dk(0.45, 0.035), 'gold-soft': toHex(0.31, 0.05, 88).hex, 'gold-text': S.gold[300] });

/**
 * One palette. `P` is the primary scale, `A` the second colour, `K` the pink scale (call-to-action and marks).
 * `o.bands` = scale steps of the dark bands [deep, from, mid, to]; `o.highlight` = step of the highlighted motto words;
 * `o.darkHue` = hue the dark theme's surfaces are tinted towards (default: the primary's).
 */
function palette(P, A, K, N, pHue, aHue, focus, o) {
  const dk = tint(o.darkHue ?? pHue);
  const [deep, from, mid, to] = o.bands;
  const pinkPrimary = P === K;
  return {
    light: {
      ...neutral, 'surface-sunken': P[50], 'surface-inverse': P[deep], heading: P[900],
      brand: P[700], 'brand-soft': P[50], 'brand-soft-fg': P[800],
      primary: pinkPrimary ? P[600] : P[800], 'primary-hover': pinkPrimary ? P[700] : P[900], 'primary-fg': '#ffffff',
      accent: pinkPrimary ? A[700] : A[600], 'accent-hover': pinkPrimary ? A[800] : A[700], 'accent-fg': '#ffffff', 'accent-text': A[700], 'accent-soft': A[50],
      focus: focus.light, 'on-inverse': P[100], 'on-inverse-muted': P[200],
    },
    dark: {
      surface: dk(0.205, 0.035), 'surface-raised': dk(0.25, 0.04), 'surface-sunken': dk(0.18, 0.03), 'surface-inverse': dk(0.16, 0.035),
      ...neutralDark(dk), heading: P[50],
      brand: P[300], 'brand-soft': toHex(0.3, 0.07, pHue).hex, 'brand-soft-fg': P[200],
      primary: P[300], 'primary-hover': P[200], 'primary-fg': P[950],
      accent: A[300], 'accent-hover': A[200], 'accent-fg': A[950], 'accent-text': A[300], 'accent-soft': toHex(0.3, 0.07, aHue).hex,
      focus: focus.dark, 'on-inverse': o.darkHue ? N[100] : P[100], 'on-inverse-muted': o.darkHue ? N[200] : P[200],
    },
    // Dark bands and small marks: the same in both themes (the bands are dark either way).
    bands: {
      'on-inverse-strong': P[50],
      'band-deep': P[deep], 'band-from': P[from], 'band-mid': P[mid], 'band-to': P[to], 'band-ink': P[900],
      'band-accent': A[300], 'band-accent-soft': A[200],
      // Highlighted words of the motto on dark bands: must stand out from the white text around them.
      'band-highlight': pinkPrimary ? P[o.highlight] : A[300],
      'band-cta': K[600], 'band-cta-hover': K[700], // the call-to-action stays pink in every palette
      mark: K[500], 'mark-2': N[500],
      'rgb-shadow': rgb(P[900]), 'rgb-overlay': rgb(P[deep]), 'rgb-glow-a': rgb(P[700]), 'rgb-glow-b': rgb(A[500]),
      'rgb-accent-shadow': rgb(pinkPrimary ? A[700] : A[600]),
    },
  };
}

export const palettes = {
  navy: palette(V1.navy, V1.pink, V1.pink, V1.navy, 266, 345, { light: V1.pink[500], dark: V1.pink[400] }, { bands: [950, 900, 700, 950] }),
  // Light focus ring is navy-500: navy-600 reaches only 2.94:1 on the plum bands.
  pink: palette(V1.pink, V1.navy, V1.pink, V1.navy, 350, 266, { light: V1.navy[500], dark: V1.navy[400] }, { bands: [950, 900, 700, 950], highlight: 400 }),
  // Bands one step lighter (pink-900 → pink-800 → pink-600); highlight pink-300 (pink-400 reaches only 3.95:1 on pink-800);
  // dark theme surfaces tinted navy (hue 266) so dark mode shows both school colours.
  b: palette(S.pink, S.navy, S.pink, S.navy, 350, 266, { light: S.navy[500], dark: S.navy[400] }, { bands: [900, 800, 600, 900], highlight: 300, darkHue: 266 }),
};

const checks = [
  ['fg', 'surface', 4.5], ['fg', 'surface-raised', 4.5], ['fg-muted', 'surface', 4.5], ['fg-muted', 'surface-raised', 4.5], ['fg-muted', 'surface-sunken', 4.5],
  ['heading', 'surface', 4.5], ['heading', 'surface-sunken', 4.5], ['brand', 'surface', 4.5], ['brand', 'surface-raised', 4.5], ['brand', 'surface-sunken', 4.5], ['brand-soft-fg', 'brand-soft', 4.5],
  ['primary-fg', 'primary', 4.5], ['primary-fg', 'primary-hover', 4.5], ['accent-fg', 'accent', 4.5], ['accent-fg', 'accent-hover', 4.5],
  ['accent-text', 'surface', 4.5], ['accent-text', 'surface-raised', 4.5], ['accent-text', 'accent-soft', 4.5], ['gold-text', 'gold-soft', 4.5],
  ['on-inverse', 'surface-inverse', 4.5], ['on-inverse-muted', 'surface-inverse', 4.5],
  ['focus', 'surface', 3], ['focus', 'surface-raised', 3], ['focus', 'surface-sunken', 3], ['border-strong', 'surface-raised', 1.5],
];
const bandChecks = [
  ['on-inverse', 'band-deep', 4.5], ['on-inverse-muted', 'band-deep', 4.5], ['on-inverse-muted', 'band-from', 4.5], ['on-inverse-strong', 'band-deep', 4.5],
  ['band-accent', 'band-deep', 4.5], ['band-accent', 'band-from', 4.5], ['band-accent-soft', 'band-deep', 4.5], ['band-highlight', 'band-deep', 4.5], ['band-highlight', 'band-from', 4.5], ['band-highlight', 'surface-inverse', 4.5],
  ['#ffffff', 'band-cta', 4.5], ['#ffffff', 'band-cta-hover', 4.5], ['band-ink', '#ffffff', 4.5], ['focus', 'band-deep', 3],
];
let failures = 0;
const report = (label, a, b, min, ca, cb) => {
  const c = contrast(ca, cb);
  if (c < min) failures++;
  console.log(`${label.padEnd(11)} ${a.padEnd(17)} on ${b.padEnd(16)} ${c.toFixed(2).padStart(6)}  ${c >= min ? 'ok' : 'FAIL'} (min ${min})`);
};
for (const [pName, p] of Object.entries(palettes)) {
  for (const theme of ['light', 'dark']) {
    const t = { ...p[theme], ...p.bands, '#ffffff': '#ffffff' };
    for (const [a, b, min] of checks) report(`${pName}/${theme}`, a, b, min, t[a], t[b]);
    for (const [a, b, min] of bandChecks) report(`${pName}/${theme}`, a, b, min, t[a], t[b]);
  }
}
const chosen = process.argv[2] || 'b';
const out = palettes[chosen];
for (const theme of ['light', 'dark']) {
  console.log(`\n/* ${chosen} ${theme} */`);
  for (const [k, v] of Object.entries(out[theme])) console.log(`  --${k}: ${v};`);
}
console.log(`\n/* ${chosen} bands (:root only) */`);
for (const [k, v] of Object.entries(out.bands)) console.log(`  --${k}: ${v};`);
if (failures) { console.error(`\n${failures} contrast failure(s)`); process.exit(1); }
