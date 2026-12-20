import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/**
 * One MDX file per project in src/content/projects/<slug>.mdx.
 * The file name is the URL slug (/projects/<slug>). Frontmatter drives the
 * cards on Home and /projects; the MDX body becomes the case study (phase 3).
 */
const projects = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().optional(), // page meta description
      card: z.object({
        tag: z.string(),
        title: z.string(),
        summary: z.string(),
        image: image(),
        alt: z.string(),
        /** Card fill: a gradient (dark card, cream text) or a light tint. */
        background: z.enum(["abstract", "payit", "recurring", "lavender", "peach", "blush", "periwinkle", "mint", "amber"]),
        glow: z.enum(["sky", "mint", "violet", "orange", "amber", "blue"]),
        imageFit: z.enum(["cover", "contain"]).default("cover"),
        /** "top" = rounded top corners only, "all" = all corners */
        imageCorners: z.enum(["top", "all"]).default("all"),
        imageRadius: z.number().default(8),
      }),
      home: z
        .object({
          featured: z.boolean().default(false), // full-width card
          order: z.number(),                  // desktop order
          mobileOrder: z.number(),            // tablet + phone order
        })
        .optional(),
    }),
});

export const collections = { projects };
