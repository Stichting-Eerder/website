// Schema's voor de inhoud die als losse bestanden in src/content staat.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const nieuws = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/nieuws' }),
  schema: z.object({
    titel: z.string(),
    categorie: z.enum([
      'Nieuws over Stichting EERDER',
      'Nieuwe acties en evenementen',
      'Onderzoeksontwikkelingen',
      'Samenwerkingen',
      'Resultaten van fondsenwerving',
      'Verhalen van betrokkenen',
    ]),
    datum: z.string(),
    volgorde: z.number().default(100),
    samenvatting: z.string(),
    foto: z.string().optional(),
    voorlopig: z.boolean().default(false),
  }),
});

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

export const collections = { nieuws, evenementen };
