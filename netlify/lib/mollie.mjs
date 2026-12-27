// Hulpfuncties voor Mollie (online doneren).
// Veiligheid (zie CLAUDE.md):
// - De sleutel staat alleen in de omgevingsvariabelen van Netlify (MOLLIE_API_KEY), nooit in de code.
// - Bedragen bepaalt de server zelf; wat uit de browser komt, wordt streng gecontroleerd.
// - Of iets betaald is, vragen we altijd aan Mollie zelf, nooit aan de browser.

const API = 'https://api.mollie.com/v2';

export const MIN_BEDRAG = 5;
export const MAX_BEDRAG = 5000;
export const COOKIE = 'eerder_betaling';

// Twee soorten sleutels werken:
// - een gewone API-sleutel (test_... of live_...), voor testen;
// - een geavanceerd toegangstoken (access_...), met alleen de rechten payments.read en payments.write.
//   Lekt zo'n token uit, dan kan niemand er geld mee terugboeken. Mollie vereist dan ook
//   het profiel-ID van de website (MOLLIE_PROFIEL_ID, pfl_...). Testen met zo'n token kan met
//   MOLLIE_TESTMODUS=aan.
export function sleutel() {
  const k = process.env.MOLLIE_API_KEY || '';
  if (/^(test|live)_[A-Za-z0-9]{20,}$/.test(k)) return k;
  if (/^access_[A-Za-z0-9_-]{20,}$/.test(k) && profielId()) return k;
  return '';
}

export function isToken() {
  return (process.env.MOLLIE_API_KEY || '').startsWith('access_');
}

export function profielId() {
  const id = process.env.MOLLIE_PROFIEL_ID || '';
  return /^pfl_[A-Za-z0-9]{6,}$/.test(id) ? id : '';
}

function testmodus() {
  return isToken() && process.env.MOLLIE_TESTMODUS === 'aan';
}

export function maandelijksAan() {
  return process.env.MOLLIE_MAANDELIJKS === 'aan';
}

// Het adres van de site waar deze functie draait (live of testversie).
// Functies krijgen tijdens het draaien alleen URL van Netlify mee, niet CONTEXT of DEPLOY_PRIME_URL.
// Daarom kijken we naar de context van het verzoek. Buiten productie gebruiken we het adres
// van het verzoek zelf, maar alleen als dat een testversie van deze site is.
export function siteAdres(request, context) {
  const live = (process.env.URL || 'https://stichtingeerder.nl').replace(/\/$/, '');
  if (context?.deploy?.context === 'production' || !request?.url) return live;
  try {
    const { origin, hostname, protocol } = new URL(request.url);
    if (protocol === 'https:' && hostname.endsWith('--website-stichting.netlify.app')) return origin;
  } catch {
    // ongeldig adres: val terug op de live site
  }
  return live;
}

export async function mollie(pad, { method = 'GET', body } = {}) {
  // Met een toegangstoken in testmodus moet elk verzoek dat zelf zeggen.
  if (testmodus()) {
    if (method === 'GET') pad += `${pad.includes('?') ? '&' : '?'}testmode=true`;
    else body = { ...(body || {}), testmode: true };
  }
  const res = await fetch(`${API}${pad}`, {
    method,
    headers: {
      Authorization: `Bearer ${sleutel()}`,
      'Content-Type': 'application/json',
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const fout = new Error(`Mollie ${res.status}: ${data?.detail || data?.title || 'onbekende fout'}`);
    fout.status = res.status;
    throw fout;
  }
  return data;
}

export function euro(bedrag) {
  return { currency: 'EUR', value: bedrag.toFixed(2) };
}

// Een betaal-id van Mollie ziet er altijd zo uit: tr_ gevolgd door letters en cijfers.
export function geldigBetaalId(id) {
  return typeof id === 'string' && /^tr_[A-Za-z0-9]{6,40}$/.test(id);
}

// Na een geslaagde eerste maandelijkse betaling: start het maandelijkse abonnement.
// Dit mag vaker worden aangeroepen (webhook én bedankpagina); er komt nooit een tweede abonnement.
export async function verwerkBetaling(betaling, site) {
  if (
    betaling.status !== 'paid' ||
    betaling.sequenceType !== 'first' ||
    betaling.metadata?.soort !== 'maandelijks' ||
    !betaling.customerId
  ) {
    return;
  }
  const klant = betaling.customerId;
  const bestaand = await mollie(`/customers/${klant}/subscriptions?limit=250`);
  const lijst = bestaand?._embedded?.subscriptions || [];
  if (lijst.some((s) => s.metadata?.eerstebetaling === betaling.id && s.status !== 'canceled')) return;

  // Het maandbedrag is het bedrag dat Mollie echt heeft ontvangen, niet wat de browser zegt.
  const bedrag = Number(betaling.amount?.value);
  if (!(bedrag >= MIN_BEDRAG && bedrag <= MAX_BEDRAG)) return;

  const start = new Date();
  start.setMonth(start.getMonth() + 1);
  await mollie(`/customers/${klant}/subscriptions`, {
    method: 'POST',
    body: {
      amount: euro(bedrag),
      interval: '1 month',
      description: `Maandelijkse gift Stichting Eerder (${betaling.id})`,
      startDate: start.toISOString().slice(0, 10),
      webhookUrl: `${site}/api/mollie-webhook`,
      metadata: { eerstebetaling: betaling.id },
    },
  });
}

export function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...extraHeaders },
  });
}
