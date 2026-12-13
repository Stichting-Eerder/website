# Beoordeling van de eerste versie (fase 3)

Datum: 13-12-2026. Beoordeeld: de onbewerkte export uit Google AI Studio (branch `ai-studio-export`).

## Kort gezegd

De eerste versie ziet er al uit als een complete website en werkt. Maar alle teksten zitten in de code, de formulieren versturen niets, en Nijn zou er niets aan kunnen veranderen zonder programmeur. **Advies: overzetten naar Astro**, met het ontwerp, de teksten en de afbeeldingen van deze versie als basis.

## 1. Gebruikte techniek

- React 19 met Vite en Tailwind CSS. Eén pagina-app: de pagina's wisselen via een `#` in het adres (bijv. `/#over-ons`).
- Extra onderdelen: `motion` (animaties), `lucide-react` (icoontjes), en een bewegende mist-animatie op de homepage (WebGL, `FogHero.tsx`).
- In de lijst met onderdelen staan ook `@google/genai` (Gemini), `express` en `dotenv`. **Die worden nergens gebruikt.**
- De site bouwt goed (`npm run build`). Installeren lukt alleen met `npm install --legacy-peer-deps`.

## 2. Pagina's en onderdelen

| Pagina | Bestand |
|---|---|
| Home | `src/pages/HomePage.tsx` |
| Waarom EERDER? | `src/pages/WaaromEerderPage.tsx` |
| Onderzoek | `src/pages/OnderzoekPage.tsx` |
| Kom in actie, met 5 acties | `src/pages/KomInActiePage.tsx` |
| Over ons | `src/pages/OverOnsPage.tsx` |
| Nieuws (alleen een overzicht, geen losse berichtpagina's) | `src/pages/NieuwsPage.tsx` |
| Doneer en Bedankt | `src/pages/DoneerPage.tsx` |
| Contact, Privacy, Cookies | `src/pages/ContactAndLegalPage.tsx` |

Vaste onderdelen: navigatie, voet, logo, donatieteller, kaarten (nieuws, acties, team, partners, kunstenaars), en een agenda met evenementen.

## 3. Waar de inhoud staat

- **Bijna alle tekst staat in één codebestand**: `src/data/eerderData.ts`. Daarin: nieuws, evenementen, onderzoeksthema's, acties, team, partners, veelgestelde vragen, en de gegevens van de stichting.
- Een deel van de tekst staat ook rechtstreeks in de paginabestanden.
- Veel gegevens zijn nog **tijdelijke invulteksten**, zoals `[KvK-nummer — volgt na inschrijving]`, het e-mailadres, adres, telefoon, RSIN/ANBI, statuten, beleidsplan en jaarverslag.
- Afbeeldingen: 7 foto's in `src/assets/images` (ongeveer 1 MB per stuk, kan veel kleiner) en 5 in `public/assets/aistudio` (logo, hero-ei, foto bij het verhaal van de oprichter). Twee daarvan worden niet gebruikt.
- De map `.aistudio` bevat alleen werkbestanden van AI Studio. Die is niet nodig voor de site.

Daardoor werkt Pages CMS niet op deze versie: dat kan alleen losse inhoudsbestanden bewerken, geen code.

## 4. Gemini en het servergedeelte

Niet nodig. De site roept Gemini nergens aan en heeft geen eigen server. Bij het overzetten vallen `@google/genai`, `express` en `dotenv` weg. Een Gemini-sleutel is niet nodig en kan later worden ingetrokken (fase 7).

## 5. Wat nog niet werkt

- **Contactformulier en nieuwsbrief-aanmelding** controleren de invoer, maar versturen niets. Dit wordt Netlify Forms.
- **Donatieformulier** verwerkt geen betalingen (dat staat er ook bij). Tot Mollie komt: het IBAN tonen.
- **Donatieteller** staat op 0 en heeft geen koppeling.
- **Nieuws** heeft geen aparte pagina per bericht.
- Pagina-adressen met `#` zijn slecht vindbaar in Google. Astro geeft elke pagina een eigen adres, zoals `/over-ons`.

## 6. Advies

**Overzetten naar Astro.** Doorbouwen op deze code past niet bij het doel, omdat Nijn de inhoud dan niet zelf kan bijhouden. Bij het overzetten:

- blijven het ontwerp, de kleuren, lettertypen, teksten en foto's gelijk;
- gaat de inhoud uit `eerderData.ts` naar losse bestanden in `src/content` (nieuws, evenementen, acties, team, enzovoort);
- krijgt elke pagina een eigen adres en elk nieuwsbericht een eigen pagina;
- kunnen de animaties grotendeels blijven (Astro kan losse React-onderdelen gebruiken, zoals de mist op de homepage).

## 7. Open vragen voor het besluit

1. **Akkoord met overzetten naar Astro?** (Mare, in overleg met Marcel.)
2. **Welke pagina's?** De eerste versie wijkt af van het lijstje in het plan. Voorstel: de indeling van de eerste versie aanhouden (die is al op EERDER toegesneden), plus een aparte pagina **ANBI** (wettelijk verplicht zodra de status er is) en evenementen als eigen pagina of als deel van "Kom in actie".
3. **Welke onderdelen mag Nijn aanpassen?** Voorstel: nieuws, evenementen, acties, team, partners, veelgestelde vragen, de gegevens van de stichting (KvK, RSIN, adres, IBAN) en de teksten per pagina.

## Besluit

13-12-2026, Mare: **overzetten naar Astro, met de pagina-indeling van de eerste versie**, plus een aparte pagina ANBI. Evenementen blijven een agenda binnen de site.
