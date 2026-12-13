import type { ActionSubTab, PageRoute } from '../data/eerderData';

/** Het adres van een pagina, bijvoorbeeld 'over-ons' -> '/over-ons/'. */
export function pageUrl(page: PageRoute, _actionTab?: ActionSubTab): string {
  if (page === 'home') return '/';
  // Onderzoek staat sinds 14-12-2026 onderaan de pagina Waarom EERDER?
  if (page === 'onderzoek') return '/waarom-eerder/#onderzoek';
  return `/${page}/`;
}

/** Ga naar een andere pagina van de site. */
export function navigate(page: PageRoute, actionTab?: ActionSubTab): void {
  window.location.href = pageUrl(page, actionTab);
}
