import { navigate } from '../lib/navigate';
import React from 'react';
import {
  ALGEMEEN_NUT,
  DOELEN,
  IMAGES,
  MEDICAL_SOURCES,
  type PageRoute,
} from '../data/eerderData';
import { ResilientImage } from '../components/ReusableCards';
import T from '../content/waarom-eerder.json';
import { Rijk } from '../components/Rijk';

interface WaaromEerderPageProps {
  onNavigate?: (page: PageRoute) => void;
}

export const WaaromEerderPage: React.FC<WaaromEerderPageProps> = ({ onNavigate = navigate }) => {
  const symptoms = T.klachten;

  return (
    <div className="bg-[#FAF8F7]">
      {/* Page Header */}
      <section className="kop-levendig border-b border-[#5B0117]/10 py-16 sm:py-24">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8">
          <p className="text-sm font-semibold text-[#8E1432] mb-3">Waarom EERDER?</p>
          <h1 className="font-serif-display text-4xl sm:text-5xl font-medium tracking-tight text-[#3E0110] max-w-3xl text-balance leading-[1.08]">{T.kopTitel}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#4A2A33]">{T.kopTekst}</p>
        </div>
      </section>

      {/* Waarom is eerdere diagnose belangrijk & Waarom onderzoek nodig */}
      <section className="py-16 sm:py-20 border-b border-[#5B0117]/10">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="rounded-2xl border border-[#5B0117]/12 bg-white p-8">
            <h2 className="font-serif-display text-2xl font-medium text-[#3E0110] mb-4">{T.diagnoseKop}</h2>
            <p className="text-base leading-relaxed text-[#4A2A33]">{T.diagnoseTekst}</p>
          </div>
          <div className="rounded-2xl border border-[#5B0117]/12 bg-white p-8">
            <h2 className="font-serif-display text-2xl font-medium text-[#3E0110] mb-4">{T.onderzoekKop}</h2>
            <p className="text-base leading-relaxed text-[#4A2A33] mb-6">{T.onderzoekTekst}</p>
            <button
              type="button"
              onClick={() => onNavigate('onderzoek')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#5B0117] hover:text-[#8E1432]"
            >
              <span>Bekijk de onderzoeksthema’s van Stichting Eerder</span>
            </button>
          </div>
        </div>
      </section>

      {/* Doelstelling en algemeen nut (ANBI) */}
      <section className="py-16 sm:py-20 border-b border-[#5B0117]/10" aria-labelledby="doelstelling-kop">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8">
          <p className="text-sm font-semibold text-[#8E1432] mb-2">Doelstelling en algemeen nut</p>
          <h2 id="doelstelling-kop" className="font-serif-display text-3xl sm:text-4xl font-medium text-[#3E0110] mb-10 max-w-3xl text-balance">{T.doelenKop}</h2>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {DOELEN.map((doel, i) => (
              <li key={i} className="rounded-2xl border border-[#5B0117]/12 bg-white p-7">
                <p className="font-mono-tabular text-sm font-semibold text-[#8E1432] mb-3">Doel {i + 1}</p>
                <p className="text-base sm:text-lg leading-relaxed text-[#3E0110]">{doel}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 max-w-3xl text-base sm:text-lg leading-relaxed text-[#4A2A33]">{ALGEMEEN_NUT}</p>
        </div>
      </section>

      {/* Wat is eierstokkanker & Waarom laat ontdekt */}
      <section className="py-16 sm:py-20 border-b border-[#5B0117]/10">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-10">
            <div>
              <h2 className="font-serif-display text-2xl sm:text-3xl font-medium text-[#3E0110] mb-4">{T.watIsKop}</h2>
              <p className="text-base sm:text-lg leading-relaxed text-[#4A2A33]">{T.watIsTekst}</p>
            </div>

            <div>
              <h2 className="font-serif-display text-2xl sm:text-3xl font-medium text-[#3E0110] mb-4">{T.laatKop}</h2>
              <p className="text-base sm:text-lg leading-relaxed text-[#4A2A33] mb-4">{T.laatTekst1}</p>
              <p className="text-base sm:text-lg leading-relaxed text-[#4A2A33]"><Rijk tekst={T.laatTekst2} /></p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure>
              <ResilientImage
                src={IMAGES.madelijneZiekenhuis}
                alt="Madelijne Kool in een ziekenhuisbed, lachend in gesprek met twee zorgverleners"
                aspectClass="aspect-[4/3]"
                className="rounded-[2rem]"
              />
              <figcaption className="mt-3 text-sm text-[#5E454C]">{T.fotoOnderschrift}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Welke klachten kunnen voorkomen? */}
      <section className="bg-[#F5EEF0] py-16 sm:py-20 border-b border-[#5B0117]/10">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-[#8E1432] mb-2">Klachten herkennen</p>
            <h2 className="font-serif-display text-3xl font-medium text-[#3E0110] mb-4">{T.klachtenKop}</h2>
            <p className="text-base leading-relaxed text-[#4A2A33] mb-6">{T.klachtenTekst}</p>
            <ul className="space-y-3 border-t border-[#5B0117]/12 pt-5">
              {symptoms.map((s, idx) => (
                <li key={idx} className="flex items-start gap-3 text-base text-[#3E0110]">
                  <span className="font-mono-tabular text-sm font-semibold text-[#8E1432] pt-0.5">
                    0{idx + 1}.
                  </span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-2xl border border-[#5B0117]/12 bg-white p-7 sm:p-8">
              <h3 className="font-serif-display text-xl font-medium text-[#5B0117] mb-3">{T.huisartsKop}</h3>
              <p className="text-base leading-relaxed text-[#4A2A33] mb-4"><Rijk tekst={T.huisartsTekst} /></p>
              <div className="border-t border-[#5B0117]/10 pt-3.5 space-y-2 text-xs leading-relaxed text-[#5E454C]">
                <p>
                  Bronvermelding: volgens{' '}
                  <a
                    href="https://www.kwf.nl/kanker/eierstokkanker"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-medium text-[#5B0117] hover:text-[#8E1432]"
                  >
                    KWF Kankerbestrijding
                  </a>
                  ,{' '}
                  <a
                    href="https://www.kanker.nl/kankersoorten/eierstokkanker"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-medium text-[#5B0117] hover:text-[#8E1432]"
                  >
                    Kanker.nl
                  </a>{' '}
                  en{' '}
                  <a
                    href="https://www.thuisarts.nl/eierstokkanker"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-medium text-[#5B0117] hover:text-[#8E1432]"
                  >
                    Thuisarts.nl
                  </a>
                  .
                </p>
                <p>
                  Let op: deze informatie is bedoeld ter voorlichting en vervangt nooit persoonlijk
                  medisch advies van een arts.
                </p>
              </div>
            </div>

            {/* Infographic: overleving per stadium (cijfers in waarom-eerder.json) */}
            <figure className="rounded-2xl border border-[#5B0117]/12 bg-white p-7 sm:p-8">
              <p className="text-xs font-semibold text-[#8E1432] mb-2">Infographic</p>
              <h3 className="font-serif-display text-xl sm:text-2xl font-medium text-[#3E0110] text-balance">{T.stadiumKop}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5E454C]">{T.stadiumOndertitel}</p>
              <div className="mt-6 flex justify-between text-xs font-medium text-[#5E454C]" aria-hidden="true">
                <span>{T.stadiumKolomLinks}</span>
                <span>{T.stadiumKolomRechts}</span>
              </div>
              <ol className="mt-2 space-y-3">
                {T.stadia.map((s, i) => {
                  const kleuren = ['#C2405F', '#8E1432', '#670626', '#3E0110'];
                  const procent = Math.max(0, Math.min(100, Number(s.procent) || 0));
                  return (
                    <li key={i} className="grid grid-cols-[1.5rem_1fr_3rem] items-center gap-3">
                      <span className="font-mono-tabular text-sm font-semibold text-[#3E0110]">
                        <span className="sr-only">{T.stadiumKolomLinks} </span>
                        {s.stadium}
                      </span>
                      <span className="block h-8 w-full overflow-hidden rounded-md bg-[#F3E6E9]" aria-hidden="true">
                        <span
                          className="block h-full rounded-md"
                          style={{ width: `${procent}%`, backgroundColor: kleuren[i % kleuren.length] }}
                        />
                      </span>
                      <span className="text-right font-mono-tabular text-sm font-semibold text-[#3E0110]">
                        <span className="sr-only">{T.stadiumKolomRechts} </span>
                        {procent}%
                      </span>
                    </li>
                  );
                })}
              </ol>
              <p className="mt-4 text-xs leading-relaxed text-[#5E454C]">
                Bron: IKNL / Nederlandse Kankerregistratie. Raadpleeg{' '}
                <a
                  href="https://iknl.nl/kankersoorten/eierstokkanker"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-medium text-[#5B0117]"
                >
                  IKNL.nl
                </a>{' '}
                voor de actuele tabellen.
              </p>
            </figure>
          </div>
        </div>
      </section>

      {/* Persoonlijke quote van Madelijne Kool */}
      <section
        aria-label="Citaat van Madelijne Kool"
        className="bg-[#5B0117] text-[#FAF8F7] py-16 sm:py-24 border-b border-[#5B0117]/10"
      >
        <div className="mx-auto max-w-[920px] px-4 sm:px-8 text-center">
          <span
            aria-hidden="true"
            className="block font-serif-display text-5xl sm:text-6xl leading-none text-[#F3D5DC]/60 mb-3 select-none"
          >
            “
          </span>
          <figure>
            <blockquote className="font-serif-display italic font-normal text-balance text-2xl sm:text-3xl lg:text-[2.25rem] leading-[1.34] text-[#FAF8F7]">{T.citaat}</blockquote>
            <figcaption className="mt-7 flex items-center justify-center gap-3.5">
              <span className="h-px w-8 bg-[#F3D5DC]/55" aria-hidden="true" />
              <cite className="not-italic text-sm sm:text-base font-medium tracking-wide text-[#F3D5DC]">
                Madelijne Kool
              </cite>
              <span className="h-px w-8 bg-[#F3D5DC]/55" aria-hidden="true" />
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Betrouwbare bronnen */}
      <section className="bg-[#F5EEF0] py-16 sm:py-20">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8">
          <h2 className="font-serif-display text-2xl sm:text-3xl font-medium text-[#3E0110] mb-3">{T.bronnenKop}</h2>
          <p className="text-sm text-[#5E454C] mb-8 max-w-2xl">{T.bronnenTekst}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {MEDICAL_SOURCES.map((src) => (
              <a
                key={src.name}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between rounded-xl border border-[#5B0117]/12 bg-white p-5 hover:border-[#8E1432] transition-colors"
              >
                <div>
                  <h3 className="font-semibold text-sm text-[#3E0110] mb-2">{src.name}</h3>
                  <p className="text-xs leading-relaxed text-[#5E454C]">{src.description}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#8E1432]">
                  <span>Bezoek website</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
