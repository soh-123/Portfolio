# sohierlotfy.com

Personal portfolio, rebuilt from Framer as a static Astro site. React is used only for interactive islands.

## Run

```sh
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # type-checks, then builds to dist/
pnpm preview    # serves dist/
```

## Structure

| Path | What |
| --- | --- |
| `src/styles/tokens.css` | Colour (light + dark), spacing, radius, layout tokens. The only place raw values live. |
| `src/styles/typography.css` | One class per Framer text style (`.t-header-48`, `.t-body-default`, `.t-mono-eyebrow`…), responsive at 1200 / 810px. |
| `src/layouts/BaseLayout.astro` | `<head>`, fonts, pre-paint theme script, Nav + Footer. |
| `src/components/` | Astro components (zero JS). `TextRing.astro` is CSS-only. |
| `src/components/islands/` | React islands: `ThemeToggle`, `CopyEmail`, `CopyEmailIcon` (was the `withCopyEmail` override). |
| `src/content/projects/` | One MDX file per case study (from phase 3). |
| `public/_redirects` | Cloudflare Pages redirects (`/case-studies/*` → `/projects/*`). |

## Theme

Light is the default. `ThemeToggle` sets `<html data-theme="dark">` and stores the choice in `localStorage["sl-theme"]` (the same key the Framer site used).

## Breakpoints (same as Framer)

Desktop ≥ 1200px · Tablet 810–1199px · Phone < 810px
