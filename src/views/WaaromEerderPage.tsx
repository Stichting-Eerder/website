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

interface WaaromEerderPageProps {
  onNavigate?: (page: PageRoute) => void;
}

export const WaaromEerderPage: React.FC<WaaromEerderPageProps> = ({ onNavigate = navigate }) => {
  const symptoms = [
    'Een aanhoudend opgeblazen gevoel of een zichtbaar opgezette buik',
    'Snel een vol gevoel hebben tijdens het eten of minder eetlust',
    'Aanhoudende pijn of druk in de onderbuik of het bekkengebied',
    'Vaker moeten plassen of plotselinge aandrang voelen',
    'Veranderd ontlastingspatroon (zoals verstopping) of onverklaarbare vermoeidheid',
  ];

  return (
    <div className="bg-[#FAF8F7]">
      {/* Page Header */}
      <section className="bg-[#F5EEF0] border-b border-[#5B0117]/10 py-16 sm:py-24">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8">
          <p className="text-sm font-semibold text-[#8E1432] mb-3">Waarom EERDER?</p>
          <h1 className="font-serif-display text-4xl sm:text-5xl font-medium tracking-tight text-[#3E0110] max-w-3xl text-balance leading-[1.08]">
            Waarom eerdere ontdekking van eierstokkanker zo dringend nodig is.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#4A2A33]">
            Eierstokkanker wordt vaak pas gevonden als de ziekte zich al heeft uitgebreid. Begrijpen
            waarom dat gebeurt, maakt direct duidelijk waarom onderzoek naar vroegere opsporing van
            levensbelang is.
          </p>
        </div>
      </section>

      {/* Doelstelling en algemeen nut (ANBI) */}
      <section className="py-16 sm:py-20 border-b border-[#5B0117]/10" aria-labelledby="doelstelling-kop">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8">
          <p className="text-sm font-semibold text-[#8E1432] mb-2">Doelstelling en algemeen nut</p>
          <h2 id="doelstelling-kop" className="font-serif-display text-3xl sm:text-4xl font-medium text-[#3E0110] mb-10 max-w-3xl text-balance">
            Waar Stichting Eerder voor staat
          </h2>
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
              <h2 className="font-serif-display text-2xl sm:text-3xl font-medium text-[#3E0110] mb-4">
                Wat is eierstokkanker?
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-[#4A2A33]">
                Bij eierstokkanker ontstaat een kwaadaardige tumor in één of beide eierstokken, of in
                het uiteinde van de eileider. In Nederland krijgen elk jaar ongeveer 1.400 vrouwen
                deze diagnose. De ziekte komt vooral voor bij vrouwen boven de vijftig jaar, maar kan
                ook jongere vrouwen treffen — onder meer bij een erfelijke aanleg zoals een
                BRCA1- of BRCA2-genmutatie.
              </p>
            </div>

            <div>
              <h2 className="font-serif-display text-2xl sm:text-3xl font-medium text-[#3E0110] mb-4">
                Waarom wordt eierstokkanker vaak laat ontdekt?
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-[#4A2A33] mb-4">
                De eierstokken liggen diep in het kleine bekken, waar veel ruimte is. Een beginnende
                tumor drukt daardoor lange tijd niet tegen andere organen en geeft in het begin
                meestal geen duidelijke pijnklachten.
              </p>
              <p className="text-base sm:text-lg leading-relaxed text-[#4A2A33]">
                Daar komt bij dat er in Nederland voor eierstokkanker{' '}
                <strong>geen bewezen effectief bevolkingsonderzoek</strong> bestaat, zoals we dat
                wel kennen bij borst-, darm- of baarmoederhalskanker. Bestaande testen, zoals een
                uitstrijkje, sporen eierstokkanker niet op.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure>
              <ResilientImage
                src={IMAGES.supportConversation}
                alt="Twee vrouwen voeren een aandachtig gesprek aan tafel"
                className="rounded-2xl"
              />
              <figcaption className="mt-3 font-serif-display italic text-sm text-[#5E454C]">
                Het herkennen van terugkerende buikklachten begint met betrouwbare informatie en een
                open gesprek met de huisarts.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Welke klachten kunnen voorkomen? */}
      <section className="bg-[#F5EEF0] py-16 sm:py-20 border-b border-[#5B0117]/10">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-[#8E1432] mb-2">Klachten herkennen</p>
            <h2 className="font-serif-display text-3xl font-medium text-[#3E0110] mb-4">
              Welke klachten kunnen voorkomen?
            </h2>
            <p className="text-base leading-relaxed text-[#4A2A33] mb-6">
              De eerste symptomen van eierstokkanker zijn vaak vaag en lijken op alledaagse
              darm- of blaasklachten. Meestal hebben deze klachten een onschuldige oorzaak. Toch is
              het belangrijk ze te herkennen wanneer ze nieuw zijn, vaker optreden en niet vanzelf
              verdwijnen.
            </p>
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
              <h3 className="font-serif-display text-xl font-medium text-[#5B0117] mb-3">
                Wanneer naar de huisarts?
              </h3>
              <p className="text-base leading-relaxed text-[#4A2A33] mb-4">
                Houden bovenstaande klachten — of een combinatie daarvan —{' '}
                <strong>langer dan 2 tot 3 weken</strong> aan en gaan ze niet vanzelf over? Neem
                dan contact op met je huisarts. Bij onverwacht vaginaal bloedverlies (na de
                overgang of tussentijds) wordt geadviseerd direct contact op te nemen.
              </p>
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

            {/* Clean Visual Infographic: Early vs Late */}
            <div className="rounded-2xl border border-[#5B0117]/12 bg-white p-7 sm:p-8">
              <p className="text-xs font-semibold text-[#8E1432] mb-2">
                Infographic · Stadium bij diagnose
              </p>
              <h3 className="font-serif-display text-xl font-medium text-[#3E0110] mb-4">
                Waarom een eerdere diagnose het verschil maakt
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-medium text-[#5E454C] mb-1.5">
                    <span>Ontdekking in een vroeg stadium (beperkt tot eierstokken)</span>
                    <span className="font-mono-tabular text-[#5B0117]">Betere behandelopties</span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-[#ECE0E3] overflow-hidden">
                    <div className="h-full w-4/5 rounded-full bg-[#A62444]" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-medium text-[#5E454C] mb-1.5">
                    <span>Huidige praktijk: vaker pas in gevorderd stadium (III / IV)</span>
                    <span className="font-mono-tabular text-[#3E0110]">Ingrijpender verloop</span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-[#ECE0E3] overflow-hidden">
                    <div className="h-full w-1/3 rounded-full bg-[#5B0117]" />
                  </div>
                </div>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[#5E454C]">
                Bronvermelding: volgens IKNL / Nederlandse Kankerregistratie liggen de
                overlevingskansen bij ontdekking in stadium I aanzienlijk hoger dan bij stadium III
                of IV. Raadpleeg{' '}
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
            </div>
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
            <blockquote className="font-serif-display italic font-normal text-balance text-2xl sm:text-3xl lg:text-[2.25rem] leading-[1.34] text-[#FAF8F7]">
              Als ik eerder had geweten wat die vage buikpijn was, had ik een veel grotere kans
              gehad om te overleven.
            </blockquote>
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

      {/* Waarom is eerdere diagnose belangrijk & Waarom onderzoek nodig */}
      <section className="py-16 sm:py-20 border-b border-[#5B0117]/10">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="rounded-2xl border border-[#5B0117]/12 bg-white p-8">
            <h2 className="font-serif-display text-2xl font-medium text-[#3E0110] mb-4">
              Waarom is een eerdere diagnose belangrijk?
            </h2>
            <p className="text-base leading-relaxed text-[#4A2A33]">
              Wanneer eierstokkanker wordt vastgesteld terwijl de tumor nog niet is uitgezaaid naar
              de buikholte of elders in het lichaam, is een gerichte operatie vaak beter mogelijk en
              is de kans op langdurige overleving aanzienlijk groter. Bij ontdekking in een laat
              stadium is de behandeling zwaarder en is de kans op terugkeer van de ziekte veel
              groter.
            </p>
          </div>
          <div className="rounded-2xl border border-[#5B0117]/12 bg-white p-8">
            <h2 className="font-serif-display text-2xl font-medium text-[#3E0110] mb-4">
              Waarom is onderzoek nodig?
            </h2>
            <p className="text-base leading-relaxed text-[#4A2A33] mb-6">
              De huidige opsporingsmogelijkheden — zoals een bloedtest naar het eiwit CA-125 of een
              inwendige echo — zijn als algemene screening helaas nog niet betrouwbaar genoeg om
              eierstokkanker betrouwbaar en vroeg bij grote groepen vrouwen te vinden. Daarom is
              nieuw wetenschappelijk onderzoek onmisbaar.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('onderzoek')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#5B0117] hover:text-[#8E1432]"
            >
              <span>Bekijk de onderzoeksthema’s van Stichting EERDER</span>
            </button>
          </div>
        </div>
      </section>

      {/* Betrouwbare bronnen */}
      <section className="bg-[#F5EEF0] py-16 sm:py-20">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8">
          <h2 className="font-serif-display text-2xl sm:text-3xl font-medium text-[#3E0110] mb-3">
            Betrouwbare medische bronnen en organisaties
          </h2>
          <p className="text-sm text-[#5E454C] mb-8 max-w-2xl">
            Stichting EERDER baseert zich uitsluitend op controleerbare informatie van erkende
            Nederlandse medische en patiëntenorganisaties.
          </p>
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
