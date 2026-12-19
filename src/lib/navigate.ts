import type { ActionSubTab, PageRoute } from '../data/eerderData';

/** Het adres van een pagina, bijvoorbeeld 'over-ons' -> '/over-ons/'. */
export function pageUrl(page: PageRoute, _actionTab?: ActionSubTab): string {
  if (page === 'home') return '/';
  return `/${page}/`;
}

/** Ga naar een andere pagina van de site. */
export function navigate(page: PageRoute, actionTab?: ActionSubTab): void {
  window.location.href = pageUrl(page, actionTab);
}
