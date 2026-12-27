// De bedankpagina vraagt hier hoe de betaling ervoor staat. Het antwoord komt altijd van Mollie zelf.
import { COOKIE, geldigBetaalId, json, mollie, siteAdres, sleutel, verwerkBetaling } from '../lib/mollie.mjs';

function leesCookie(request) {
  const kop = request.headers.get('cookie') || '';
  const deel = kop.split(';').map((s) => s.trim()).find((s) => s.startsWith(`${COOKIE}=`));
  return deel ? deel.slice(COOKIE.length + 1) : '';
}

export default async (request, context) => {
  const id = leesCookie(request);
  if (!sleutel() || !geldigBetaalId(id)) return json({ status: 'onbekend' });
  try {
    const betaling = await mollie(`/payments/${id}`);
    await verwerkBetaling(betaling, siteAdres(request, context)).catch((f) => console.error('abonnement', f.message));
    const status = ['paid', 'open', 'pending', 'authorized'].includes(betaling.status)
      ? betaling.status === 'paid' ? 'betaald' : 'bezig'
      : 'mislukt';
    return json({ status, soort: betaling.metadata?.soort === 'maandelijks' ? 'maandelijks' : 'eenmalig' });
  } catch (fout) {
    console.error('doneer-status', fout.message);
    return json({ status: 'onbekend' });
  }
};

export const config = { path: '/api/doneer-status' };
