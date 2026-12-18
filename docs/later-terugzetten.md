# Later terugzetten

Wat bewust (tijdelijk) van de site is gehaald, en hoe het terug kan. Bijgewerkt 18-12-2026.
Schermafbeeldingen staan in de projectmap van Mare (`later/`).

## Eerst (wacht op de stichting)

1. **Betaalscherm met bedragen** (doneerpagina). Mare vond dit "echt super goed" en wil het precies zo terug.
   - Hoe het eruitzag: keuze Particulier / Bedrijf of grotere gift, Eenmalig / Maandelijks,
     bedragknoppen € 15, € 25, € 50, € 100, een vrij bedrag, naam en e-mailadres, en de knop
     "Ga verder met eenmalige donatie van € 25". Rechts: Besteding van donaties en "Liever als bedrijf bijdragen?".
   - Code: `git show 5bdffe4:src/views/DoneerPage.tsx` (laatste versie vóór de ombouw in commit 4c61417).
   - Terugzetten pas met een echte betaalkoppeling (Mollie, of een Rabo-betaalverzoek per bedrag).
     Bedrag en betaalstatus altijd aan de serverkant controleren (zie Veiligheid in CLAUDE.md).
   - Tot die tijd: melding "Online doneren komt eraan" (tekst in `stichting.json`, veld `betaalkoppelingUitleg`, bewerkbaar in Pages CMS).
2. **Welk onderzoek we steunen** (onderzoeksregister op Waarom EERDER?, `#onderzoek`).
   - Stond er als "Transparant projectregister" met kaarten per project (titel, onderzoeksgroep, bedrag, status).
   - Code: `git show 5bdffe4:src/views/OnderzoekPage.tsx`; inhoud in `src/content/onderzoeksprojecten.json`.
   - Terugzetten zodra het bestuur het onderzoek heeft gekozen. Ook weer in `.pages.yml` zetten.

## Kan later terug als de stichting dat wil

- **Nieuws** (overzicht en pagina per bericht). Weg op 16-12 (commit aec2bb5). `/nieuws/` stuurt nu door naar home (`netlify.toml`).
- **Partners** (Over ons). Weg op 16-12 (commit aec2bb5).
- **Nieuwsbrief** (aanmeldveld in de voettekst, Netlify-formulier). Weg op 17-12 (commit 37315e5). Ook weer in `public/__forms.html` zetten.
- **Evenementen / agenda** op Kom in actie. Vervangen door "Werkzaamheden en planning" op 14-12 (commit 22d1563). Berichten staan nog in `src/content/evenementen/`.
- **Acties, bedrijfspakketten en kunstenaars** (Kom in actie: bedrijfseierjacht, eigen actie, kunstactie, eitje tik, zakelijk). Inhoud staat nog in `src/content/acties.json`, `bedrijfspakketten.json`, `kunstenaars.json`.
- **Veelgestelde vragen**. Inhoud in `src/content/veelgestelde-vragen.json`.
- **Donatieteller** (opgehaald bedrag). Inhoud in `src/content/donatieteller.json`. Alleen met echte cijfers.
- **Blok "Help mee!"** op de voorpagina. Weg op 17-12 (commit bc6a8d1).
- **IBAN en jaarverslag**: velden staan klaar in Pages CMS (Gegevens van de stichting, ANBI-pagina); ze verschijnen vanzelf zodra ze zijn ingevuld.
- **Teksten van Contact, Doneer, Privacy en Cookies in Pages CMS**: staan nu nog vast in `src/views`.

## Bewust niet (besluit stichting 16-12)

Geen telefoonnummer, geen statuten, het adres zo min mogelijk.
