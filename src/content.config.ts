import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/**
 * One MDX file per project in src/content/projects/<slug>.mdx.
 * The file name is the URL slug (/projects/<slug>).
 *
 * - `card` drives the project cards (/projects, and Home when `home` is set).
 * - The case-study fields (`intro`, `showcase`, `meta`, `glance`, `next`) plus
 *   the MDX body make the case study page. A project without `intro` gets a
 *   card only, no page.
 */
const projects = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/projects" }),
  schema: ({ image }) => {
    const fit = z.enum(["cover", "contain"]);
    const corners = z.enum(["top", "all"]);
    const figure = z.object({ image: image(), alt: z.string() });

    return z.object({
      /** Visible page title (h1) */
      title: z.string(),
      /** <title> and meta description, copied from the Framer page settings */
      seoTitle: z.string().optional(),
      description: z.string().optional(),

      /** Position on /projects */
      order: z.number(),

      card: z.object({
        tag: z.string(),
        title: z.string(),
        summary: z.string(),
        /** 2–3 role pills on the card, e.g. "Interaction design" */
        roles: z.array(z.string()).optional(),
        /** One image... */
        image: image().optional(),
        alt: z.string().optional(),
        /** ...or a row of tilted images (100 Days of Vector) */
        gallery: z.array(figure.extend({ rotate: z.number().default(0) })).optional(),
        /** Card fill: a gradient (dark card, cream text) or a light tint */
        background: z.enum(["abstract", "payit", "recurring", "lavender", "peach", "blush", "periwinkle", "mint", "amber"]),
        glow: z.enum(["sky", "mint", "violet", "orange", "amber", "blue"]),
        imageFit: fit.default("cover"),
        imagePosition: z.enum(["top", "top-left"]).default("top"),
        imageCorners: corners.default("all"),
        imageRadius: z.number().default(8),
        /** Animated cover (src/components/motion): plays on hover, still frame otherwise. Replaces `image`. */
        motion: z.enum(["abstract", "payit", "recurring", "thread"]).optional(),
      }),

      /** Present = shown on Home. Image overrides apply to the Home card only. */
      home: z
        .object({
          featured: z.boolean().default(false), // full-width card
          order: z.number(),                    // desktop order
          mobileOrder: z.number(),              // tablet + phone order
          imageFit: fit.optional(),
          imageCorners: corners.optional(),
          imageRadius: z.number().optional(),
        })
        .optional(),

      // ── Case study ────────────────────────────────────────
      intro: z.string().optional(),
      /** Title may use the full header width (Framer: Kody) instead of 660px */
      wideTitle: z.boolean().default(false),
      /** Phone: body text in a 328px column, as set in Framer (Thread) */
      narrowPhoneText: z.boolean().default(false),
      /** Phone intro uses Body/Large (18px) instead of Body/Intro, as Framer does on Kody */
      introPhoneLarge: z.boolean().default(false),
      showcase: z
        .object({
          /** phones: gradient panel of screens · image: one wide image · tiles: square illustrations */
          kind: z.enum(["phones", "image", "tiles", "rtl-cards", "motion"]).default("phones"),
          /** motion: which animated cover to loop at the top of the case study */
          motion: z.enum(["abstract", "payit", "recurring", "thread"]).optional(),
          /** motion: screen-reader description of the animation */
          label: z.string().optional(),
          /** phones: --showcase-<theme>(-border) · tiles: --color-card-<theme> */
          theme: z.string().optional(),
          /** image: inside border colour, --color-glow-<border> */
          border: z.string().optional(),
          aspect: z.number().optional(),
          images: z.array(figure),
        })
        .optional(),
      /** Role / Industry / Tools / ... in Framer's order. `href` makes the value a link. */
      meta: z.array(z.object({ label: z.string(), value: z.string(), href: z.string().optional() })).optional(),
      /** row: details row above "At a glance" · split: "At a glance" first, details beside the first sections (MDX <Split>) */
      details: z.enum(["row", "split"]).default("row"),
      glance: z
        .object({ problem: z.string(), did: z.string(), outcome: z.string(), problemLabel: z.string().optional() })
        .optional(),
      next: z.object({ title: z.string(), href: z.string() }).optional(),

      // ── Chaptered template (CaseTemplateLayout) ───────────
      /** "chapters" = the chaptered template; otherwise the original Framer layout */
      template: z.enum(["framer", "chapters"]).default("framer"),
      /** Preview of the trail system on this case study (reading trail, connectors, dividers) */
      trails: z.boolean().default(true),
      /** Company or context · product type · platform */
      breadcrumb: z.array(z.string()).optional(),
      /** Statement headline (display font); falls back to `title` */
      statement: z.string().optional(),
      /** "In a nutshell" pairs (Ownership, Platform, Scope, Timeline, Status, Tools): all optional */
      nutshell: z.array(z.object({ label: z.string(), value: z.string(), href: z.string().optional() })).optional(),
      /** "My impact, in a nutshell": up to three bullet groups (1–2 bullets, **one bold phrase** each) + an Outcome facts grid. Facts from the case study only. */
      impact: z.object({
        groups: z.array(z.object({ label: z.enum(["Ownership", "Interaction & systems", "Collaboration"]), bullets: z.array(z.string()).min(1).max(2) })).max(3),
        outcome: z.array(z.object({ label: z.enum(["Status", "Platform", "Timeline", "Handoff"]), value: z.string(), href: z.string().optional() })).optional(),
      }).optional(),
      /** Chapter nav: ids match <Chapter id> / <SubChapter id> in the MDX */
      chapters: z
        .array(z.object({ id: z.string(), label: z.string(), children: z.array(z.object({ id: z.string(), label: z.string() })).optional() }))
        .optional(),
    });
  },
});

export const collections = { projects };
