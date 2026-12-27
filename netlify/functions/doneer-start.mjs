// Start een donatie: maakt een betaling aan bij Mollie en stuurt de bezoeker door naar de betaalpagina.
import { COOKIE, MAX_BEDRAG, MIN_BEDRAG, euro, isToken, json, maandelijksAan, mollie, profielId, siteAdres, sleutel } from '../lib/mollie.mjs';

const EMAIL = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

function tekst(waarde, max) {
  if (typeof waarde !== 'string') return '';
  // Alleen gewone tekst: geen besturingstekens, maximaal `max` tekens.
  return waarde.replace(/[\u0000-\u001f\u007f<>]/g, '').trim().slice(0, max);
}

export default async (request, context) => {
  if (request.method !== 'POST') return json({ fout: 'Niet toegestaan.' }, 405);
  if (!sleutel()) return json({ fout: 'Online doneren is nog niet beschikbaar. Je kunt wel doneren met de QR-code of het rekeningnummer hieronder.' }, 503);

  const ruw = await request.text();
  if (ruw.length > 2000) return json({ fout: 'Ongeldige aanvraag.' }, 400);
  let invoer;
  try {
    invoer = JSON.parse(ruw);
  } catch {
    return json({ fout: 'Ongeldige aanvraag.' }, 400);
  }

  // Verborgen veld tegen spam: een mens vult dit nooit in.
  if (invoer['bot-field']) return json({ fout: 'Ongeldige aanvraag.' }, 400);

  const soort = invoer.soort === 'maandelijks' ? 'maandelijks' : 'eenmalig';
  if (soort === 'maandelijks' && !maandelijksAan()) {
    return json({ fout: 'Maandelijks doneren is nog niet beschikbaar. Kies voor een eenmalige gift.' }, 400);
  }

  const bedrag = Number(invoer.bedrag);
  if (!Number.isInteger(bedrag) || bedrag < MIN_BEDRAG || bedrag > MAX_BEDRAG) {
    return json({ fout: `Kies een bedrag tussen € ${MIN_BEDRAG} en € ${MAX_BEDRAG.toLocaleString('nl-NL')}, in hele euro's.` }, 400);
  }

  const naam = tekst(invoer.naam, 100);
  const email = tekst(invoer.email, 200);
  const bedrijf = tekst(invoer.bedrijf, 100);
  if (soort === 'maandelijks' && (!naam || !EMAIL.test(email))) {
    return json({ fout: 'Vul voor een maandelijkse gift je naam en een geldig e-mailadres in.' }, 400);
  }
  if (email && !EMAIL.test(email)) return json({ fout: 'Vul een geldig e-mailadres in, of laat het leeg.' }, 400);

  const site = siteAdres(request, context);
  const betaling = {
    amount: euro(bedrag),
    description: soort === 'maandelijks' ? 'Eerste maandelijkse gift Stichting Eerder' : 'Gift Stichting Eerder',
    redirectUrl: `${site}/bedankt/`,
    cancelUrl: `${site}/doneer/`,
    webhookUrl: `${site}/api/mollie-webhook`,
    locale: 'nl_NL',
    metadata: { soort, ...(bedrijf ? { bedrijf } : {}) },
  };
  // Bij een toegangstoken wil Mollie weten voor welke website (profiel) de betaling is.
  if (isToken()) betaling.profileId = profielId();

  try {
    if (soort === 'maandelijks') {
      const klant = await mollie('/customers', { method: 'POST', body: { name: naam, email, locale: 'nl_NL' } });
      betaling.customerId = klant.id;
      betaling.sequenceType = 'first';
    }
    const res = await mollie('/payments', { method: 'POST', body: betaling });
    const checkout = res?._links?.checkout?.href;
    if (!checkout || !checkout.startsWith('https://')) throw new Error('Geen betaallink ontvangen');
    // Het betaal-id gaat in een cookie die alleen de server kan lezen, niet in de URL.
    const cookie = `${COOKIE}=${res.id}; Path=/; Max-Age=7200; HttpOnly; Secure; SameSite=Lax`;
    return json({ betaallink: checkout }, 200, { 'Set-Cookie': cookie });
  } catch (fout) {
    // Bij 401 is de sleutel in Netlify niet goed (bijvoorbeeld een typfout). Dit komt alleen in het logboek.
    if (fout.status === 401) console.error('doneer-start: Mollie weigert de sleutel (MOLLIE_API_KEY controleren)');
    console.error('doneer-start', fout.message);
    return json({ fout: 'Het lukte niet om de betaling te starten. Probeer het later nog eens, of doneer met de QR-code of het rekeningnummer.' }, 502);
  }
};

export const config = {
  path: '/api/doneer',
  // Extra grens voor het starten van betalingen: hooguit 10 per minuut per apparaat.
  rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
