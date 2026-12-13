import { navigate } from '../lib/navigate';
import React from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import {
  type ActionSubTab,
  FAQ_ITEMS,
  HOME_FACTS,
  IMAGES,
  type PageRoute,
} from '../data/eerderData';
import { FogHero } from '../components/FogHero';
import { FaqAccordion } from '../components/ReusableCards';

interface HomePageProps {
  onNavigate?: (page: PageRoute, actionTab?: ActionSubTab) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate = navigate }) => {
  const scrollToFacts = () => {
    const el = document.getElementById('de-feiten');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* Onderdeel 1 – Hero / openingsscherm */}
      <FogHero onNavigate={onNavigate} onScrollToFacts={scrollToFacts} />

      {/* Onderdeel 2 – De feiten */}
      <section id="de-feiten" className="bg-[#FAF8F7] py-20 sm:py-24 border-b border-[#5B0117]/10">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-semibold text-[#8E1432] mb-2">De feiten</p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-medium tracking-tight text-[#3E0110] text-balance">
              Waarom we niet kunnen blijven wachten op duidelijke klachten.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {HOME_FACTS.map((fact, index) => (
              <article
                key={fact.id}
                className="flex flex-col justify-between rounded-2xl border border-[#5B0117]/12 bg-white p-7"
              >
                <div>
                  <p className="font-mono-tabular text-xs font-medium text-[#8E1432] mb-3">
                    Feit {index + 1}
                  </p>
                  <h3 className="font-serif-display text-2xl font-medium text-[#3E0110] mb-3 leading-snug">
                    {fact.headline}
                  </h3>
                  <p className="text-base leading-relaxed text-[#5E454C]">{fact.summary}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#5B0117]/10">
                  <a
                    href={fact.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5E454C] hover:text-[#5B0117] underline underline-offset-4"
                  >
                    <span>{fact.sourceLabel}</span>
                    <ExternalLink className="h-3 w-3 shrink-0" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Onderdeel 3 – Waarom EERDER? */}
      <section className="bg-[#F5EEF0] py-20 sm:py-24 border-b border-[#5B0117]/10">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-sm font-semibold text-[#8E1432]">Waarom EERDER?</p>
              <h2 className="font-serif-display text-3xl sm:text-5xl font-medium tracking-tight text-[#3E0110] text-balance leading-[1.1]">
                De toekomst van eierstokkanker begint bij eerdere ontdekking.
              </h2>
              <div className="space-y-4 text-base sm:text-lg leading-relaxed text-[#4A2A33] max-w-2xl pt-2">
                <p>
                  Bij veel vormen van kanker zijn er mogelijkheden om de ziekte vroeg op te sporen.
                  Voor eierstokkanker bestaat nog geen bewezen effectieve bevolkingsscreening.
                </p>
                <p className="font-semibold text-[#3E0110]">Dat moet anders.</p>
                <p>
                  Stichting EERDER wil wetenschappelijk onderzoek stimuleren en financieren dat
                  helpt om eierstokkanker in een vroeger stadium te ontdekken. Niet wachten tot
                  symptomen duidelijk worden, maar onderzoeken of we de ziekte eerder kunnen
                  herkennen.
                </p>
              </div>
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => onNavigate('waarom-eerder')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#5B0117] px-6 py-3.5 text-sm font-semibold text-[#FAF8F7] hover:bg-[#730621] transition-colors min-h-[46px]"
                >
                  <span>MEER OVER ONZE MISSIE</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#5B0117]/12 bg-white p-7 sm:p-8 space-y-5">
                <p className="text-xs font-medium text-[#8E1432]">Het verschil in perspectief</p>
                <div className="space-y-4">
                  <div className="rounded-xl bg-[#FAF8F7] p-4 border border-[#5B0117]/10">
                    <p className="text-xs font-medium text-[#5E454C] mb-1">Huidige praktijk</p>
                    <p className="text-sm font-semibold text-[#3E0110]">
                      Vage klachten en geen algemene screening leiden vaak tot ontdekking in een
                      vergevorderd stadium.
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#F5E9EC] p-4 border border-[#8E1432]/25">
                    <p className="text-xs font-medium text-[#730621] mb-1">Ambitie van EERDER</p>
                    <p className="text-sm font-semibold text-[#3E0110]">
                      Gericht investeren in betrouwbare vroegdetectie, biomarkers en kennis zodat
                      onderzoek naar eerdere herkenning vooruit kan.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Onderdeel 4 – Hoe wij helpen */}
      <section className="bg-[#FAF8F7] py-20 sm:py-24 border-b border-[#5B0117]/10">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-sm font-semibold text-[#8E1432] mb-2">Hoe wij helpen</p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-medium tracking-tight text-[#3E0110]">
              Wat doet Stichting EERDER?
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 border-t border-[#5B0117]/12 pt-10">
            <div>
              <p className="font-mono-tabular text-sm font-semibold text-[#8E1432] mb-3">01.</p>
              <h3 className="font-serif-display text-2xl font-medium text-[#3E0110] mb-3">
                Onderzoek mogelijk maken
              </h3>
              <p className="text-base leading-relaxed text-[#5E454C]">
                We zamelen geld in voor veelbelovend wetenschappelijk onderzoek naar eerdere
                opsporing van eierstokkanker.
              </p>
            </div>
            <div>
              <p className="font-mono-tabular text-sm font-semibold text-[#8E1432] mb-3">02.</p>
              <h3 className="font-serif-display text-2xl font-medium text-[#3E0110] mb-3">
                Bewustwording vergroten
              </h3>
              <p className="text-base leading-relaxed text-[#5E454C]">
                We maken duidelijk waarom eerdere ontdekking zo belangrijk is en helpen betrouwbare
                informatie over de ziekte onder de aandacht te brengen.
              </p>
            </div>
            <div>
              <p className="font-mono-tabular text-sm font-semibold text-[#8E1432] mb-3">03.</p>
              <h3 className="font-serif-display text-2xl font-medium text-[#3E0110] mb-3">
                Mensen in beweging brengen
              </h3>
              <p className="text-base leading-relaxed text-[#5E454C]">
                We organiseren verrassende en verbindende acties waarbij particulieren, bedrijven,
                kunstenaars en verenigingen samen geld inzamelen voor onderzoek.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Onderdeel 5 – Kom in actie */}
      <section className="bg-[#F5EEF0] py-20 sm:py-24 border-b border-[#5B0117]/10">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#8E1432] mb-2">
                Kom in actie · In ontwikkeling
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-medium tracking-tight text-[#3E0110] mb-4">
                Samen maken we EERDER mogelijk.
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-[#4A2A33]">
                Stichting EERDER is op dit moment hard bezig met het opzetten van acties om
                aandacht te wekken en geld op te halen voor onderzoek naar eerdere opsporing van
                eierstokkanker.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('kom-in-actie', 'overzicht')}
              className="inline-flex items-center gap-2 rounded-full border border-[#5B0117]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[#3E0110] hover:bg-[#ECE0E3] min-h-[44px]"
            >
              <span>Naar Kom in actie</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Creatieve 'in ontwikkeling' uitnodiging + knop naar Contact */}
          <div className="rounded-3xl bg-[#5B0117] text-[#FAF8F7] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F3D5DC]">
                Actiemogelijkheden · In ontwikkeling
              </p>
              <h3 className="font-serif-display text-2xl sm:text-3xl font-medium leading-snug">
                Onze eerste acties zijn in de maak — heb jij al een goed idee?
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#F2DEE2] max-w-2xl">
                Zodra de eerste campagnes en actiemogelijkheden klaar zijn om te starten, vind je ze
                hier terug. Heb je nu al een mooi idee om zelf of met een team in actie te komen?
                Deel het met ons via de contactpagina, dan denken we graag met je mee.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-end gap-3">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#F3D5DC] px-7 py-3.5 text-sm font-semibold text-[#3E0110] hover:bg-[#F9E8EC] transition-colors min-h-[46px]"
              >
                <span>Deel jouw actie-idee via Contact</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('kom-in-actie', 'overzicht')}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-medium text-[#FAF8F7] hover:bg-white/10 transition-colors min-h-[44px]"
              >
                <span>Lees meer over Kom in actie</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Onderdeel 6 – Het persoonlijke verhaal */}
      <section className="bg-[#FAF8F7] py-20 sm:py-24 border-b border-[#5B0117]/10">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8">
          <div className="max-w-3xl mb-10 sm:mb-12">
            <h2 className="font-serif-display text-3xl sm:text-5xl font-medium tracking-tight text-[#3E0110] text-balance leading-[1.1]">
              Het persoonlijke verhaal
            </h2>
            <p className="mt-2.5 font-serif-display text-xl sm:text-2xl font-medium text-[#8E1432]">
              Het ontstaan van Stichting EERDER
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#5B0117]/12 bg-white shadow-sm">
                <img
                  src={IMAGES.founderStory}
                  alt="Het persoonlijke verhaal achter Stichting EERDER: portret van de oprichter vóór en tijdens de behandeling"
                  className="block w-full h-auto object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="space-y-4 text-base leading-relaxed text-[#4A2A33]">
                <p className="dropcap">
                  Ik ben Madelijne Kool. Begin 2026 ging ik naar de huisarts met vage
                  buikpijnklachten, maar na een controle in het ziekenhuis was er niets waar ik mij
                  zorgen over hoefde te maken. Drie maanden later, tijdens mijn vakantie, kreeg ik
                  last van mijn buik en uiteindelijk ook mijn longen. Totaal onverwacht kreeg ik de
                  diagnose uitgezaaide eierstokkanker. De ziekte was al vergevorderd met een erg
                  slechte prognose.
                </p>
                <p>
                  Mijn arts vertelde dat dit helaas typisch is voor deze kanker. Bij drie van de vier
                  vrouwen wordt eierstokkanker pas in een laat stadium met uitzaaiingen ontdekt.
                  Vandaar de bijnaam ‘sluipmoordenaar’ — een ziekte waarvan de overlevingskans in de
                  afgelopen 20 jaar niet of nauwelijks is verbeterd.
                </p>
                <blockquote className="py-3.5 border-y border-[#5B0117]/15 font-serif-display italic text-xl sm:text-2xl text-[#3E0110]">
                  “Als je deze kanker eerder zou ontdekken, dan is je overlevingskans veel groter…
                  wisten we maar hoe we het eerder zouden kunnen ontdekken?”
                </blockquote>
                <p>
                  Ik wil helpen voorkomen dat anderen pas ontdekken wat er aan de hand is als het te
                  laat is. Daarom heb ik Stichting EERDER opgericht: om onderzoek naar eerdere
                  opsporing mogelijk te maken. Niet alleen voor mijn vier dochters, maar voor alle
                  dochters, zussen en moeders.
                </p>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('over-ons')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#5B0117] px-6 py-3.5 text-sm font-semibold text-[#FAF8F7] hover:bg-[#730621] transition-colors min-h-[46px]"
                >
                  <span>LEES ONS VERHAAL</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Onderdeel 7 – Steun het onderzoek */}
      <section className="bg-[#5B0117] text-[#FAF8F7] py-20 sm:py-24">
        <div className="mx-auto max-w-[920px] px-4 sm:px-8 text-center">
          <p className="text-sm font-semibold text-[#F3D5DC] mb-3">Steun het onderzoek</p>
          <h2 className="font-serif-display text-3xl sm:text-5xl font-medium tracking-tight text-balance leading-[1.1] mb-6">
            Help mee om eierstokkanker EERDER te ontdekken.
          </h2>
          <p className="mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-[#F2DEE2] mb-9">
            Met jouw steun willen we onderzoek mogelijk maken dat kan bijdragen aan nieuwe manieren
            om eierstokkanker eerder op te sporen. Iedere bijdrage brengt ons dichter bij dat doel.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('doneer')}
              className="inline-flex items-center gap-2 rounded-full bg-[#F3D5DC] px-8 py-4 text-base font-semibold text-[#3E0110] hover:bg-[#F9E8EC] transition-colors min-h-[50px]"
            >
              <span>DONEER NU</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('onderzoek')}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-4 text-base font-medium text-[#FAF8F7] hover:bg-white/10 transition-colors min-h-[50px]"
            >
              <span>Bekijk onderzoeksthema’s</span>
            </button>
          </div>
        </div>
      </section>

      {/* Veelgestelde vragen preview */}
      <section className="bg-[#FAF8F7] py-20 sm:py-24 border-t border-[#5B0117]/10">
        <div className="mx-auto max-w-[920px] px-4 sm:px-8">
          <div className="mb-10">
            <p className="text-sm font-semibold text-[#8E1432] mb-2">Veelgestelde vragen</p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-medium text-[#3E0110]">
              Heldere antwoorden over Stichting EERDER
            </h2>
          </div>
          <FaqAccordion items={FAQ_ITEMS} />
        </div>
      </section>
    </div>
  );
};
