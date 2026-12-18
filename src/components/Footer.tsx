import { pageUrl } from '../lib/navigate';
import React from 'react';
import {
  SITE_META,
} from '../data/eerderData';
import { EerderLogo } from './EerderLogo';
import { ShareBar } from './ReusableCards';

// Gewone links, zodat ze ook werken voordat de JavaScript van de pagina geladen is.
export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#5B0117] text-[#F2DEE2] pt-16 pb-10 border-t border-[#3E0110]">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-10 pb-12 border-b border-white/15 md:grid-cols-2 lg:grid-cols-3">
          {/* Brand & Mission */}
          <div className="space-y-4">
            <a href={pageUrl('home')} className="inline-block text-left focus-visible:outline-white rounded-xl">
              <EerderLogo variant="light" />
            </a>
            <p className="text-sm leading-relaxed text-[#F2DEE2]">
              Stichting Eerder zet zich in voor wetenschappelijk onderzoek en bewustwording rond de
              eerdere ontdekking van eierstokkanker. Sommige dingen wil je EERDER weten.
            </p>
            <div className="pt-1">
              <p className="text-xs font-medium text-[#F3D5DC] mb-2">Deel Stichting Eerder</p>
              <ShareBar />
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Navigatie</h3>
            <ul className="space-y-2.5 text-sm text-[#F2DEE2]">
              <li>
                <a href={pageUrl('home')} className="hover:text-white hover:underline underline-offset-4">
                  Home
                </a>
              </li>
              <li>
                <a href={pageUrl('waarom-eerder')} className="hover:text-white hover:underline underline-offset-4">
                  Waarom EERDER?
                </a>
              </li>
              <li>
                <a href={pageUrl('onderzoek')} className="hover:text-white hover:underline underline-offset-4">
                  Onderzoek
                </a>
              </li>
              <li>
                <a href={pageUrl('kom-in-actie')} className="hover:text-white hover:underline underline-offset-4">
                  Kom in actie
                </a>
              </li>
              <li>
                <a href={pageUrl('over-ons')} className="hover:text-white hover:underline underline-offset-4">
                  Over ons
                </a>
              </li>
              <li>
                <a href={pageUrl('doneer')} className="font-semibold text-[#F9E8EC] hover:text-white hover:underline underline-offset-4">
                  Doneer
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Transparency */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Contact &amp; Verantwoording</h3>
            <ul className="space-y-2.5 text-sm text-[#F2DEE2]">
              <li>
                <a href={pageUrl('contact')} className="hover:text-white hover:underline underline-offset-4">
                  Contactformulier
                </a>
              </li>
              <li className="text-xs text-[#DEC2C8]"><a href={`mailto:${SITE_META.emailPlaceholder}`} className="hover:text-white hover:underline underline-offset-4">{SITE_META.emailPlaceholder}</a></li>
              <li className="pt-1">
                <a href={pageUrl('anbi')} className="hover:text-white hover:underline underline-offset-4">
                  ANBI-gegevens
                </a>
              </li>
              <li>
                <a href={pageUrl('privacy')} className="hover:text-white hover:underline underline-offset-4">
                  Privacyverklaring
                </a>
              </li>
              <li>
                <a href={pageUrl('cookies')} className="hover:text-white hover:underline underline-offset-4">
                  Cookiebeleid
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row flex-wrap items-start sm:items-center justify-between gap-4 text-xs text-[#DEC2C8]">
          <div className="space-y-1">
            <p>© {new Date().getFullYear()} {SITE_META.foundationName}</p>
            <p>
              Medische informatie op deze website is informatief en vervangt geen persoonlijk advies
              van een arts.
            </p>
          </div>
          <div className="font-mono-tabular space-y-1 sm:text-right">
            <p>{SITE_META.kvkPlaceholder}</p>
            <p>{SITE_META.rsinPlaceholder}</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
