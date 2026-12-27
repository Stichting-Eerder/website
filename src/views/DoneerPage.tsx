import { navigate } from '../lib/navigate';
import React, { useEffect, useState } from 'react';
import {
  type PageRoute,
  SITE_META,
} from '../data/eerderData';
import { EerderLogo } from '../components/EerderLogo';
import T from '../content/doneer.json';

// Maandelijks doneren zet je pas aan als SEPA-incasso in Mollie is goedgekeurd.
// Zet dan dit op true en in Netlify de omgevingsvariabele MOLLIE_MAANDELIJKS op "aan".
const MAANDELIJKS_DONEREN = false;

const BEDRAGEN_PARTICULIER = [15, 25, 50, 100];
const BEDRAGEN_ZAKELIJK = [250, 500, 1000, 2500];
const MIN_BEDRAG = 5;
const MAX_BEDRAG = 5000;

type Status = 'laden' | 'betaald' | 'bezig' | 'mislukt' | 'onbekend';

const knopActief = 'bg-[#5B0117] text-[#FAF8F7]';
const knopRustig = 'text-[#5E454C] hover:text-[#3E0110]';

interface DoneerPageProps {
  mode: 'doneer' | 'bedankt';
  onNavigate?: (page: PageRoute) => void;
}

export const DoneerPage: React.FC<DoneerPageProps> = ({ mode, onNavigate = navigate }) => {
  const heeftIban = !!SITE_META.iban && !SITE_META.iban.startsWith('[');
  const [gekopieerd, setGekopieerd] = useState(false);

  // Formulier voor online doneren
  const [soort, setSoort] = useState<'eenmalig' | 'maandelijks'>('eenmalig');
  const [namens, setNamens] = useState<'particulier' | 'zakelijk'>('particulier');
  const [bedrag, setBedrag] = useState<number>(25);
  const [vrijBedrag, setVrijBedrag] = useState<string>('25');
  const [bedrijf, setBedrijf] = useState('');
  const [naam, setNaam] = useState('');
  const [email, setEmail] = useState('');
  const [spam, setSpam] = useState('');
  const [fout, setFout] = useState('');
  const [bezig, setBezig] = useState(false);

  // Bedankpagina: de echte status komt van de server (die het aan Mollie vraagt).
  const [status, setStatus] = useState<Status>('laden');
  const [maandelijks, setMaandelijks] = useState(false);
  useEffect(() => {
    if (mode !== 'bedankt') return;
    let stop = false;
    let pogingen = 0;
    const vraag = async () => {
      try {
        const res = await fetch('/api/doneer-status', { cache: 'no-store', credentials: 'same-origin' });
        const data = res.ok ? await res.json() : { status: 'onbekend' };
        if (stop) return;
        const s: Status = ['betaald', 'bezig', 'mislukt'].includes(data.status) ? data.status : 'onbekend';
        setStatus(s);
        setMaandelijks(data.soort === 'maandelijks');
        // Loopt de betaling nog? Dan nog een paar keer opnieuw kijken.
        if (s === 'bezig' && pogingen++ < 6) window.setTimeout(vraag, 3000);
      } catch {
        if (!stop) setStatus('onbekend');
      }
    };
    vraag();
    return () => {
      stop = true;
    };
  }, [mode]);

  const kiesBedrag = (b: number) => {
    setBedrag(b);
    setVrijBedrag(String(b));
  };

  const wijzigVrijBedrag = (waarde: string) => {
    setVrijBedrag(waarde);
    const getal = Number(waarde.replace(',', '.'));
    setBedrag(Number.isFinite(getal) && getal > 0 ? Math.round(getal) : 0);
  };

  const verstuur = async (e: React.FormEvent) => {
    e.preventDefault();
    if (bezig) return;
    if (!bedrag || bedrag < MIN_BEDRAG || bedrag > MAX_BEDRAG) {
      setFout(`Kies of vul een bedrag in tussen € ${MIN_BEDRAG} en € 5.000.`);
      return;
    }
    if (soort === 'maandelijks') {
      if (!naam.trim()) {
        setFout('Vul je naam in.');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        setFout('Vul een geldig e-mailadres in.');
        return;
      }
    }
    setFout('');
    setBezig(true);
    try {
      const res = await fetch('/api/doneer', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          soort,
          bedrag,
          bedrijf: namens === 'zakelijk' ? bedrijf.slice(0, 100) : '',
          naam: soort === 'maandelijks' ? naam.slice(0, 100) : '',
          email: soort === 'maandelijks' ? email.slice(0, 200) : '',
          'bot-field': spam,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && typeof data.betaallink === 'string' && data.betaallink.startsWith('https://')) {
        window.location.href = data.betaallink;
        return;
      }
      setFout(typeof data.fout === 'string' ? data.fout : 'Het lukte niet om de betaling te starten. Probeer het later nog eens.');
    } catch {
      setFout('Het lukte niet om de betaling te starten. Controleer je internetverbinding en probeer het opnieuw.');
    }
    setBezig(false);
  };

  // Kopieer het rekeningnummer zonder spaties, zodat het in elke bank-app werkt.
  const kopieerIban = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.iban.replace(/\s+/g, ''));
      setGekopieerd(true);
      window.setTimeout(() => setGekopieerd(false), 2500);
    } catch {
      setGekopieerd(false);
    }
  };

  if (mode === 'bedankt') {
    return (
      <div className="bg-[#FAF8F7] py-16 sm:py-24">
        <div className="mx-auto max-w-[780px] px-4 sm:px-8">
          <div className="rounded-2xl border border-[#5B0117]/15 bg-white p-8 sm:p-12">
            <div className="mb-6">
              <EerderLogo variant="dark" />
            </div>
            <div aria-live="polite">
              {status === 'laden' ? (
                <p className="text-base text-[#5E454C] mb-6">Even kijken hoe je betaling ervoor staat...</p>
              ) : status === 'bezig' ? (
                <>
                  <h1 className="font-serif-display text-3xl sm:text-5xl font-medium text-[#3E0110] mb-5 leading-tight">{T.bedanktBezigTitel}</h1>
                  <p className="text-base sm:text-lg leading-relaxed text-[#4A2A33] mb-6">{T.bedanktBezigTekst}</p>
                </>
              ) : status === 'mislukt' ? (
                <>
                  <h1 className="font-serif-display text-3xl sm:text-5xl font-medium text-[#3E0110] mb-5 leading-tight">{T.bedanktMisluktTitel}</h1>
                  <p className="text-base sm:text-lg leading-relaxed text-[#4A2A33] mb-6">{T.bedanktMisluktTekst}</p>
                </>
              ) : (
                <>
                  <h1 className="font-serif-display text-3xl sm:text-5xl font-medium text-[#3E0110] mb-5 leading-tight">{T.bedanktTitel}</h1>
                  <p className="text-base sm:text-lg leading-relaxed text-[#4A2A33] mb-6">{T.bedanktTekst}</p>
                  {status === 'betaald' && maandelijks && (
                    <p className="text-base leading-relaxed text-[#4A2A33] mb-6">{T.bedanktMaandelijksTekst}</p>
                  )}
                </>
              )}
            </div>

            <div className="flex flex-wrap gap-3 pt-4 border-t border-[#5B0117]/10">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="rounded-full bg-[#5B0117] px-6 py-3 text-sm font-semibold text-[#FAF8F7] hover:bg-[#730621] min-h-[44px]"
              >
                Terug naar Home
              </button>
              <button
                type="button"
                onClick={() => onNavigate('doneer')}
                className="rounded-full border border-[#5B0117]/25 px-6 py-3 text-sm font-semibold text-[#3E0110] hover:bg-[#F5EEF0] min-h-[44px]"
              >
                {status === 'mislukt' ? 'Probeer het opnieuw' : 'Terug naar Doneren'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF8F7]">
      <section className="kop-levendig border-b border-[#5B0117]/10 py-16 sm:py-20">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8">
          <p className="text-sm font-semibold text-[#8E1432] mb-3">Doneer</p>
          <h1 className="font-serif-display text-4xl sm:text-5xl font-medium tracking-tight text-[#3E0110] max-w-3xl text-balance leading-[1.08]">{T.kopTitel}</h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#4A2A33]">{T.kopTekst}</p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Donation Configurator */}
          <div className="lg:col-span-7 rounded-2xl border border-[#5B0117]/12 bg-white p-6 sm:p-9">
            {/* Online doneren via Mollie. De betaling start op de server (/api/doneer). */}
            <form onSubmit={verstuur} noValidate className="space-y-6 border-b border-[#5B0117]/10 pb-9 mb-9">
              <div>
                <h2 className="font-serif-display text-2xl sm:text-3xl font-medium text-[#3E0110]">{T.onlineKop}</h2>
                <p className="mt-3 text-base leading-relaxed text-[#4A2A33]">{T.onlineTekst}</p>
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#5E454C] mb-2">Ik doneer namens</span>
                <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#F5EEF0] p-1 border border-[#5B0117]/10">
                  <button
                    type="button"
                    aria-pressed={namens === 'particulier'}
                    onClick={() => {
                      setNamens('particulier');
                      if (bedrag >= 250) kiesBedrag(50);
                    }}
                    className={`rounded-lg py-2.5 text-sm font-semibold min-h-[44px] transition-colors ${
                      namens === 'particulier' ? 'bg-white text-[#3E0110] shadow-sm' : knopRustig
                    }`}
                  >
                    Particulier
                  </button>
                  <button
                    type="button"
                    aria-pressed={namens === 'zakelijk'}
                    onClick={() => {
                      setNamens('zakelijk');
                      kiesBedrag(250);
                    }}
                    className={`rounded-lg py-2.5 text-sm font-semibold min-h-[44px] transition-colors ${
                      namens === 'zakelijk' ? 'bg-white text-[#3E0110] shadow-sm' : knopRustig
                    }`}
                  >
                    Bedrijf / grotere gift
                  </button>
                </div>
              </div>

              {MAANDELIJKS_DONEREN && (
                <div>
                  <span className="block text-xs font-semibold text-[#5E454C] mb-2">Hoe vaak</span>
                  <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#F5EEF0] p-1 border border-[#5B0117]/10">
                    <button
                      type="button"
                      aria-pressed={soort === 'eenmalig'}
                      onClick={() => setSoort('eenmalig')}
                      className={`rounded-lg py-2.5 text-sm font-semibold min-h-[44px] transition-colors ${soort === 'eenmalig' ? knopActief : knopRustig}`}
                    >
                      Eenmalig doneren
                    </button>
                    <button
                      type="button"
                      aria-pressed={soort === 'maandelijks'}
                      onClick={() => setSoort('maandelijks')}
                      className={`rounded-lg py-2.5 text-sm font-semibold min-h-[44px] transition-colors ${soort === 'maandelijks' ? knopActief : knopRustig}`}
                    >
                      Maandelijks doneren
                    </button>
                  </div>
                </div>
              )}

              <div>
                <span className="block text-xs font-semibold text-[#5E454C] mb-2">Kies een bedrag</span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-3">
                  {(namens === 'zakelijk' ? BEDRAGEN_ZAKELIJK : BEDRAGEN_PARTICULIER).map((b) => (
                    <button
                      key={b}
                      type="button"
                      aria-pressed={bedrag === b}
                      onClick={() => kiesBedrag(b)}
                      className={`rounded-xl border py-3 font-mono-tabular text-base font-medium min-h-[48px] transition-colors ${
                        bedrag === b
                          ? 'border-[#5B0117] bg-[#5B0117] text-[#FAF8F7]'
                          : 'border-[#5B0117]/15 bg-[#FAF8F7] text-[#3E0110] hover:border-[#8E1432]'
                      }`}
                    >
                      € {b.toLocaleString('nl-NL')}
                    </button>
                  ))}
                </div>
                <label htmlFor="vrij-bedrag" className="block text-xs font-medium text-[#5E454C] mb-1">
                  Of kies een eigen bedrag in hele euro's (€ {MIN_BEDRAG} tot € 5.000)
                </label>
                <input
                  id="vrij-bedrag"
                  type="number"
                  inputMode="numeric"
                  min={MIN_BEDRAG}
                  max={MAX_BEDRAG}
                  step={1}
                  value={vrijBedrag}
                  onChange={(e) => wijzigVrijBedrag(e.target.value)}
                  className="w-full rounded-xl border border-[#5B0117]/20 px-3.5 py-2.5 font-mono-tabular text-base min-h-[46px]"
                />
              </div>

              {(namens === 'zakelijk' || soort === 'maandelijks') && (
                <div className="space-y-4">
                  {namens === 'zakelijk' && (
                    <div>
                      <label htmlFor="donor-bedrijf" className="block text-xs font-medium text-[#5E454C] mb-1">
                        Bedrijfsnaam (niet verplicht)
                      </label>
                      <input
                        id="donor-bedrijf"
                        type="text"
                        maxLength={100}
                        autoComplete="organization"
                        value={bedrijf}
                        onChange={(e) => setBedrijf(e.target.value)}
                        className="w-full rounded-xl border border-[#5B0117]/20 px-3.5 py-2.5 text-base min-h-[44px]"
                      />
                    </div>
                  )}
                  {soort === 'maandelijks' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="donor-naam" className="block text-xs font-medium text-[#5E454C] mb-1">Naam</label>
                        <input
                          id="donor-naam"
                          type="text"
                          maxLength={100}
                          autoComplete="name"
                          value={naam}
                          onChange={(e) => setNaam(e.target.value)}
                          className="w-full rounded-xl border border-[#5B0117]/20 px-3.5 py-2.5 text-base min-h-[44px]"
                        />
                      </div>
                      <div>
                        <label htmlFor="donor-email" className="block text-xs font-medium text-[#5E454C] mb-1">E-mailadres</label>
                        <input
                          id="donor-email"
                          type="email"
                          maxLength={200}
                          autoComplete="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full rounded-xl border border-[#5B0117]/20 px-3.5 py-2.5 text-base min-h-[44px]"
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Verborgen veld tegen spam: mensen zien dit niet. */}
              <p className="hidden" aria-hidden="true">
                <label>
                  Niet invullen
                  <input type="text" tabIndex={-1} autoComplete="off" value={spam} onChange={(e) => setSpam(e.target.value)} />
                </label>
              </p>

              {fout && (
                <p role="alert" className="rounded-xl border border-[#8E1432]/30 bg-[#F5EEF0] px-4 py-3 text-sm text-[#3E0110]">
                  {fout}
                </p>
              )}

              <div>
                <button
                  type="submit"
                  disabled={bezig}
                  className="w-full rounded-full bg-[#5B0117] px-6 py-4 text-base font-semibold text-[#FAF8F7] hover:bg-[#730621] transition-colors min-h-[52px] disabled:opacity-60"
                >
                  {bezig
                    ? 'Even geduld...'
                    : bedrag > 0
                      ? `Ga verder met ${soort === 'maandelijks' ? 'maandelijkse' : 'eenmalige'} donatie van € ${bedrag.toLocaleString('nl-NL')}`
                      : 'Ga verder naar betalen'}
                </button>
                <p className="mt-3 text-sm leading-relaxed text-[#5E454C]">{T.onlineVeilig}</p>
              </div>
            </form>

            <div className="space-y-6">
              {heeftIban ? (
                <>
                  <div>
                    <h2 className="font-serif-display text-2xl sm:text-3xl font-medium text-[#3E0110]">{T.overboekingKop}</h2>
                    <div className="mt-5 grid grid-cols-1 items-center gap-6 sm:grid-cols-[200px_1fr]">
                      <img
                        src="/images/qr-doneren.png"
                        alt="QR-code om met je bank-app een gift over te maken aan Stichting Eerder"
                        width="400"
                        height="400"
                        className="mx-auto block h-[200px] w-[200px] rounded-xl border border-[#5B0117]/12 bg-white p-2"
                      />
                      <p className="text-base leading-relaxed text-[#4A2A33]">{T.overboekingTekst}</p>
                    </div>
                    <p className="mt-6 text-base font-medium text-[#3E0110]">{T.ibanTekst}</p>
                  </div>
                  <dl className="divide-y divide-[#5B0117]/10 rounded-xl border border-[#5B0117]/12 text-sm">
                    <div className="grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-[160px_1fr]">
                      <dt className="text-[#5E454C]">Rekeningnummer</dt>
                      <dd className="flex flex-wrap items-center gap-3">
                        <span className="font-mono-tabular text-base sm:text-lg font-semibold text-[#3E0110] select-all">
                          {SITE_META.iban}
                        </span>
                        <button
                          type="button"
                          onClick={kopieerIban}
                          className="rounded-full border border-[#5B0117]/25 px-4 py-2 text-sm font-semibold text-[#5B0117] hover:bg-[#F5EEF0] min-h-[40px]"
                          aria-live="polite"
                        >
                          {gekopieerd ? 'Gekopieerd' : 'Kopieer'}
                        </button>
                      </dd>
                    </div>
                    <div className="grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-[160px_1fr]">
                      <dt className="text-[#5E454C]">Ten name van</dt>
                      <dd className="text-[#3E0110]">{SITE_META.foundationName}</dd>
                    </div>
                    <div className="grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-[160px_1fr]">
                      <dt className="text-[#5E454C]">Omschrijving</dt>
                      <dd className="text-[#3E0110]">Gift</dd>
                    </div>
                  </dl>
                  <p className="text-base leading-relaxed text-[#3E0110]">{T.dankTekst}</p>
                </>
              ) : (
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#8E1432]">Binnenkort</p>
                  <h2 className="mt-3 font-serif-display text-2xl sm:text-3xl font-medium text-[#3E0110] text-balance">
                    Online doneren komt eraan.
                  </h2>
                  <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#4A2A33]">
                    {SITE_META.paymentIntegrationNote}
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-[#4A2A33]">
                    Fijn dat je Stichting Eerder wilt steunen. Wil je niet wachten? Neem dan contact
                    met ons op, dan helpen we je verder.
                  </p>
                </div>
              )}
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="rounded-full bg-[#5B0117] px-6 py-3 text-sm font-semibold text-[#FAF8F7] hover:bg-[#730621] min-h-[44px]"
                >
                  {heeftIban ? 'Vraag over doneren? Neem contact op' : 'Neem contact op'}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('waarom-eerder')}
                  className="rounded-full border border-[#5B0117]/25 px-6 py-3 text-sm font-semibold text-[#3E0110] hover:bg-[#F5EEF0] min-h-[44px]"
                >
                  Lees waarom het nodig is
                </button>
              </div>
            </div>
          </div>

          {/* Right column: Spending transparency & ANBI note */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[#5B0117]/12 bg-white p-7 space-y-4">
              <h2 className="font-serif-display text-2xl font-medium text-[#3E0110]">{T.bestedingKop}</h2>
              <p className="text-sm leading-relaxed text-[#5E454C]">{T.bestedingTekst}</p>
              <dl className="divide-y divide-[#5B0117]/10 border-t border-[#5B0117]/10 text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#5E454C]">Doelbesteding</dt>
                  <dd className="font-medium text-[#3E0110] text-right">Onderzoek &amp; voorlichting</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#5E454C]">ANBI-status</dt>
                  <dd className="text-xs text-[#3E0110] text-right">
                    Aangevraagd, in behandeling
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#5E454C]">Jaarcijfers</dt>
                  <dd className="text-xs text-[#3E0110] text-right">
                    Komen na het eerste boekjaar op de ANBI-pagina
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-2xl border border-[#5B0117]/12 bg-[#F5EEF0] p-7 space-y-3">
              <h3 className="font-serif-display text-xl font-medium text-[#3E0110]">{T.bedrijfKop}</h3>
              <p className="text-sm leading-relaxed text-[#5E454C]">{T.bedrijfTekst}</p>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5B0117] hover:text-[#8E1432]"
              >
                <span>Deel je idee via Contact</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
