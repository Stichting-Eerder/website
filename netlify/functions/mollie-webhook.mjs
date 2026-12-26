// Mollie meldt hier dat een betaling is veranderd. We vertrouwen de melding zelf niet:
// we halen de betaling altijd opnieuw op bij Mollie en kijken daar wat de echte status is.
import { geldigBetaalId, mollie, siteAdres, sleutel, verwerkBetaling } from '../lib/mollie.mjs';

export default async (request, context) => {
  if (request.method !== 'POST' || !sleutel()) return new Response('', { status: 200 });
  const ruw = (await request.text()).slice(0, 500);
  const id = new URLSearchParams(ruw).get('id') || '';
  // Onbekende of vreemde id's: gewoon 200 teruggeven, zodat niemand kan zien welke id's bestaan.
  if (!geldigBetaalId(id)) return new Response('', { status: 200 });
  try {
    const betaling = await mollie(`/payments/${id}`);
    await verwerkBetaling(betaling, siteAdres(request, context));
  } catch (fout) {
    console.error('mollie-webhook', fout.message);
    // 500 laat Mollie het later opnieuw proberen.
    return new Response('', { status: 500 });
  }
  return new Response('', { status: 200 });
};

export const config = { path: '/api/mollie-webhook' };
