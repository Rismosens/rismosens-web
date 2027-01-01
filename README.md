# Rismosens Pest Control – website

Statisk hjemmeside til Netlify. Ingen afhængigheder – kun Node.

```
node build.mjs      # bygger sitet til dist/
npm run dev         # bygger og viser sitet lokalt
```

## Her retter du tingene

| Hvad | Hvor |
| --- | --- |
| Tekster og priser på skadedyrssiderne | `src/pests.mjs` |
| Forside, prisliste, naturpleje, vintertjeneste, om Jes, kontakt | `build.mjs` |
| Udseende | `src/assets/site.css` |
| Beregnere (rotter, pris, rydning, sne, skadedyrsguide) | `src/assets/site.js` |
| Billeder | `src/assets/img/` |

Priserne står tre steder: `PR` i `build.mjs` (prislisten), `src/pests.mjs` (de enkelte sider) og prisberegneren i `build.mjs`/`site.js`.

## Netlify

`netlify.toml` sætter build-kommando (`node build.mjs`) og publish-mappe (`dist`).
Kontaktformularen bruger Netlify Forms (formularnavn `kontakt`) – slå e-mail-notifikation til under *Forms* i Netlify.
Domænet er sat til `https://www.rismosens.dk` i toppen af `build.mjs` (bruges til canonical, sitemap og strukturerede data).
