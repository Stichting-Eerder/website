import { getCollection } from 'astro:content';
import type { NewsItem } from '../data/eerderData';

/** Alle nieuwsberichten, gesorteerd op volgorde, klaar voor de nieuwspagina. */
export async function getNieuws(): Promise<NewsItem[]> {
  const entries = (await getCollection('nieuws')).sort(
    (a, b) => a.data.volgorde - b.data.volgorde,
  );
  return entries.map((entry) => ({
    id: entry.id,
    category: entry.data.categorie,
    dateLabel: entry.data.datum,
    title: entry.data.titel,
    excerpt: entry.data.samenvatting,
    bodyHtml: entry.rendered?.html ?? '',
    isPlaceholder: entry.data.voorlopig,
  }));
}
