import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    year: z.number(),
    description: z.string(),
    tools: z.array(z.string()),
    order: z.number(),
    thumbnail: z.string(),
    hoverThumbnail: z.string().optional(),
    sections: z.array(
      z.object({
        type: z.enum(["text", "gallery"]),
        content: z.string().optional(),
        images: z
          .array(
            z.object({
              src: z.string(),
              alt: z.string(),
            }),
          )
          .optional(),
        layout: z.enum(["full", "side-by-side", "grid-2", "grid-4"]).optional(),
      }),
    ),
  }),
});

export const collections = { projects };
