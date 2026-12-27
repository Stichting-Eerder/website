# CLAUDE.md

Vaste context voor Claude Code bij de website van Stichting EERDER. Lees dit bij elke sessie.

## Wat dit is

De website van Stichting EERDER, die geld inzamelt voor wetenschappelijk onderzoek naar het eerder ontdekken van eierstokkanker. Slogan: "Sommige dingen wil je EERDER weten."

- Repo: `Stichting-Eerder/website` op GitHub, eigendom van de organisatie van de stichting.
- Ontwikkelaar: Mare. Inhoudbeheer: Nijn, via Pages CMS. Begeleiding: Marcel.
- Taal van de site en van alle uitleg: Nederlands. Mare heeft geen technische achtergrond: leg in gewone woorden uit wat je doet.

## Eindbeeld

| Onderdeel | Keuze |
|---|---|
| Code en inhoud | GitHub, organisatie Stichting-Eerder |
| Sitebouwer | Astro, statische site |
| Inhoud | Markdown en YAML in `src/content`, met een schema per soort |
| Beheer door Nijn | Pages CMS, ingesteld met `.pages.yml` |
| Hosting | Netlify, publiceert automatisch vanaf `main` (bouwen: `npm run build`, map `dist`) |
| Contactformulier | Netlify Forms, met een verborgen veld tegen spam |
| Donaties | Mollie via Netlify-functies (`netlify/functions`, sleutel `MOLLIE_API_KEY` alleen in Netlify). Daarnaast QR-code en IBAN op de donatiepagina |

## Pagina's (besluit 13-12-2026)

We houden de indeling van de eerste versie aan: Home, Waarom EERDER?, Onderzoek, Kom in actie (met acties: bedrijfseierjacht, eigen actie, kunstactie, eitje tik, zakelijk), Over ons, Nieuws (overzicht en een pagina per bericht), Doneer (met bedankpagina), Contact, Privacy en Cookies. Daarbij komt een aparte pagina ANBI. Besluit 19-12-2026 (Mare): Onderzoek is weer een eigen pagina (`/onderzoek/`), los van Waarom EERDER?. De voorpagina toont alleen logo, foto, één zin, de doneerknop en daaronder het verhaal van Madelijne. De site spreekt bezoekers aan met "je", niet met "u". Besluit 14-12-2026 (Mare): de agenda op Kom in actie is vervangen door "Werkzaamheden en planning" (tekst in `stichting.json`, ook op de ANBI-pagina). De evenementen staan nog in `src/content/evenementen`, maar worden nu niet getoond.

Besluit 16-12-2026 (overleg stichting): Nieuws en partners zijn weg (`/nieuws/` stuurt door naar home). Contact staat in het menu. Geen telefoonnummer, geen statuten, het adres zo min mogelijk op de site (staat in het beleidsplan). De teksten die de stichting aanleverde zijn leidend; de voorpagina volgt die opbouw (titel, citaat, waarom, onderzoek, mijn verhaal, help mee, deelkaart). ANBI-status: aangevraagd, in behandeling.

## Vaste regels

1. **Via het CMS is alleen inhoud bewerkbaar**: teksten, afbeeldingen, nieuwsberichten en evenementen. Layout, kleuren en navigatie blijven buiten `.pages.yml`.
2. **`main` is live.** Werk op een eigen branch per stap en voeg samen via een pull request.
3. **Haal eerst de laatste stand op.** Nijn schrijft via Pages CMS ook naar `main`.
4. **Geen geheimen in de repo.** Sleutels (zoals later die van Mollie) horen in de omgevingsvariabelen van Netlify.
5. **Geen Gemini-koppeling of servergedeelte.** De site heeft die niet nodig.
6. **De oorspronkelijke export** staat op de branch `ai-studio-export`. Pas die nooit aan.
7. Neem het ontwerp van de eerste versie over: kleuren (bordeaux `#5B0117`, donker `#3E0110`, achtergrond `#FAF8F7`) en lettertypen (Fraunces, Plus Jakarta Sans, IBM Plex Mono). Zet ze als variabelen op één plek.
8. Werk in kleine stappen en controleer na elke stap dat `npm run build` slaagt.
9. **Geen pictogrammen of tekens als versiering** (hartjes, pijltjes, emoji). Mare vindt dat onprofessioneel. Alleen het menu-icoon, het kruisje om te sluiten en het uitklappijltje bij vragen blijven.

## Veiligheid (besluit Mare, 14-12-2026)

Geldt voor deze site en voor alles wat we later bouwen. Controleer dit bij elke wijziging.

1. **Geen geheimen in de code of op GitHub.** Geen `.env`-bestanden, sleutels of wachtwoorden in de repo. Sleutels alleen in de omgevingsvariabelen van Netlify, en nooit in code die in de browser draait.
2. **Geen beheerpagina op de site.** Beheer gaat via Pages CMS, Netlify en GitHub, allemaal met eigen inlog (zet tweestapsverificatie aan).
3. **Vertrouw nooit wat uit de browser komt.** Bedragen, prijzen, kortingen en of iets betaald is, controleer je altijd aan de serverkant (bij Mollie via de webhook en de Mollie-API), nooit op basis van de URL of een formulier.
4. **Toon ingevulde tekst nooit als HTML.** Naam, bericht en dergelijke alleen als gewone tekst. `dangerouslySetInnerHTML` alleen voor nieuws uit `src/content`.
5. **Formulieren**: verborgen spamveld (`bot-field`), lengte beperken, en Netlify-spamfilter aan laten.
6. **Geen database, uploads of AI-chat** zonder eerst een apart veiligheidsplan.
7. Beveiligingskoppen staan in `netlify.toml`. Haal ze niet weg.

## Huidige stand (13-12-2026)

- Fase 1 en 2 klaar: de export staat op GitHub, zonder geheimen.
- Fase 3 klaar: beoordeling in `docs/beoordeling-fase-3.md`. Besluit 13-12-2026 (Mare): overzetten naar Astro, met de pagina-indeling van de eerste versie.
- Fase 4: de site draait op Astro. Elke pagina heeft een eigen adres (`src/pages/*.astro`). De React-onderdelen uit de eerste versie staan in `src/views` en `src/components` en worden in de browser actief gemaakt (`client:load`).
- Inhoud staat in `src/content`, per pagina: `voorpagina.json`, `waarom-eerder.json`, `onderzoek.json`, `kom-in-actie.json`, `over-ons.json`, `contact.json`, `doneer.json`, `privacy-cookies.json`, `anbi.json`, `team.json`; de vaste gegevens in `stichting.json`. Sinds 19-12-2026 staan alle teksten van de pagina's daar, niet meer in `src/views`. Woorden tussen `**` worden vet (via `src/components/Rijk.tsx`, nooit als HTML). `src/data/stichting.ts` voegt ze samen. In `.pages.yml` zijn ze ingedeeld zoals het menu van de site. Evenementen (`.md`) en enkele `.json`-lijsten (acties, pakketten, kunstenaars, projecten, feiten, vragen) worden nu niet getoond en staan daarom niet in `.pages.yml`. `src/data/eerderData.ts` leest die bestanden in en legt de vorm vast.
- `.pages.yml` bepaalt wat Nijn in Pages CMS ziet. Voeg je een veld toe aan de inhoud, zet het dan ook daar in, met een Nederlandse naam.
- Formulieren (contact, nieuwsbrief) gaan naar Netlify Forms via `src/lib/formulier.ts`, met een verborgen veld `bot-field` tegen spam. Ze posten naar de vaste kopie `public/__forms.html`; voeg je een veld toe, zet het daar ook in.
- De repo is openbaar (besluit Mare, 13-12-2026), omdat Netlify gratis geen privé-repo van een organisatie bouwt. Er mogen dus nooit geheimen in.
- Netlify en Pages CMS zijn gekoppeld; de site staat live op stichtingeerder.nl (18-12-2026).

## Online doneren (Mollie, 25-12-2026)

- `netlify/functions/doneer-start.mjs` (`/api/doneer`): controleert bedrag (hele euro's, 5 tot 5000) en maakt de betaling bij Mollie. Max. 10 per minuut per apparaat.
- `netlify/functions/doneer-status.mjs` (`/api/doneer-status`): de bedankpagina vraagt de echte status op bij Mollie. Het betaal-id staat in een HttpOnly-cookie, nooit in de URL.
- `netlify/functions/mollie-webhook.mjs` (`/api/mollie-webhook`): haalt de betaling altijd opnieuw op bij Mollie.
- Maandelijks doneren staat uit. Aanzetten kan pas als SEPA-incasso in Mollie is goedgekeurd: `MAANDELIJKS_DONEREN = true` in `src/views/DoneerPage.tsx` en in Netlify `MOLLIE_MAANDELIJKS=aan`.
- Omgevingsvariabelen in Netlify. Een nieuwe of gewijzigde variabele werkt pas na een nieuwe build.
  - Testversies (Previews): `MOLLIE_API_KEY` = gewone testsleutel `test_...` (geheim).
  - Live (Production): `MOLLIE_API_KEY` = geavanceerd toegangstoken `access_...` (geheim), met alleen de rechten `payments.read` en `payments.write`, beperkt tot het websiteprofiel en live. Daarbij `MOLLIE_PROFIEL_ID` = `pfl_...` (niet geheim). Zonder profiel-ID weigert de site een `access_`-token. Testen met een token: `MOLLIE_TESTMODUS=aan`.
  - Gebruik live nooit een gewone `live_`-sleutel: die mag ook terugbetalen.
