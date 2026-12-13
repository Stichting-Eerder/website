import { useEffect, useState } from 'react';
import { ActionSubTab, PageRoute } from './data/eerderData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { WaaromEerderPage } from './pages/WaaromEerderPage';
import { OnderzoekPage } from './pages/OnderzoekPage';
import { KomInActiePage } from './pages/KomInActiePage';
import { OverOnsPage } from './pages/OverOnsPage';
import { NieuwsPage } from './pages/NieuwsPage';
import { DoneerPage } from './pages/DoneerPage';
import { ContactAndLegalPage } from './pages/ContactAndLegalPage';

const VALID_PAGES: PageRoute[] = [
  'home',
  'waarom-eerder',
  'onderzoek',
  'kom-in-actie',
  'over-ons',
  'nieuws',
  'doneer',
  'bedankt',
  'contact',
  'privacy',
  'cookies',
];

function parseHashRoute(): { page: PageRoute; actionTab: ActionSubTab } {
  if (typeof window === 'undefined') return { page: 'home', actionTab: 'overzicht' };
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw) return { page: 'home', actionTab: 'overzicht' };
  const [first, second] = raw.split('/');
  const page = VALID_PAGES.includes(first as PageRoute) ? (first as PageRoute) : 'home';
  const validTabs: ActionSubTab[] = [
    'overzicht',
    'bedrijfseierjacht',
    'eigen-actie',
    'kunstactie',
    'eitje-tik',
    'zakelijk',
  ];
  const actionTab = validTabs.includes(second as ActionSubTab)
    ? (second as ActionSubTab)
    : 'overzicht';
  return { page, actionTab };
}

export default function App() {
  const initial = parseHashRoute();
  const [currentPage, setCurrentPage] = useState<PageRoute>(initial.page);
  const [actionTab, setActionTab] = useState<ActionSubTab>(initial.actionTab);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashRoute();
      setCurrentPage(next.page);
      setActionTab(next.actionTab);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (page: PageRoute, nextActionTab?: ActionSubTab) => {
    const resolvedTab = nextActionTab ?? (page === 'kom-in-actie' ? actionTab : 'overzicht');
    setCurrentPage(page);
    setActionTab(resolvedTab);
    const nextHash =
      page === 'kom-in-actie' && resolvedTab !== 'overzicht'
        ? `#${page}/${resolvedTab}`
        : `#${page}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleActionTabChange = (tab: ActionSubTab) => {
    setActionTab(tab);
    window.location.hash = tab === 'overzicht' ? '#kom-in-actie' : `#kom-in-actie/${tab}`;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F7] text-[#3E0110]">
      <Navbar currentPage={currentPage} onNavigate={(page) => navigate(page)} />

      <main className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={navigate} />}
        {currentPage === 'waarom-eerder' && <WaaromEerderPage onNavigate={navigate} />}
        {currentPage === 'onderzoek' && <OnderzoekPage onNavigate={navigate} />}
        {currentPage === 'kom-in-actie' && (
          <KomInActiePage
            activeTab={actionTab}
            onTabChange={handleActionTabChange}
            onNavigate={navigate}
          />
        )}
        {currentPage === 'over-ons' && <OverOnsPage onNavigate={navigate} />}
        {currentPage === 'nieuws' && <NieuwsPage onNavigate={navigate} />}
        {currentPage === 'doneer' && <DoneerPage mode="doneer" onNavigate={navigate} />}
        {currentPage === 'bedankt' && <DoneerPage mode="bedankt" onNavigate={navigate} />}
        {currentPage === 'contact' && <ContactAndLegalPage mode="contact" onNavigate={navigate} />}
        {currentPage === 'privacy' && <ContactAndLegalPage mode="privacy" onNavigate={navigate} />}
        {currentPage === 'cookies' && <ContactAndLegalPage mode="cookies" onNavigate={navigate} />}
      </main>

      <Footer onNavigate={(page) => navigate(page)} />
    </div>
  );
}
