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
      showcase: z
        .object({
          /** Token suffix: uses --showcase-<theme> and --showcase-<theme>-border */
          theme: z.string(),
          images: z.array(figure),
        })
        .optional(),
      meta: z.object({ role: z.string(), industry: z.string(), tools: z.string() }).optional(),
      glance: z.object({ problem: z.string(), did: z.string(), outcome: z.string() }).optional(),
      next: z.object({ title: z.string(), href: z.string() }).optional(),
    });
  },
});

export const collections = { projects };
