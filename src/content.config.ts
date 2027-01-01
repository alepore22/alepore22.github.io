import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // Shown as "11.2024".
      date: z.string(),
      category: z.string(),
      // What the project is, in a few words, for the browser tab and search results: "timer Pomodoro per iOS".
      headline: z.string(),
      // Which filter on the home page shows this project.
      group: z.enum(['uiux', 'grafica', 'app']),
      summary: z.string(),
      // Longer text for search results, when the summary is too short. Falls back to the summary.
      description: z.string().optional(),
      role: z.string().optional(),
      with: z.string().optional(),
      tools: z.array(z.string()).default([]),
      cover: image(),
      coverAlt: z.string(),
      // Where to centre the cover when a tile crops it.
      coverPosition: z.string().default('50% 50%'),
      // A looping clip shown instead of the cover (a path under /public), with the cover as its poster.
      video: z.string().optional(),
      // Tile colours.
      color: z.string(),
      ink: z.string(),
      // A handwritten note on the tile, optional.
      note: z.string().optional(),
      behance: z.string().url().optional(),
      order: z.number().default(0),
    }),
});

// The English words of each project, in a file with the same name as the Italian one.
// Everything else (cover, colours, date, tools, order) is taken from the Italian file.
const workEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work-en' }),
  schema: z.object({
    category: z.string(),
    headline: z.string(),
    summary: z.string(),
    description: z.string().optional(),
    role: z.string().optional(),
    coverAlt: z.string(),
    note: z.string().optional(),
  }).strict(),
});

export const collections = { work, workEn };
