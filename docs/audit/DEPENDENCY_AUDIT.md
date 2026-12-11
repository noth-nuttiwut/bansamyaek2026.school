# Dependency Audit — Phase 0

**Audit date:** 2026-12-11 · Measured with `npm ls`, `npm outdated`, `npm audit` on a temp copy installed from the committed `package-lock.json`. Nothing was installed or updated in the project.

## 1. Direct dependencies

| Package | Range | Installed | Latest | Update class | Notes |
|---|---|---|---|---|---|
| next | `16.1.4` (pinned) | 16.1.4 | 16.5.1 | **Minor, security-critical** | 45 advisories incl. 4 critical RCE (see §3) |
| react / react-dom | `19.2.3` (pinned) | 19.2.3 | 19.3.1 | Minor | Upgrade together with Next |
| framer-motion | `^12.29.0` | 12.29.0 | 15.0.2 | Major available | Used in 1 component. **Recommend removal** instead of upgrade |
| lucide-react | `^0.562.0` | 0.562.0 | 1.90.0 | Major | Icon renames are possible; low priority |
| react-lite-youtube-embed | `^3.3.3` | 3.3.3 | 3.7.0 | Minor | Safe |

## 2. Dev dependencies

| Package | Installed | Wanted | Latest | Class |
|---|---|---|---|---|
| tailwindcss / @tailwindcss/postcss | 4.1.18 | 4.3.5 | 4.3.5 | Minor |
| eslint | 9.39.2 | 9.39.5 | 10.16.0 | Patch (major 10 later) |
| eslint-config-next | 16.1.4 | — | 16.5.1 | Minor, keep in step with `next` |
| typescript | 5.9.3 | 5.9.3 | 7.0.2 | Major. **Do not upgrade yet**; verify Next support first |
| @types/react, @types/react-dom | 19.2.x | 19.3.x | 19.3.x | Minor |
| @types/node | 20.19.30 | 20.19.43 | 26.6.12 | Patch. Align major with the Vercel Node runtime |

No deprecated direct packages. No `overrides`/`resolutions` in use. One lockfile (npm). Local Node is v24.14.1 / npm 11.19.1; `package.json` has no `engines` field.

## 3. Security advisories (`npm audit`)

**17 vulnerable packages: 2 critical, 11 high, 3 moderate, 1 low.**

### next@16.1.4: critical (direct)

Advisories that apply to this site's actual feature use:

| Severity | Advisory | Fixed in | Relevance here |
|---|---|---|---|
| critical | Unauthenticated RCE in Image Optimization API when AVIF files are used | ≥16.3.3 | **High**: site uses `next/image` with `formats: ['image/avif', ...]` and remote images |
| critical | Unauthenticated RCE in Image Optimization API when SVG files are used | >16.4.0 | High: image optimizer is in use |
| high | SSRF in Image Optimization | ≥16.3.8 | High: remote patterns configured |
| high | DoS with Server Components (several) | ≤16.2.11 | Applies (App Router + RSC) |
| moderate | Cache poisoning of SSG/ISR pages | ≥16.3.8 | Applies (ISR used everywhere) |
| moderate | `next/image` disk cache growth, Image Optimizer DoS | ≥16.2.x | Applies |
| critical | RCE on Windows-hosted servers / `use cache` typed arrays | various | Not used (Vercel Linux, no `use cache`), still fixed by upgrade |

**All are resolved by `next@16.5.1`, a non-major upgrade within the 16.x line.** On Vercel, some image-optimizer issues may be mitigated by the platform, but that is not verified, so treat it as **security-critical**.

### Transitive (fixed by `npm audit fix` without `--force`, or by the Next upgrade)

| Package | Severity | Path |
|---|---|---|
| postcss (≤8.5.22) | high | next, tailwind (build-time) |
| sharp (≤0.35.5-rc.1) | high | next image optimizer (**runtime**) |
| cross-spawn | critical | eslint toolchain (dev only, Windows) |
| brace-expansion, minimatch, picomatch, js-yaml, flatted, nanoid, browserslist, source-map-js, zod, ajv, @humanfs/node, baseline-browser-mapping, @babel/core | low–high | mostly dev/build-time |

## 4. External runtime dependencies (not in package.json)

| Dependency | Where | Risk |
|---|---|---|
| `https://unpkg.com/@ruffle-rs/ruffle` (**unpinned**, no SRI) | `app/e-learning/flowchart/page.tsx`, `FlashPlayer.tsx` | Supply-chain: any new publish runs on the site. Pin the version + add `integrity`, or self-host |
| 6 × Google Apps Script `/exec` URLs | `libs/getGoogleDriveData.ts` | Availability/quota; schema not validated |
| `lh3.googleusercontent.com/u/0/d/<id>` | `libs/utils.ts` | Undocumented endpoint |
| Google Forms, Google Maps, YouTube, Drive preview iframes | ITA pages, homepage | Third-party cookies/tracking (PDPA notice) |

## 5. Proposed controlled upgrade plan (AWAITING APPROVAL)

Each group = separate branch/commit, followed by `npm ci`, `tsc`, `eslint`, `next build`, and browser smoke test.

1. **Group A: Security (priority 1):** `next` 16.1.4 → 16.5.1, `eslint-config-next` → 16.5.1, `react`/`react-dom` → 19.3.1, `@types/react*` → 19.3.x. Read the Next 16.2–16.5 release notes first.
2. **Group B: Transitive fixes:** `npm audit fix` (no `--force`), review lockfile diff.
3. **Group C: Minor tooling:** tailwindcss + @tailwindcss/postcss 4.3.5, react-lite-youtube-embed 3.7.0, eslint 9.39.5.
4. **Group D: Removal:** drop `framer-motion` after rewriting `HeroCarousel` with CSS.
5. **Deferred (needs separate evaluation):** lucide-react 1.x, eslint 10, TypeScript 7, @types/node major.
6. Add `"engines": { "node": ">=20.9" }` (or match the Vercel runtime) and `npm run typecheck` script.
