import { defineCollection, z } from "astro:content";

import { glob } from 'astro/loaders';

const storyCols = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/pages/collections" }),
    schema: ({ image }) => z.object({
        title: z.string(),
        pubDate: z.string(),
        author: z.string(),
        cover: image(),
        colorScheme: z.number(),
        displayOrder: z.number()
    })
});

const stories = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/pages/stories" }),
    schema: z.object({
        collection: z.string(),
        title: z.string(),
        subtitle: z.string().optional(),
        pubDate: z.string().optional(),
        date: z.date(),
        author: z.string(),
        description: z.string(),
    })
});

export const collections = {
    storyCols,
    stories
};