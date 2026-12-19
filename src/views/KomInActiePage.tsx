import { navigate } from '../lib/navigate';
import React from 'react';
import {
  type ActionSubTab,
  IMAGES,
  type PageRoute,
  PLANNING,
} from '../data/eerderData';
import { ResilientImage, ShareBar } from '../components/ReusableCards';
import T from '../content/kom-in-actie.json';

interface KomInActiePageProps {
  activeTab?: ActionSubTab;
  onTabChange?: (tab: ActionSubTab) => void;
  onNavigate?: (page: PageRoute) => void;
}

export const KomInActiePage: React.FC<KomInActiePageProps> = ({
  activeTab: _activeTab,
  onTabChange: _onTabChange,
  onNavigate = navigate,
}) => {
  return (
    <div className="bg-[#FAF8F7]">
      {/* Page Header */}
      <section className="kop-levendig border-b border-[#5B0117]/10 py-16 sm:py-24">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8">
          <p className="text-sm font-semibold text-[#8E1432] mb-3">
            Kom in actie
          </p>
          <h1 className="font-serif-display text-4xl sm:text-5xl font-medium tracking-tight text-[#3E0110] max-w-3xl text-balance leading-[1.08]">{T.kopTitel}</h1>
          <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#4A2A33]">{T.kopTekst}</p>
        </div>
      </section>

      {/* Werkzaamheden en planning */}
      <section className="bg-white py-16 sm:py-24 border-b border-[#5B0117]/10" aria-labelledby="planning-kop">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-sm font-semibold text-[#8E1432]">Werkzaamheden en planning</p>
            <h2 id="planning-kop" className="font-serif-display text-3xl sm:text-4xl font-medium text-[#3E0110] text-balance leading-[1.14]">{T.planningKop}</h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#4A2A33]">{PLANNING.intro}</p>
          </div>
          <div className="lg:col-span-6">
            <ol className="divide-y divide-[#5B0117]/12 border-y border-[#5B0117]/12">
              {PLANNING.doelen.map((doel, i) => (
                <li key={i} className="flex gap-5 py-5">
                  <span className="font-mono-tabular text-sm font-semibold text-[#8E1432] pt-1">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-base sm:text-lg leading-relaxed text-[#3E0110]">{doel}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#4A2A33]">{PLANNING.slot}</p>
            <p className="mt-4 rounded-2xl bg-[#F5EEF0] p-5 text-base leading-relaxed text-[#3E0110]">
              {PLANNING.onderzoek}
            </p>
          </div>
        </div>
      </section>

      {/* Main Creative 'In ontwikkeling' Showcase + Contact CTA */}
      <section className="py-16 sm:py-24 border-b border-[#5B0117]/10">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left editorial column */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <p className="font-mono-tabular text-xs font-medium uppercase tracking-wider text-[#8E1432]">
                Actiemogelijkheden · In voorbereiding
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-medium text-[#3E0110] text-balance leading-[1.14]">{T.actiesKop}</h2>
              <p className="text-base sm:text-lg leading-relaxed text-[#4A2A33]">{T.actiesTekst1}</p>
              <p className="text-base leading-relaxed text-[#5E454C]">{T.actiesTekst2}</p>
            </div>

            {/* Three open inspiration directions */}
            <div className="border-t border-[#5B0117]/12 pt-7">
              <p className="text-sm font-semibold text-[#3E0110] mb-5">{T.ideeenKop}</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="rounded-2xl border border-[#5B0117]/12 bg-white p-5">
                  <p className="font-mono-tabular text-xs font-semibold text-[#8E1432] mb-2">01.</p>
                  <h3 className="font-serif-display text-lg font-medium text-[#3E0110] mb-1.5">{T.idee1Titel}</h3>
                  <p className="text-sm leading-relaxed text-[#5E454C]">{T.idee1Tekst}</p>
                </div>

                <div className="rounded-2xl border border-[#5B0117]/12 bg-white p-5">
                  <p className="font-mono-tabular text-xs font-semibold text-[#8E1432] mb-2">02.</p>
                  <h3 className="font-serif-display text-lg font-medium text-[#3E0110] mb-1.5">{T.idee2Titel}</h3>
                  <p className="text-sm leading-relaxed text-[#5E454C]">{T.idee2Tekst}</p>
                </div>

                <div className="rounded-2xl border border-[#5B0117]/12 bg-white p-5">
                  <p className="font-mono-tabular text-xs font-semibold text-[#8E1432] mb-2">03.</p>
                  <h3 className="font-serif-display text-lg font-medium text-[#3E0110] mb-1.5">{T.idee3Titel}</h3>
                  <p className="text-sm leading-relaxed text-[#5E454C]">{T.idee3Tekst}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#5B0117] px-7 py-3.5 text-sm font-semibold text-[#FAF8F7] hover:bg-[#730621] transition-colors min-h-[46px] shadow-sm"
              >
                <span>Deel jouw actie-idee via Contact</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('doneer')}
                className="inline-flex items-center gap-2 rounded-full border border-[#5B0117]/25 bg-white px-6 py-3.5 text-sm font-semibold text-[#3E0110] hover:bg-[#F5EEF0] transition-colors min-h-[46px]"
              >
                <span>Direct doneren</span>
              </button>
            </div>
          </div>

          {/* Right featured invite card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="overflow-hidden rounded-3xl bg-[#5B0117] text-[#FAF8F7] shadow-sm">
              <div className="relative">
                <ResilientImage
                  src={IMAGES.communityWalk}
                  alt="Vier lachende vrouwen op het strand bij zonsondergang, die met hun handen een hart vormen"
                  aspectClass="aspect-[16/10]"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(62,1,16,0) 50%, rgba(91,1,23,0.85) 100%)',
                  }}
                />
                <p className="absolute bottom-4 left-6 right-6 text-xs font-semibold text-[#F3D5DC]">
                  Open uitnodiging · Meedenken &amp; acties opzetten
                </p>
              </div>

              <div className="p-7 sm:p-8 space-y-5">
                <h3 className="font-serif-display text-2xl sm:text-3xl font-medium leading-snug">{T.uitnodigingKop}</h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#F2DEE2]">{T.uitnodigingTekst}</p>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#F3D5DC] px-6 py-3.5 text-sm font-semibold text-[#3E0110] hover:bg-[#F9E8EC] transition-colors min-h-[46px]"
                >
                  <span>Ga naar Contact &amp; deel je idee</span>
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-[#5B0117]/12 bg-white p-6 space-y-3">
              <p className="text-sm font-semibold text-[#3E0110]">{T.delenKop}</p>
              <p className="text-xs leading-relaxed text-[#5E454C]">{T.delenTekst}</p>
              <ShareBar title="Kom in actie voor Stichting Eerder" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
