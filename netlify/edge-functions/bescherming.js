// Bescherming tegen overbelasting (besluit Mare, 23-12-2026).
// Eén bezoeker (één IP-adres) mag maximaal 300 verzoeken per minuut doen.
// Een gewone bezoeker gebruikt zo'n 20 verzoeken per pagina, dus die merkt hier niets van.
// Wie meer doet (bijvoorbeeld een bot), krijgt van Netlify even de melding "te veel verzoeken" (429).
// De functie zelf doet verder niets: ze geeft elk verzoek gewoon door aan de site.
export default async (_request, context) => context.next();

export const config = {
  path: '/*',
  rateLimit: {
    windowLimit: 300,
    windowSize: 60,
    aggregateBy: ['ip', 'domain'],
  },
};
