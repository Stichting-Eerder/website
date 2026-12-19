import { navigate } from '../lib/navigate';
import React from 'react';
import {
  IMAGES,
  type PageRoute,
  SITE_META,
  TEAM_SLOTS,
} from '../data/eerderData';
import { TeamMemberCard } from '../components/ReusableCards';
import T from '../content/over-ons.json';
import { Rijk } from '../components/Rijk';

interface OverOnsPageProps {
  onNavigate?: (page: PageRoute) => void;
}

export const OverOnsPage: React.FC<OverOnsPageProps> = ({ onNavigate = navigate }) => {
  return (
    <div className="bg-[#FAF8F7]">
      <section className="kop-levendig border-b border-[#5B0117]/10 py-16 sm:py-24">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8">
          <p className="text-sm font-semibold text-[#8E1432] mb-3">Over ons</p>
          <h1 className="font-serif-display text-4xl sm:text-5xl font-medium tracking-tight text-[#3E0110] max-w-3xl text-balance leading-[1.08]">{T.kopTitel}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#4A2A33]">{T.kopTekst}</p>
        </div>
      </section>

      {/* Ons ontstaan: van Het Ei van Kool naar Stichting Eerder */}
      <section className="py-16 sm:py-20 border-b border-[#5B0117]/10">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#5B0117]/12 bg-white shadow-sm">
              <img
                src={IMAGES.founderStory}
                alt="Het persoonlijke verhaal achter Stichting Eerder: portret van de oprichter vóór en tijdens de behandeling"
                className="block w-full h-auto object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-sm font-semibold text-[#8E1432]">Het persoonlijke verhaal van de oprichter</p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-medium text-[#3E0110]">{T.verhaalKop}</h2>
            <div className="space-y-4 text-base sm:text-lg leading-relaxed text-[#4A2A33]">
              <p className="dropcap">{T.verhaal1}</p>
              <p>{T.verhaal2}</p>
              <blockquote className="rounded-xl border-l-4 border-[#5B0117] bg-[#F5EEF0] px-5 py-4 text-base sm:text-lg text-[#3E0110]">{T.verhaalCitaat}</blockquote>
              <p className="text-sm text-[#5E454C]"><Rijk tekst={T.verhaalSlot} /></p>
            </div>

            {/* Missie & Visie */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4">
              <div className="rounded-2xl border border-[#5B0117]/12 bg-white p-6">
                <p className="text-xs font-semibold text-[#8E1432] mb-2">Onze missie</p>
                <p className="text-base font-medium leading-relaxed text-[#3E0110]">{T.missie}</p>
              </div>
              <div className="rounded-2xl border border-[#5B0117]/12 bg-white p-6">
                <p className="text-xs font-semibold text-[#8E1432] mb-2">Onze visie</p>
                <p className="text-base font-medium leading-relaxed text-[#3E0110]">{T.visie}</p>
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

      {/* Transparantie */}
      <section className="bg-[#F5EEF0] py-16 sm:py-20">
        <div className="mx-auto max-w-[920px] px-4 sm:px-8">
          <p className="text-sm font-semibold text-[#8E1432] mb-2">Transparantie</p>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-medium text-[#3E0110] mb-4">{T.transparantieKop}</h2>
          <p className="text-base text-[#5E454C] mb-8">{T.transparantieTekst}</p>

          <dl className="rounded-2xl border border-[#5B0117]/12 bg-white divide-y divide-[#5B0117]/10 px-6 sm:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-2 py-4 text-sm">
              <dt className="font-medium text-[#5E454C]">Naam stichting</dt>
              <dd className="font-semibold text-[#3E0110]">{SITE_META.foundationName}</dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-2 py-4 text-sm">
              <dt className="font-medium text-[#5E454C]">KvK-nummer</dt>
              <dd className="font-mono-tabular text-[#3E0110]">{SITE_META.kvkPlaceholder.replace(/^KvK /, '')}</dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-2 py-4 text-sm">
              <dt className="font-medium text-[#5E454C]">ANBI-status</dt>
              <dd className="text-[#3E0110]">{SITE_META.anbiStatus}</dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-2 py-4 text-sm">
              <dt className="font-medium text-[#5E454C]">RSIN</dt>
              <dd className="font-mono-tabular text-[#3E0110]">{SITE_META.rsinPlaceholder.replace(/^RSIN /, '')}</dd>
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
