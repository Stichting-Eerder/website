// Teksten en gegevens van de site.
// De inhoud zelf staat in src/content (aan te passen via Pages CMS).
// Dit bestand legt alleen de vorm vast en geeft de inhoud door aan de pagina's.
import stichting from '../content/stichting.json';
import donatieteller from '../content/donatieteller.json';
import feiten from '../content/feiten.json';
import bronnen from '../content/bronnen.json';
import onderzoeksthemas from '../content/onderzoeksthemas.json';
import onderzoeksprojecten from '../content/onderzoeksprojecten.json';
import acties from '../content/acties.json';
import bedrijfspakketten from '../content/bedrijfspakketten.json';
import kunstenaars from '../content/kunstenaars.json';
import team from '../content/team.json';
import partners from '../content/partners.json';
import veelgesteldeVragen from '../content/veelgestelde-vragen.json';

export type PageRoute =
  | 'home'
  | 'waarom-eerder'
  | 'onderzoek'
  | 'kom-in-actie'
  | 'over-ons'
  | 'nieuws'
  | 'doneer'
  | 'bedankt'
  | 'contact'
  | 'privacy'
  | 'cookies'
  | 'anbi';

export type ActionSubTab =
  | 'overzicht'
  | 'bedrijfseierjacht'
  | 'eigen-actie'
  | 'kunstactie'
  | 'eitje-tik'
  | 'zakelijk';

export interface NavItem {
  id: PageRoute;
  label: string;
}

export interface FactItem {
  id: string;
  headline: string;
  summary: string;
  sourceLabel: string;
  sourceUrl: string;
}

export interface ResearchTheme {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface ResearchProjectSlot {
  id: string;
  status: 'in-voorbereiding' | 'actief' | 'afgerond';
  name: string;
  researchersAndInstitution: string;
  goal: string;
  requiredAmount: string;
  committedFunding: string;
  progressAndResults: string;
}

export interface ActionCampaign {
  id: Exclude<ActionSubTab, 'overzicht' | 'zakelijk'>;
  letter: string;
  title: string;
  statusLabel: string;
  summary: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
}

export interface CorporatePackage {
  tier: 'Small' | 'Medium' | 'Large';
  title: string;
  pricePlaceholder: string;
  targetGroup: string;
  contents: string[];
  termsNote: string;
}

export interface ArtistSlot {
  slotNumber: number;
  name: string;
  discipline: string;
  workTitle: string;
  backgroundNote: string;
  isPlaceholder: boolean;
}

export interface TeamMemberSlot {
  id: string;
  group: 'Bestuur' | 'Projectteam' | 'Adviseurs' | 'Ambassadeurs';
  name: string;
  role: string;
  bio: string;
  photoUrl: string | null;
  isPlaceholder: boolean;
}

export interface PartnerSlot {
  id: string;
  category: 'Onderzoeksinstellingen' | 'Bedrijven & sponsors' | 'Samenwerkingspartners';
  name: string;
  description: string;
  isPlaceholder: boolean;
}

export type NewsCategory =
  | 'Alle'
  | 'Nieuws over Stichting EERDER'
  | 'Nieuwe acties en evenementen'
  | 'Onderzoeksontwikkelingen'
  | 'Samenwerkingen'
  | 'Resultaten van fondsenwerving'
  | 'Verhalen van betrokkenen';

export interface NewsItem {
  id: string;
  category: Exclude<NewsCategory, 'Alle'>;
  dateLabel: string;
  title: string;
  excerpt: string;
  bodyHtml: string;
  isPlaceholder: boolean;
}

export interface CalendarEvent {
  id: string;
  dateLabel: string;
  title: string;
  location: string;
  status: string;
  description: string;
  actionTab: ActionSubTab;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}


export const SITE_META = {
  foundationName: stichting.naam,
  shortName: stichting.korteNaam,
  tagline: stichting.slogan,
  emailPlaceholder: stichting.email,
  phonePlaceholder: stichting.telefoon,
  addressPlaceholder: stichting.adres,
  kvkPlaceholder: /^\d+$/.test(stichting.kvk) ? `KvK ${stichting.kvk}` : stichting.kvk,
  rsinPlaceholder: /^\d+$/.test(stichting.rsin) ? `RSIN ${stichting.rsin}` : stichting.rsin,
  iban: stichting.iban,
  statutesPlaceholder: stichting.statuten,
  policyPlanPlaceholder: stichting.beleidsplan,
  annualReportPlaceholder: stichting.jaarverslag,
  paymentProviderConnected: stichting.betaalkoppelingActief,
  paymentIntegrationNote: stichting.betaalkoppelingUitleg,
};

export const DONATION_COUNTER_DATA = donatieteller as {
  totalAmount: number;
  activeParticipants: number;
  targetAmount: number | null;
  isLiveConnected: boolean;
  lastUpdatedLabel: string;
};

/** Doelstelling en algemeen nut (pagina Waarom EERDER? en ANBI). */
export const DOELEN: string[] = stichting.doelen;
export const ALGEMEEN_NUT: string = stichting.algemeenNut;

/** Werkzaamheden en planning (pagina Kom in actie en ANBI). */
export const PLANNING = {
  intro: stichting.planningIntro as string,
  doelen: stichting.planningDoelen as string[],
  slot: stichting.planningSlot as string,
  onderzoek: stichting.planningOnderzoek as string,
};

export const IMAGES = {
  logo: '/images/logo.png',
  heroEgg: '/images/hero-ei.jpg',
  founderStory: '/images/verhaal-oprichter.jpg',
  heroDawn: '/images/weide-ochtend.jpg',
  communityWalk: '/images/wandeling-samen.jpg',
  researchLab: '/images/onderzoekslab.jpg',
  supportConversation: '/images/gesprek.jpg',
  kunstAtelier: '/images/kunstatelier.jpg',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'waarom-eerder', label: 'Waarom EERDER?' },
  { id: 'kom-in-actie', label: 'Kom in actie' },
  { id: 'over-ons', label: 'Over ons' },
  { id: 'nieuws', label: 'Nieuws' },
];

export const NEWS_CATEGORIES: NewsCategory[] = [
  'Alle',
  'Nieuws over Stichting EERDER',
  'Nieuwe acties en evenementen',
  'Onderzoeksontwikkelingen',
  'Samenwerkingen',
  'Resultaten van fondsenwerving',
  'Verhalen van betrokkenen',
];


export const MEDICAL_SOURCES: { name: string; description: string; url: string }[] = bronnen.items;
export const HOME_FACTS = feiten.items as FactItem[];
export const RESEARCH_THEMES = onderzoeksthemas.items as ResearchTheme[];
export const RESEARCH_PROJECTS = onderzoeksprojecten.items as ResearchProjectSlot[];
export const ACTION_CAMPAIGNS = acties.items as ActionCampaign[];
export const CORPORATE_PACKAGES = bedrijfspakketten.items as CorporatePackage[];
export const ARTISTS_SLOTS = kunstenaars.items as ArtistSlot[];
export const TEAM_SLOTS = team.items as TeamMemberSlot[];
export const PARTNER_SLOTS = partners.items as PartnerSlot[];
export const FAQ_ITEMS = veelgesteldeVragen.items as FaqItem[];
