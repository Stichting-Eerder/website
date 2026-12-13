import heroDawnImg from '../assets/images/eerder_hero_meadow_dawn_1794692315136.jpg';
import communityWalkImg from '../assets/images/eerder_awareness_community_1794690713098.jpg';
import researchLabImg from '../assets/images/eerder_research_lab_1794690712523.jpg';
import supportConversationImg from '../assets/images/eerder_support_conversation_1794690713129.jpg';
import kunstAtelierImg from '../assets/images/eerder_kunst_atelier_1794692316986.jpg';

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
  | 'cookies';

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
  body: string[];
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
  foundationName: 'Stichting EERDER',
  shortName: 'EERDER',
  tagline: 'Sommige dingen wil je EERDER weten.',
  emailPlaceholder: '[info@stichtingeerder.nl — e-mailadres activeren]',
  phonePlaceholder: '[Telefoonnummer — nog in te vullen]',
  addressPlaceholder: '[Vestigingsadres — nog in te vullen]',
  kvkPlaceholder: '[KvK-nummer — volgt na inschrijving]',
  rsinPlaceholder: '[RSIN / ANBI-status — in voorbereiding / volgt zodra toegekend]',
  statutesPlaceholder: '[Statuten — documentlink volgt]',
  policyPlanPlaceholder: '[Beleidsplan — documentlink volgt]',
  annualReportPlaceholder: '[Jaarverslag & financiële verantwoording — volgen na eerste boekjaar]',
  paymentProviderConnected: false,
  paymentIntegrationNote:
    'Live betaalkoppeling (zoals iDEAL via Mollie of Stripe) wordt aangesloten vóór livegang. Tot die tijd worden er geen echte of gesimuleerde betalingen verwerkt.',
};

// Dynamische basiswaarden voor DonatieTeller.
// Zodra de live betaalprovider en actie-API zijn gekoppeld, kunnen deze waarden uit de API worden geladen.
export const DONATION_COUNTER_DATA = {
  totalAmount: 0,
  activeParticipants: 0,
  targetAmount: null as number | null,
  isLiveConnected: false,
  lastUpdatedLabel: 'Wacht op koppeling met live betaalprovider',
};

export const IMAGES = {
  logo: '/assets/aistudio/FF0C97B7-BD0F-42F7-B4B0-8D16959C1ECA_a9eb64b5.png',
  heroEgg: '/assets/aistudio/IMG_2381_f5f54885.png',
  founderStory: '/assets/aistudio/IMG_2332_cfe3e6ef.jpeg',
  heroDawn: heroDawnImg,
  communityWalk: communityWalkImg,
  researchLab: researchLabImg,
  supportConversation: supportConversationImg,
  kunstAtelier: kunstAtelierImg,
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'waarom-eerder', label: 'Waarom EERDER?' },
  { id: 'onderzoek', label: 'Onderzoek' },
  { id: 'kom-in-actie', label: 'Kom in actie' },
  { id: 'over-ons', label: 'Over ons' },
  { id: 'nieuws', label: 'Nieuws' },
];

export const MEDICAL_SOURCES = [
  {
    name: 'IKNL — Nederlandse Kankerregistratie (NKR)',
    description: 'Actuele Nederlandse incidentie-, stadium- en overlevingscijfers voor eierstokkanker.',
    url: 'https://iknl.nl/kankersoorten/eierstokkanker',
  },
  {
    name: 'KWF Kankerbestrijding — Eierstokkanker',
    description: 'Betrouwbare publieksinformatie over symptomen, onderzoek en behandelingen.',
    url: 'https://www.kwf.nl/kanker/eierstokkanker',
  },
  {
    name: 'Thuisarts.nl — Ik heb misschien eierstokkanker',
    description: 'Onafhankelijke huisartsinformatie over klachten en wanneer contact op te nemen.',
    url: 'https://www.thuisarts.nl/eierstokkanker',
  },
  {
    name: 'Stichting Olijf',
    description: 'Netwerk voor vrouwen met gynaecologische kanker en hun naasten.',
    url: 'https://olijf.nl',
  },
];

export const HOME_FACTS: FactItem[] = [
  {
    id: 'feit-1',
    headline: 'Ongeveer 1.400 vrouwen per jaar',
    summary: 'krijgen in Nederland de diagnose eierstokkanker.',
    sourceLabel: 'Bron: IKNL / Nederlandse Kankerregistratie (controleer actualiteit vóór publicatie)',
    sourceUrl: 'https://iknl.nl/kankersoorten/eierstokkanker',
  },
  {
    id: 'feit-2',
    headline: 'Vaak laat ontdekt',
    summary:
      'Eierstokkanker veroorzaakt regelmatig vage klachten. Daardoor wordt de ziekte vaak pas in een vergevorderd stadium ontdekt.',
    sourceLabel: 'Bron: KWF Kankerbestrijding & IKNL',
    sourceUrl: 'https://www.kwf.nl/kanker/eierstokkanker',
  },
  {
    id: 'feit-3',
    headline: 'Eerder ontdekken maakt verschil',
    summary: 'Een vroegere diagnose kan de behandelmogelijkheden en overlevingskansen verbeteren.',
    sourceLabel: 'Bron: IKNL & Stichting Olijf',
    sourceUrl: 'https://olijf.nl',
  },
];

export const RESEARCH_THEMES: ResearchTheme[] = [
  {
    id: 'biomarkers',
    number: '01.',
    title: 'Biomarkers in bloed en andere lichaamsvloeistoffen',
    description:
      'Onderzoek naar specifieke biologische signalen in bloed of andere lichaamsvloeistoffen die al in een vroeg stadium kunnen wijzen op eierstokkanker.',
  },
  {
    id: 'diagnostiek',
    number: '02.',
    title: 'Nieuwe diagnostische technieken',
    description:
      'Verbetering van beeldvorming, echografie en gecombineerde testen om onderscheid tussen goedaardige en kwaadaardige afwijkingen eerder en nauwkeuriger te maken.',
  },
  {
    id: 'celveranderingen',
    number: '03.',
    title: 'Het herkennen van vroege veranderingen in cellen',
    description:
      'Bestuderen van subtiele cellulaire en genetische veranderingen die voorafgaan aan of plaatsvinden bij het ontstaan van de ziekte.',
  },
  {
    id: 'oorsprong',
    number: '04.',
    title: 'Onderzoek naar de oorsprong en ontwikkeling van eierstokkanker',
    description:
      'Beter begrijpen waar verschillende vormen van eierstokkanker ontstaan — bijvoorbeeld in de eileiders — en hoe deze zich in de vroege fase ontwikkelen.',
  },
];

export const RESEARCH_PROJECTS: ResearchProjectSlot[] = [
  {
    id: 'slot-1',
    status: 'in-voorbereiding',
    name: '[Naam van het onderzoek — wordt aangevuld zodra selectie is afgerond]',
    researchersAndInstitution: '[Onderzoekers en onderzoeksinstelling — nog in te vullen]',
    goal: 'Onderzoeksprojecten in voorbereiding. Stichting EERDER richt momenteel het beoordelingskader in om onafhankelijk getoetst onderzoek naar vroege opsporing te kunnen financieren.',
    requiredAmount: '[Benodigd bedrag — volgt]',
    committedFunding: '[Toegezegde financiering — € 0 / volgt]',
    progressAndResults: '[Voortgang en resultaten worden hier openbaar gepubliceerd zodra een project van start gaat]',
  },
];

export const ACTION_CAMPAIGNS: ActionCampaign[] = [
  {
    id: 'bedrijfseierjacht',
    letter: 'A',
    title: 'Bedrijfseierjacht',
    statusLabel: 'In ontwikkeling richting Pasen 2027',
    summary:
      'Een bijzondere paasactie voor bedrijven, waarbij collega’s samen op zoek gaan naar eieren én bijdragen aan een belangrijk doel. Bedrijven kunnen kiezen uit verschillende deelnamepakketten.',
    ctaLabel: 'DOE MEE MET JE BEDRIJF',
    image: IMAGES.heroDawn,
    imageAlt: 'Ochtendlicht over een groen Nederlands landschap — symbool voor de Bedrijfseierjacht',
  },
  {
    id: 'eigen-actie',
    letter: 'B',
    title: 'Jouw eigen actie',
    statusLabel: 'In ontwikkeling · Vooraf aanmelden mogelijk',
    summary:
      'Organiseer met vrienden, familie, collega’s, je jaarclub of sportvereniging een actie voor Stichting EERDER. Van een sponsordiner tot een sportevenement: elk initiatief telt.',
    ctaLabel: 'START EEN ACTIE',
    image: IMAGES.communityWalk,
    imageAlt: 'Mensen die samen wandelen in de ochtendmist voor een gezamenlijk doel',
  },
  {
    id: 'kunstactie',
    letter: 'C',
    title: 'Kunst voor EERDER',
    statusLabel: 'In ontwikkeling · Ruimte voor 14 kunstenaars',
    summary:
      'Kunstenaars zetten hun creativiteit in om bij te dragen aan eerdere ontdekking van eierstokkanker. Een bijzondere kunstactie waarbij kunst, bewustwording en fondsenwerving samenkomen.',
    ctaLabel: 'ONTDEK DE KUNSTACTIE',
    image: IMAGES.kunstAtelier,
    imageAlt: 'Licht Nederlands kunstenaarsatelier met schilderijen en keramiek in groentinten',
  },
  {
    id: 'eitje-tik',
    letter: 'D',
    title: 'Eitje Tik',
    statusLabel: 'Campagneconcept in ontwikkeling',
    summary:
      'Een speelse campagne waarin een eenvoudige uitdaging mensen verbindt en aandacht vraagt voor een serieus onderwerp.',
    ctaLabel: 'ONTDEK EITJE TIK',
    image: IMAGES.supportConversation,
    imageAlt: 'Twee vrouwen aan tafel in een warm en hoopvol gesprek',
  },
];

export const CORPORATE_PACKAGES: CorporatePackage[] = [
  {
    tier: 'Small',
    title: 'Pakket Small',
    pricePlaceholder: '[Deelnamebedrag Small — nog vast te stellen]',
    targetGroup: 'Voor kleinere teams en lokale ondernemers (indicatief tot 25 medewerkers)',
    contents: [
      '[Aantal eieren & spelinstructie voor op kantoor — aanpasbaar]',
      '[Digitale communicatietoolkit voor medewerkers — aanpasbaar]',
      '[Vermelding als deelnemend bedrijf indien gewenst]',
    ],
    termsNote: '[Voorwaarden & levering — concept in voorbereiding richting Pasen 2027]',
  },
  {
    tier: 'Medium',
    title: 'Pakket Medium',
    pricePlaceholder: '[Deelnamebedrag Medium — nog vast te stellen]',
    targetGroup: 'Voor middelgrote organisaties (indicatief 25 tot 100 medewerkers)',
    contents: [
      '[Uitgebreid eierjachtpakket voor meerdere afdelingen — aanpasbaar]',
      '[Gepersonaliseerde actiepagina voor collega’s — aanpasbaar]',
      '[Achtergrondmateriaal over het belang van vroege ontdekking]',
    ],
    termsNote: '[Voorwaarden & levering — concept in voorbereiding richting Pasen 2027]',
  },
  {
    tier: 'Large',
    title: 'Pakket Large',
    pricePlaceholder: '[Deelnamebedrag Large — nog vast te stellen]',
    targetGroup: 'Voor grotere bedrijven en multi-locatie organisaties (100+ medewerkers)',
    contents: [
      '[Maatwerkpakket voor meerdere vestigingen — aanpasbaar]',
      '[Mogelijkheid voor verdubbelingsactie door werkgever — aanpasbaar]',
      '[Uitnodiging voor update-bijeenkomst over onderzoeksbesteding]',
    ],
    termsNote: '[Voorwaarden & maatwerkafspraken — concept in voorbereiding richting Pasen 2027]',
  },
];

export const ARTISTS_SLOTS: ArtistSlot[] = Array.from({ length: 14 }, (_, idx) => ({
  slotNumber: idx + 1,
  name: `[Kunstenaar ${String(idx + 1).padStart(2, '0')} — naam volgt]`,
  discipline: '[Discipline / techniek volgt]',
  workTitle: '[Titel kunstwerk volgt]',
  backgroundNote: '[Achtergrondinformatie en foto van het kunstwerk worden toegevoegd zodra bevestigd]',
  isPlaceholder: true,
}));

export const TEAM_SLOTS: TeamMemberSlot[] = [
  {
    id: 'team-1',
    group: 'Bestuur',
    name: 'Door Plantenga',
    role: 'Voorzitter',
    bio: '',
    photoUrl: null,
    isPlaceholder: false,
  },
  {
    id: 'team-2',
    group: 'Bestuur',
    name: 'Linda Brouwer',
    role: 'Secretaris',
    bio: '',
    photoUrl: null,
    isPlaceholder: false,
  },
  {
    id: 'team-3',
    group: 'Bestuur',
    name: 'Bart Merkus',
    role: 'Penningmeester',
    bio: '',
    photoUrl: null,
    isPlaceholder: false,
  },
];

export const PARTNER_SLOTS: PartnerSlot[] = [
  {
    id: 'partner-1',
    category: 'Onderzoeksinstellingen',
    name: '[Ruimte voor onderzoeksinstellingen]',
    description: 'Zodra samenwerkingen met academische centra of onderzoeksgroepen zijn vastgelegd, worden deze hier vermeld.',
    isPlaceholder: true,
  },
  {
    id: 'partner-2',
    category: 'Bedrijven & sponsors',
    name: '[Ruimte voor bedrijven en sponsors]',
    description: 'Organisaties die Stichting EERDER financieel, materieel of via diensten ondersteunen krijgen hier een plek.',
    isPlaceholder: true,
  },
  {
    id: 'partner-3',
    category: 'Samenwerkingspartners',
    name: '[Ruimte voor maatschappelijke partners]',
    description: 'Patiëntenorganisaties, fondsen en partners waarmee wij samen optrekken rond bewustwording.',
    isPlaceholder: true,
  },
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

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'oprichting-eerder',
    category: 'Nieuws over Stichting EERDER',
    dateLabel: 'In ontwikkeling · Update',
    title: 'Van “Het Ei van Kool” naar Stichting EERDER',
    excerpt:
      'Hoe een persoonlijk idee uitgroeide tot een stichting met één helder doel: onderzoek naar eerdere ontdekking van eierstokkanker mogelijk maken.',
    body: [
      'Stichting EERDER bouwt aan een stevig fundament om wetenschappelijk onderzoek naar vroegere opsporing van eierstokkanker te stimuleren en te financieren.',
      '[Ruimte voor de officiële oprichtingsupdate, exacte oprichtingsdatum en persoonlijke woorden van het bestuur zodra gepubliceerd.]',
    ],
    isPlaceholder: false,
  },
  {
    id: 'acties-in-ontwikkeling',
    category: 'Nieuwe acties en evenementen',
    dateLabel: 'In ontwikkeling',
    title: 'Actiemogelijkheden van Stichting EERDER in ontwikkeling',
    excerpt:
      'Achter de schermen werken we hard aan het opzetten van acties om aandacht te wekken en geld op te halen voor onderzoek.',
    body: [
      'Stichting EERDER is momenteel volop bezig met het ontwikkelen van verbindende en creatieve acties voor particulieren, bedrijven en groepen.',
      'Heb je zelf al een goed idee voor een actie? Laat het ons gerust weten via de contactpagina.',
    ],
    isPlaceholder: true,
  },
  {
    id: 'onderzoeksselectie-voorbereiding',
    category: 'Onderzoeksontwikkelingen',
    dateLabel: 'In voorbereiding',
    title: 'Onderzoeksprojecten in voorbereiding: zorgvuldige selectie als basis',
    excerpt:
      'Stichting EERDER bereidt de selectiecriteria voor om bijdragen transparant en verantwoord te besteden aan onderzoek naar vroegdetectie.',
    body: [
      'Voordat donatiegelden worden toegekend, wil de stichting zorgen voor heldere wetenschappelijke toetsing rond biomarkers, diagnostiek en vroege celveranderingen.',
      '[Zodra een eerste onderzoeksproject is geselecteerd, verschijnt hier het volledige bericht met onderzoekers en onderzoeksinstelling.]',
    ],
    isPlaceholder: true,
  },
  {
    id: 'samenwerkingen-in-voorbereiding',
    category: 'Samenwerkingen',
    dateLabel: 'In voorbereiding',
    title: 'Ruimte voor partners, ambassadeurs en initiatiefnemers',
    excerpt:
      'Samen met betrokkenen bouwen we aan partnerschappen die bewustwording en fondsenwerving vooruit helpen.',
    body: [
      'Stichting EERDER verkent samenwerkingen met onderzoekspartners, organisaties en initiatiefnemers die willen bijdragen aan een eerdere opsporing van eierstokkanker.',
      'Wil je meedenken of samen een actie opzetten? Neem dan contact met ons op via de contactpagina.',
    ],
    isPlaceholder: true,
  },
  {
    id: 'fondsenwerving-stand',
    category: 'Resultaten van fondsenwerving',
    dateLabel: 'Transparantie-update',
    title: '[Ruimte voor toekomstige resultaten van fondsenwerving]',
    excerpt:
      'Hier deelt Stichting EERDER straks periodiek de daadwerkelijk opgehaalde bedragen en de voortgang richting onderzoeksdoelen.',
    body: [
      'Wij kiezen bewust voor volledige eerlijkheid: er worden geen geschatte of fictieve opbrengsten gepubliceerd.',
      'Zodra de betaalintegratie en eerste campagnes live zijn, verschijnen hier de gecontroleerde opbrengstoverzichten.',
    ],
    isPlaceholder: true,
  },
  {
    id: 'verhaal-betrokkenen',
    category: 'Verhalen van betrokkenen',
    dateLabel: 'Persoonlijk verhaal · Oprichter',
    title: 'Madelijne Kool: waarom ik Stichting EERDER heb opgericht',
    excerpt:
      '“Niet alleen voor mijn vier dochters, maar voor alle dochters, zussen en moeders.” Het persoonlijke verhaal achter Stichting EERDER.',
    body: [
      'Begin 2026 ging Madelijne Kool naar de huisarts met vage buikpijnklachten, maar na een controle in het ziekenhuis leek er niets om zich zorgen over te maken. Drie maanden later kreeg zij tijdens haar vakantie last van haar buik en uiteindelijk ook haar longen, gevolgd door de onverwachte diagnose uitgezaaide eierstokkanker.',
      'Bij drie van de vier vrouwen wordt eierstokkanker pas in een laat stadium ontdekt — een reden waarom deze ziekte ook wel de ‘sluipmoordenaar’ wordt genoemd. Om te helpen voorkomen dat anderen pas ontdekken wat er aan de hand is als het te laat is, richtte zij Stichting EERDER op: om wetenschappelijk onderzoek naar eerdere opsporing mogelijk te maken.',
    ],
    isPlaceholder: false,
  },
];

export const CALENDAR_EVENTS: CalendarEvent[] = [
  {
    id: 'cal-1',
    dateLabel: 'In ontwikkeling · Najaar/Winter',
    title: 'Lancering Eitje Tik-uitdaging',
    location: 'Landelijk / Online (locaties volgen)',
    status: 'Concept in voorbereiding',
    description: 'Speelse campagne om via een laagdrempelige uitdaging het gesprek over eerdere ontdekking op gang te brengen.',
    actionTab: 'eitje-tik',
  },
  {
    id: 'cal-2',
    dateLabel: 'In ontwikkeling · Datum volgt',
    title: 'Kunst voor EERDER — Expositie & veiling',
    location: '[Locatie volgt]',
    status: 'Concept in voorbereiding',
    description: 'Presentatie van 14 kunstwerken waarmee kunstenaars fondsenwerving en bewustwording verbinden.',
    actionTab: 'kunstactie',
  },
  {
    id: 'cal-3',
    dateLabel: 'Richting Pasen 2027',
    title: 'Bedrijfseierjacht',
    location: 'Op deelnemende bedrijfslocaties in Nederland',
    status: 'Voorinschrijving geopend',
    description: 'Paasactie voor teams en organisaties met keuze uit pakket Small, Medium of Large.',
    actionTab: 'bedrijfseierjacht',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Wat is Stichting EERDER?',
    answer:
      'Stichting EERDER is een Nederlandse stichting in oprichting/ontwikkeling die zich inzet voor de eerdere ontdekking van eierstokkanker. Wij willen wetenschappelijk onderzoek naar vroegere opsporing mogelijk maken en de bewustwording rond het belang van eerdere herkenning vergroten.',
  },
  {
    id: 'faq-2',
    question: 'Waarvoor zamelen jullie geld in?',
    answer:
      'Het belangrijkste doel is het financieren en stimuleren van wetenschappelijk onderzoek naar nieuwe methoden om eierstokkanker in een vroeger stadium op te sporen — zoals onderzoek naar biomarkers in bloed, nieuwe diagnostische technieken en vroege celveranderingen.',
  },
  {
    id: 'faq-3',
    question: 'Welk onderzoek wordt ondersteund?',
    answer:
      'Op dit moment geldt: onderzoeksprojecten zijn in voorbereiding. Wij selecteren geen verzonnen of voorlopige studies op papier; zodra een onderzoeksproject zorgvuldig is beoordeeld en vastgelegd, publiceren wij de naam, onderzoekers, instelling, begroting en voortgang op de pagina Onderzoek.',
  },
  {
    id: 'faq-4',
    question: 'Hoe kan ik meedoen?',
    answer:
      'Je kunt bijdragen met een eenmalige of maandelijkse donatie, of je verhaal en actie-idee met ons delen via de contactpagina. Onze eigen actiemogelijkheden zijn op dit moment in ontwikkeling.',
  },
  {
    id: 'faq-5',
    question: 'Kan ik als bedrijf sponsoren?',
    answer:
      'Ja, bedrijven kunnen bijdragen via donaties, sponsoring of een gezamenlijk actie-initiatief. Omdat we onze zakelijke actiemogelijkheden nog volop aan het opzetten zijn, kun je jouw idee of voorstel alvast delen via de contactpagina.',
  },
  {
    id: 'faq-6',
    question: 'Kan ik zelf een actie organiseren?',
    answer:
      'Heb je een idee voor een actie? Heel graag! Stichting EERDER is achter de schermen druk bezig met het opzetten van actiemogelijkheden, en via de contactpagina kun je jouw idee nu alvast met ons delen.',
  },
  {
    id: 'faq-7',
    question: 'Kan ik periodiek doneren?',
    answer:
      'Ja, de donatieomgeving is ingericht voor zowel eenmalig als maandelijks doneren. Zodra de veilige betaalintegratie en eventuele ANBI-gegevens definitief zijn gekoppeld, wordt periodiek doneren direct ondersteund.',
  },
  {
    id: 'faq-8',
    question: 'Hoe wordt het geld besteed?',
    answer:
      'Het uitgangspunt van Stichting EERDER is dat donaties maximaal ten goede komen aan wetenschappelijk onderzoek en noodzakelijke voorlichting, met zo laag mogelijke organisatiekosten. Exacte jaarcijfers en verantwoording worden openbaar gepubliceerd onder Over ons — Transparantie.',
  },
];
