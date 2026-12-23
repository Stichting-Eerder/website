import { navigate } from '../lib/navigate';
import React, { useState } from 'react';
import {
  type PageRoute,
  SITE_META,
} from '../data/eerderData';
import { EerderLogo } from '../components/EerderLogo';
import T from '../content/doneer.json';

interface DoneerPageProps {
  mode: 'doneer' | 'bedankt';
  onNavigate?: (page: PageRoute) => void;
}

export const DoneerPage: React.FC<DoneerPageProps> = ({ mode, onNavigate = navigate }) => {
  const heeftIban = !!SITE_META.iban && !SITE_META.iban.startsWith('[');
  const [gekopieerd, setGekopieerd] = useState(false);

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
            <h1 className="font-serif-display text-3xl sm:text-5xl font-medium text-[#3E0110] mb-5 leading-tight">{T.bedanktTitel}</h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#4A2A33] mb-6">{T.bedanktTekst}</p>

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
                Terug naar Doneren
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
            {/* Online doneren (Mollie) is geparkeerd. Tot die tijd: overboeking. */}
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
