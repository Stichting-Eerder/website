import { navigate } from '../lib/navigate';
import React from 'react';
import {
  IMAGES,
  type PageRoute,
  RESEARCH_PROJECTS,
  RESEARCH_THEMES,
} from '../data/eerderData';
import { ResearchProjectCard, ResilientImage } from '../components/ReusableCards';

interface OnderzoekPageProps {
  onNavigate?: (page: PageRoute) => void;
  /** true als dit deel onderaan de pagina Waarom EERDER? staat. */
  embedded?: boolean;
}

export const OnderzoekPage: React.FC<OnderzoekPageProps> = ({ onNavigate = navigate, embedded = false }) => {
  const Kop = embedded ? 'h2' : 'h1';
  return (
    <div className="bg-[#FAF8F7]" id={embedded ? 'onderzoek' : undefined}>
      <section
        className={`${embedded ? 'bg-[#FAF8F7] border-t' : 'bg-[#F5EEF0]'} border-b border-[#5B0117]/10 py-16 sm:py-24 scroll-mt-24`}
      >
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#8E1432] mb-3">Wetenschappelijk onderzoek</p>
            <Kop className="font-serif-display text-4xl sm:text-5xl font-medium tracking-tight text-[#3E0110] text-balance leading-[1.08]">
              Onderzoek vandaag. EERDER ontdekken morgen.
            </Kop>
            <p className="mt-6 text-lg leading-relaxed text-[#4A2A33] max-w-2xl">
              Voor echte vooruitgang bij eierstokkanker is gericht wetenschappelijk onderzoek nodig.
              Alleen door te investeren in betere diagnostiek en kennis over het ontstaan van de
              ziekte, kunnen we toe werken naar methoden die eierstokkanker in een vroeger stadium
              zichtbaar maken.
            </p>
          </div>
          <div className="lg:col-span-5">
            <figure>
              <ResilientImage
                src={IMAGES.arts}
                alt="Dr. Mignon van Gent"
                aspectClass="aspect-[4/5]"
                className="rounded-[2rem]"
              />
              <figcaption className="mt-4 text-sm text-[#4A2A33]">
                <blockquote className="mb-4 border-l-4 border-[#670626] pl-4 font-serif-display text-lg italic leading-snug text-[#3E0110]">
                  “Het is van levensbelang om het in een vroeg stadium te ontdekken zodat we meer kans
                  maken eierstokkanker te genezen.”
                </blockquote>
                <span className="font-semibold text-[#3E0110]">dr. Mignon van Gent</span>
                <span className="block text-xs text-[#5E454C]">Fotograaf: Laura Ponchel</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Onderzoeksthema's */}
      <section className="py-16 sm:py-20 border-b border-[#5B0117]/10">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-semibold text-[#8E1432] mb-2">Aandachtsgebieden</p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-medium text-[#3E0110] mb-3">
              Onderzoeksthema’s waarop Stichting EERDER zich richt
            </h2>
            <p className="text-base text-[#5E454C] leading-relaxed">
              Wij richten onze fondsenwerving op wetenschappelijk onderzoek binnen vier samenhangende
              thema’s rond vroege ontdekking.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {RESEARCH_THEMES.map((theme) => (
              <article
                key={theme.id}
                className="rounded-2xl border border-[#5B0117]/12 bg-white p-7 sm:p-8"
              >
                <p className="font-mono-tabular text-sm font-semibold text-[#8E1432] mb-3">
                  {theme.number}
                </p>
                <h3 className="font-serif-display text-2xl font-medium text-[#3E0110] mb-3 leading-snug">
                  {theme.title}
                </h3>
                <p className="text-base leading-relaxed text-[#5E454C]">{theme.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Welk onderzoek steunen wij? */}
      <section className="bg-[#F5EEF0] py-16 sm:py-20">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-sm font-semibold text-[#8E1432] mb-2">Transparant projectregister</p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-medium text-[#3E0110] mb-4">
              Welk onderzoek steunen wij?
            </h2>
            <div className="rounded-2xl border border-[#8E1432]/30 bg-white p-6 sm:p-7">
              <h3 className="text-lg font-semibold text-[#3E0110] mb-1.5">
                Onderzoeksprojecten in voorbereiding
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#5E454C]">
                Stichting EERDER publiceert geen verzonnen studies of onbewezen beloftes. Zodra een
                concreet onderzoeksproject zorgvuldig is geselecteerd en beoordeeld, worden alle
                onderstaande gegevens hier openbaar ingevuld en bijgehouden.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {RESEARCH_PROJECTS.map((project) => (
              <ResearchProjectCard key={project.id} project={project} />
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#5B0117]/12 bg-white p-6 sm:p-8">
            <div>
              <h3 className="font-serif-display text-xl font-medium text-[#3E0110]">
                Onderzoeksvoorstel indienen of steunen?
              </h3>
              <p className="text-sm text-[#5E454C] mt-1">
                Onderzoekers kunnen via ons contactformulier in gesprek gaan; donateurs kunnen
                direct bijdragen aan het onderzoeksfonds.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="rounded-full border border-[#5B0117]/25 px-5 py-2.5 text-sm font-semibold text-[#3E0110] hover:bg-[#F5EEF0] min-h-[44px]"
              >
                Onderzoeksvoorstel aanmelden
              </button>
              <button
                type="button"
                onClick={() => onNavigate('doneer')}
                className="inline-flex items-center gap-2 rounded-full bg-[#5B0117] px-5 py-2.5 text-sm font-semibold text-[#FAF8F7] hover:bg-[#730621] min-h-[44px]"
              >
                <span>Steun het onderzoek</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
