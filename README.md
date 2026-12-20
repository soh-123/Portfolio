# sohierlotfy.com

Personal portfolio, rebuilt from Framer as a static Astro site. Interactive bits (theme toggle, copy email) are small vanilla scripts; the React integration stays installed for any future island.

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
| `src/components/ThemeToggle.astro`, `CopyEmail.astro`, `CopyEmailIcon.astro` | Interactive components with small scripts (`CopyEmailIcon` was the `withCopyEmail` override). Shared logic in `src/scripts/`. |
| `src/content/projects/` | One MDX file per case study (from phase 3). |
| `public/_redirects` | Cloudflare Pages redirects (`/case-studies/*` → `/projects/*`). |

## Theme

Light is the default. `ThemeToggle` sets `<html data-theme="dark">` and stores the choice in `localStorage["sl-theme"]` (the same key the Framer site used).

## Breakpoints (same as Framer)

Desktop ≥ 1200px · Tablet 810–1199px · Phone < 810px

## Adding a project

1. Put images in `src/assets/projects/<slug>/`.
2. Add `src/content/projects/<slug>.mdx`. The file name is the URL (`/projects/<slug>`).
   - `card` + `order` → card on `/projects`. Add `home` to show it on Home too.
   - Add `intro` (plus `showcase`, `meta`, `glance`, `next`) and an MDX body to get a case study page.
     Without `intro` the project is a card only.
3. In the body, wrap each titled block in `<CaseSection title="…">` and use
   `<ImageRow panel="…" images={[…]} />` for screen panels. `####` = subheading.
   See `payit.mdx` for a full example. The schema lives in `src/content.config.ts`.
4. Per-project colours (showcase gradient, panel tint) go in `src/styles/tokens.css`
   as `--showcase-<theme>`, `--showcase-<theme>-border`, `--panel-<theme>`.
