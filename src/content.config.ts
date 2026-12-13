import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { projectSchema } from './lib/schema';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: ['**/*.md', '!**/_*.md'] }),
  schema: ({ image }) => projectSchema({ image }),
});

export const collections = { projects };