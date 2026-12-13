import { navigate } from '../lib/navigate';
import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import {
  NAV_ITEMS,
  type PageRoute,
} from '../data/eerderData';
import { EerderLogo } from './EerderLogo';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate?: (page: PageRoute) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate = navigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#5B0117]/12 bg-[#FAF8F7]/95 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] sm:h-[82px] max-w-[1240px] items-center justify-between gap-6 px-4 sm:px-8">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="shrink-0 text-left focus-visible:outline-2 focus-visible:outline-[#5B0117] focus-visible:outline-offset-4 rounded-md"
          aria-label="Ga naar Stichting EERDER Home"
        >
          <EerderLogo variant="dark" />
        </button>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Hoofdnavigatie">
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 text-[15px] font-medium transition-colors py-1 border-b-2 ${
                  active
                    ? 'border-[#5B0117] text-[#3E0110] font-semibold'
                    : 'border-transparent text-[#5E454C] hover:text-[#3E0110] hover:border-[#5B0117]/30'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('doneer')}
            className={`whitespace-nowrap shrink-0 inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition-all min-h-[42px] ${
              currentPage === 'doneer'
                ? 'bg-[#3E0110] text-[#FAF8F7] ring-2 ring-[#A62444]/40'
                : 'bg-[#5B0117] text-[#FAF8F7] hover:bg-[#730621] shadow-sm'
            }`}
          >
            Doneer
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center rounded-lg border border-[#5B0117]/15 p-2.5 text-[#3E0110] hover:bg-[#F5EEF0] min-h-[44px] min-w-[44px]"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Sluit menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#5B0117]/10 bg-[#FAF8F7] px-4 py-4">
          <nav className="flex flex-col gap-1" aria-label="Mobiele navigatie">
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`w-full text-left rounded-lg px-4 py-3 text-base font-medium transition-colors min-h-[44px] ${
                    active
                      ? 'bg-[#ECE0E3] text-[#3E0110] font-semibold'
                      : 'text-[#4A2A33] hover:bg-[#F5EEF0]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className={`w-full text-left rounded-lg px-4 py-3 text-base font-medium transition-colors min-h-[44px] ${
                currentPage === 'contact'
                  ? 'bg-[#ECE0E3] text-[#3E0110] font-semibold'
                  : 'text-[#4A2A33] hover:bg-[#F5EEF0]'
              }`}
            >
              Contact
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
