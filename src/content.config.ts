// Schema's voor de inhoud die als losse bestanden in src/content staat.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const evenementen = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/evenementen' }),
  schema: z.object({
    titel: z.string(),
    datum: z.string(),
    volgorde: z.number().default(100),
    locatie: z.string(),
    status: z.string(),
    beschrijving: z.string(),
    actie: z.string().optional(),
  }),
});

export const collections = { evenementen };
