import { navigate } from '../lib/navigate';
import React from 'react';
import {
  IMAGES,
  type PageRoute,
  SITE_META,
  TEAM_SLOTS,
} from '../data/eerderData';
import { TeamMemberCard } from '../components/ReusableCards';

interface OverOnsPageProps {
  onNavigate?: (page: PageRoute) => void;
}

export const OverOnsPage: React.FC<OverOnsPageProps> = ({ onNavigate = navigate }) => {
  return (
    <div className="bg-[#FAF8F7]">
      <section className="bg-[#F5EEF0] border-b border-[#5B0117]/10 py-16 sm:py-24">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8">
          <p className="text-sm font-semibold text-[#8E1432] mb-3">Over ons</p>
          <h1 className="font-serif-display text-4xl sm:text-5xl font-medium tracking-tight text-[#3E0110] max-w-3xl text-balance leading-[1.08]">
            Achter EERDER staan mensen die iets willen veranderen.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#4A2A33]">
            Stichting EERDER is ontstaan vanuit de overtuiging dat we ons niet mogen neerleggen bij
            het feit dat eierstokkanker zo vaak te laat wordt ontdekt.
          </p>
        </div>
      </section>

      {/* Ons ontstaan: van Het Ei van Kool naar Stichting EERDER */}
      <section className="py-16 sm:py-20 border-b border-[#5B0117]/10">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#5B0117]/12 bg-white shadow-sm">
              <img
                src={IMAGES.founderStory}
                alt="Het persoonlijke verhaal achter Stichting EERDER: portret van de oprichter vóór en tijdens de behandeling"
                className="block w-full h-auto object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-sm font-semibold text-[#8E1432]">Het persoonlijke verhaal van de oprichter</p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-medium text-[#3E0110]">
              Madelijne Kool: van “Het Ei van Kool” naar Stichting EERDER
            </h2>
            <div className="space-y-4 text-base sm:text-lg leading-relaxed text-[#4A2A33]">
              <p className="dropcap">
                Ik ben Madelijne Kool. Begin 2026 ging ik naar de huisarts met vage buikpijnklachten,
                maar na een controle in het ziekenhuis was er niets waar ik mij zorgen over hoefde te
                maken. Drie maanden later, tijdens mijn vakantie, kreeg ik last van mijn buik en
                uiteindelijk ook mijn longen. Totaal onverwacht kreeg ik de diagnose uitgezaaide
                eierstokkanker. De ziekte was al vergevorderd met een erg slechte prognose.
              </p>
              <p>
                Mijn arts vertelde dat dit helaas typisch is voor deze kanker. Bij drie van de vier
                vrouwen wordt eierstokkanker pas in een laat stadium met uitzaaiingen ontdekt. Vandaar
                de bijnaam ‘sluipmoordenaar’. Een sluipmoordenaar waarvan de overlevingskans in de
                afgelopen 20 jaar niet of nauwelijks is verbeterd. Als je deze kanker eerder zou
                ontdekken dan is je overlevingskans veel groter… wisten we maar hoe we het eerder
                zouden kunnen ontdekken?
              </p>
              <blockquote className="rounded-xl border-l-4 border-[#5B0117] bg-[#F5EEF0] px-5 py-4 text-base sm:text-lg text-[#3E0110]">
                “Ik wil helpen voorkomen dat anderen pas ontdekken wat er aan de hand is als het te
                laat is. Daarom heb ik Stichting EERDER opgericht: om onderzoek naar eerdere opsporing
                mogelijk te maken. Niet alleen voor mijn vier dochters, maar voor alle dochters,
                zussen en moeders.”
              </blockquote>
              <p className="text-sm text-[#5E454C]">
                Vanuit het oorspronkelijke persoonlijke initiatief{' '}
                <strong className="text-[#3E0110]">“Het Ei van Kool”</strong> kreeg deze missie
                vorm als zelfstandige stichting met één helder doel: wetenschappelijk onderzoek naar
                eerdere ontdekking van eierstokkanker stimuleren en financieren.
              </p>
            </div>

            {/* Missie & Visie */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4">
              <div className="rounded-2xl border border-[#5B0117]/12 bg-white p-6">
                <p className="text-xs font-semibold text-[#8E1432] mb-2">Onze missie</p>
                <p className="text-base font-medium leading-relaxed text-[#3E0110]">
                  Wij willen bijdragen aan eerdere ontdekking van eierstokkanker door
                  wetenschappelijk onderzoek mogelijk te maken.
                </p>
              </div>
              <div className="rounded-2xl border border-[#5B0117]/12 bg-white p-6">
                <p className="text-xs font-semibold text-[#8E1432] mb-2">Onze visie</p>
                <p className="text-base font-medium leading-relaxed text-[#3E0110]">
                  Een toekomst waarin eierstokkanker vaker wordt ontdekt voordat de ziekte
                  vergevorderd is.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ons team – Bestuur */}
      <section className="bg-[#F5EEF0] py-16 sm:py-20 border-b border-[#5B0117]/10">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-semibold text-[#8E1432] mb-2">Ons team</p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-medium text-[#3E0110]">
              Bestuur
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {TEAM_SLOTS.map((member) => (
              <TeamMemberCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* Samenwerking & Onze partners */}
      <section className="py-16 sm:py-20 border-b border-[#5B0117]/10">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-[#8E1432] mb-2">
                Samenwerking · In voorbereiding
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-medium text-[#3E0110] leading-tight">
                Onze partners
              </h2>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-[#5B0117]/12 bg-white p-7 sm:p-9 space-y-5">
              <p className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[#8E1432]">
                In voorbereiding
              </p>
              <p className="text-base sm:text-lg leading-relaxed text-[#4A2A33]">
                Onze partnerschappen en samenwerkingen zijn op dit moment nog in voorbereiding.
                Stichting EERDER richt zich bewust op feiten en professionele samenwerkingen die een
                serieuze en aantoonbare bijdrage kunnen leveren aan het verbeteren van de
                vooruitzichten en vroegere opsporing van eierstokkanker.
              </p>
              <p className="text-sm leading-relaxed text-[#5E454C]">
                Zodra samenwerkingen met onderzoeksinstellingen, medische professionals en partners
                definitief zijn vastgelegd, worden deze hier openbaar en transparant gepubliceerd.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 rounded-full border border-[#5B0117]/25 bg-[#FAF8F7] px-6 py-3 text-sm font-semibold text-[#3E0110] hover:bg-[#F5EEF0] transition-colors min-h-[44px]"
                >
                  <span>Samenwerken met Stichting EERDER</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transparantie */}
      <section className="bg-[#F5EEF0] py-16 sm:py-20">
        <div className="mx-auto max-w-[920px] px-4 sm:px-8">
          <p className="text-sm font-semibold text-[#8E1432] mb-2">Transparantie</p>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-medium text-[#3E0110] mb-4">
            Bestuur, statuten, beleidsplan en financiële verantwoording
          </h2>
          <p className="text-base text-[#5E454C] mb-8">
            Betrouwbaarheid staat voorop. Alle officiële registraties en documenten worden hier
            geplaatst zodra beschikbaar.
          </p>

          <dl className="rounded-2xl border border-[#5B0117]/12 bg-white divide-y divide-[#5B0117]/10 px-6 sm:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-2 py-4 text-sm">
              <dt className="font-medium text-[#5E454C]">Naam stichting</dt>
              <dd className="font-semibold text-[#3E0110]">{SITE_META.foundationName}</dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-2 py-4 text-sm">
              <dt className="font-medium text-[#5E454C]">KvK-nummer</dt>
              <dd className="font-mono-tabular text-[#3E0110]">{SITE_META.kvkPlaceholder}</dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-2 py-4 text-sm">
              <dt className="font-medium text-[#5E454C]">ANBI-status / RSIN</dt>
              <dd className="font-mono-tabular text-[#3E0110]">{SITE_META.rsinPlaceholder}</dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-2 py-4 text-sm">
              <dt className="font-medium text-[#5E454C]">Statuten</dt>
              <dd className="text-[#3E0110]">{SITE_META.statutesPlaceholder}</dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-2 py-4 text-sm">
              <dt className="font-medium text-[#5E454C]">Beleidsplan</dt>
              <dd className="text-[#3E0110]">
                {SITE_META.policyPlanPlaceholder.startsWith('/') ? (
                  <a
                    href={SITE_META.policyPlanPlaceholder}
                    className="font-semibold text-[#5B0117] underline underline-offset-4"
                  >
                    Beleidsplan 2026–2029 (PDF)
                  </a>
                ) : (
                  SITE_META.policyPlanPlaceholder
                )}
              </dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-2 py-4 text-sm">
              <dt className="font-medium text-[#5E454C]">Financiële verantwoording</dt>
              <dd className="text-[#3E0110]">{SITE_META.annualReportPlaceholder}</dd>
            </div>
          </dl>
        </div>
      </section>
    </div>
  );
};
