// Semantic light/dark tokens for app/globals.css, plus WCAG contrast checks for both themes.
// Run: node scripts/design-tokens/themes.mjs  (prints the check table and the CSS variable blocks)
import { toHex, contrast } from './palette.mjs';

const S = {
  navy: { 50:'#f4f7fe',100:'#e5edff',200:'#c8d9fe',300:'#a0bdff',400:'#759bf5',500:'#4d77ea',600:'#3057d6',700:'#1c3dbb',800:'#132d94',900:'#0c206d',950:'#061348' },
  pink: { 50:'#fff3f9',100:'#ffe4f2',200:'#ffc6e5',300:'#fc99d2',400:'#e96ab7',500:'#d0399c',600:'#b00e81',700:'#8d0366',800:'#6e014f',900:'#510139',950:'#350024' },
  gold: { 50:'#fcf6e9',100:'#f7ecd3',200:'#ecd7a7',300:'#daba6c',400:'#c2981d',500:'#9e7b03',600:'#7f6201',700:'#644c01' },
  ink:  { 50:'#f6f7fa',100:'#e9edf6',200:'#d4d9e3',300:'#b8bec9',400:'#999eab',500:'#7a808e',600:'#5f6675',700:'#49505e',800:'#373d4b',900:'#252b38',950:'#151a26' },
};
const dk = (L, C) => toHex(L, C, 266).hex; // navy-tinted dark surfaces

export const themes = {
  light: {
    surface: '#fbfaf7', 'surface-raised': '#ffffff', 'surface-sunken': S.navy[50], 'surface-inverse': S.navy[950],
    fg: S.ink[900], 'fg-muted': S.ink[600], heading: S.navy[900], border: S.ink[200], 'border-strong': S.ink[300],
    brand: S.navy[700], 'brand-soft': S.navy[50], 'brand-soft-fg': S.navy[800],
    primary: S.navy[800], 'primary-hover': S.navy[900], 'primary-fg': '#ffffff',
    accent: S.pink[600], 'accent-hover': S.pink[700], 'accent-fg': '#ffffff', 'accent-text': S.pink[700], 'accent-soft': S.pink[50],
    'gold-soft': S.gold[100], 'gold-text': S.gold[700], focus: S.pink[500],
    'on-inverse': S.navy[100], 'on-inverse-muted': S.navy[200],
  },
  dark: {
    surface: dk(0.205, 0.035), 'surface-raised': dk(0.25, 0.04), 'surface-sunken': dk(0.18, 0.03), 'surface-inverse': dk(0.16, 0.035),
    fg: S.ink[100], 'fg-muted': S.ink[300], heading: S.navy[50], border: dk(0.35, 0.035), 'border-strong': dk(0.45, 0.035),
    brand: S.navy[300], 'brand-soft': dk(0.3, 0.07), 'brand-soft-fg': S.navy[200],
    primary: S.navy[300], 'primary-hover': S.navy[200], 'primary-fg': S.navy[950],
    accent: S.pink[300], 'accent-hover': S.pink[200], 'accent-fg': S.pink[950], 'accent-text': S.pink[300], 'accent-soft': toHex(0.3, 0.07, 345).hex,
    'gold-soft': toHex(0.31, 0.05, 88).hex, 'gold-text': S.gold[300], focus: S.pink[400],
    'on-inverse': S.navy[100], 'on-inverse-muted': S.navy[200],
  },
};

const checks = [
  ['fg', 'surface', 4.5], ['fg', 'surface-raised', 4.5], ['fg-muted', 'surface', 4.5], ['fg-muted', 'surface-raised', 4.5], ['fg-muted', 'surface-sunken', 4.5],
  ['heading', 'surface', 4.5], ['heading', 'surface-sunken', 4.5], ['brand', 'surface', 4.5], ['brand', 'surface-raised', 4.5], ['brand-soft-fg', 'brand-soft', 4.5],
  ['primary-fg', 'primary', 4.5], ['primary-fg', 'primary-hover', 4.5], ['accent-fg', 'accent', 4.5], ['accent-fg', 'accent-hover', 4.5],
  ['accent-text', 'surface', 4.5], ['accent-text', 'surface-raised', 4.5], ['accent-text', 'accent-soft', 4.5], ['gold-text', 'gold-soft', 4.5],
  ['on-inverse', 'surface-inverse', 4.5], ['on-inverse-muted', 'surface-inverse', 4.5], ['focus', 'surface', 3], ['focus', 'surface-raised', 3], ['border-strong', 'surface-raised', 1.5],
];
let failures = 0;
for (const [name, t] of Object.entries(themes)) {
  for (const [a, b, min] of checks) {
    const c = contrast(t[a], t[b]);
    if (c < min) failures++;
    console.log(`${name.padEnd(6)} ${a.padEnd(17)} on ${b.padEnd(16)} ${c.toFixed(2).padStart(6)}  ${c >= min ? 'ok' : 'FAIL'} (min ${min})`);
  }
}
for (const [name, t] of Object.entries(themes)) {
  console.log(`\n/* ${name} */`);
  for (const [k, v] of Object.entries(t)) console.log(`  --${k}: ${v};`);
}
if (failures) { console.error(`\n${failures} contrast failure(s)`); process.exit(1); }
