import { navigate } from '../lib/navigate';
import React from 'react';
import {
  type PageRoute,
  SITE_META,
} from '../data/eerderData';
import { EerderLogo } from './EerderLogo';
import { NewsletterSignup, ShareBar } from './ReusableCards';

interface FooterProps {
  onNavigate?: (page: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate = navigate }) => {
  return (
    <footer className="bg-[#5B0117] text-[#F2DEE2] pt-16 pb-10 border-t border-[#3E0110]">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-10 pb-12 border-b border-white/15 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Mission */}
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="text-left focus-visible:outline-white rounded-xl"
            >
              <EerderLogo variant="light" />
            </button>
            <p className="text-sm leading-relaxed text-[#F2DEE2]">
              Stichting EERDER zet zich in voor wetenschappelijk onderzoek en bewustwording rond de
              eerdere ontdekking van eierstokkanker. Sommige dingen wil je EERDER weten.
            </p>
            <div className="pt-1">
              <p className="text-xs font-medium text-[#F3D5DC] mb-2">Deel Stichting EERDER</p>
              <ShareBar />
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Navigatie</h3>
            <ul className="space-y-2.5 text-sm text-[#F2DEE2]">
              <li>
                <button type="button" onClick={() => onNavigate('home')} className="hover:text-white hover:underline underline-offset-4">
                  Home
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('waarom-eerder')} className="hover:text-white hover:underline underline-offset-4">
                  Waarom EERDER?
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('onderzoek')} className="hover:text-white hover:underline underline-offset-4">
                  Onderzoek
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('kom-in-actie')} className="hover:text-white hover:underline underline-offset-4">
                  Kom in actie
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('over-ons')} className="hover:text-white hover:underline underline-offset-4">
                  Over ons
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('nieuws')} className="hover:text-white hover:underline underline-offset-4">
                  Nieuws &amp; updates
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('doneer')} className="font-semibold text-[#F9E8EC] hover:text-white hover:underline underline-offset-4">
                  Doneer
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Transparency */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Contact &amp; Verantwoording</h3>
            <ul className="space-y-2.5 text-sm text-[#F2DEE2]">
              <li>
                <button type="button" onClick={() => onNavigate('contact')} className="hover:text-white hover:underline underline-offset-4">
                  Contactformulier
                </button>
              </li>
              <li className="text-xs text-[#DEC2C8]">{SITE_META.emailPlaceholder}</li>
              <li className="text-xs text-[#DEC2C8]">{SITE_META.addressPlaceholder}</li>
              <li className="pt-1">
                <button type="button" onClick={() => onNavigate('over-ons')} className="hover:text-white hover:underline underline-offset-4">
                  Beleidsplan en jaarverslagen
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('privacy')} className="hover:text-white hover:underline underline-offset-4">
                  Privacyverklaring
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('cookies')} className="hover:text-white hover:underline underline-offset-4">
                  Cookiebeleid
                </button>
              </li>
            </ul>
            <div className="mt-4 pt-3 border-t border-white/10 space-y-1 text-xs text-[#DEC2C8]">
              <p>Socialmediakanalen: [LinkedIn · Instagram · Facebook links volgen]</p>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Nieuwsbrief</h3>
            <p className="text-sm text-[#F2DEE2] leading-relaxed mb-4">
              Blijf op de hoogte van onderzoeksstappen en nieuwe acties zodra deze worden gelanceerd.
            </p>
            <NewsletterSignup compact onOpenPrivacy={onNavigate} />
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
