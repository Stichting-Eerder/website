# Website Stichting EERDER

De website van Stichting EERDER, gebouwd met [Astro](https://astro.build).

- Lokaal bekijken: `npm install` en daarna `npm run dev`
- Bouwen: `npm run build` (de site komt in de map `dist`)
- Netlify publiceert automatisch alles wat op `main` komt.

Zie `CLAUDE.md` voor de afspraken en `docs/` voor het plan en de beoordeling.

## Waar staat wat

| Map | Wat |
|---|---|
| `src/pages` | De pagina's van de site (één bestand per adres) |
| `src/layouts` | De vaste opbouw van elke pagina: kop, navigatie, voet |
| `src/views` | De inhoud en opmaak per pagina |
| `src/components` | Onderdelen die op meerdere pagina's terugkomen |
| `src/data` | Teksten en gegevens (gaan in een volgende stap naar `src/content`) |
| `public/images` | Foto's en het logo |
