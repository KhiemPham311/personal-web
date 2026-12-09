import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// One Markdown file in src/content/projects = one project on the site.
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    category: z.string(),
    year: z.string(),
    summary: z.string(),
    role: z.string(),
    tools: z.string(),
    cover: z.string(),
    coverAlt: z.string(),
    // YouTube video ID or link, shown as a player on the project page
    youtube: z.string().optional(),
    // Show this project's video as the featured film on the home page
    preview: z.string().optional().describe("Short silent looping clip shown instead of the cover in the work grid"),
      featured: z.boolean().default(false),
    images: z.array(z.object({ src: z.string(), alt: z.string() })).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects };
