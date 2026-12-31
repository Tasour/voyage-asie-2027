# Voyage Asie 2027 — carte et guide en direct hors-ligne

PWA installable pour le voyage Malaisie · Thaïlande · Cambodge (3 → 29 janvier 2027).

- Application : https://tasour.github.io/voyage-asie-2027/
- Fonctionne hors-ligne après une première ouverture en ligne (service worker + tuiles et photos en cache).
- Aucun serveur : notes, coches, dépenses et sauvegardes restent sur l'appareil.

## Interface

L'application tourne autour de la carte et de 4 boutons :

- **📅 Aujourd'hui** : guide en direct — prochaine étape, compte à rebours, progression, timeline tactile, hôtel du soir, options GetYourGuide S et A repliées.
- **🗺 Carte** : carte plein écran, étapes, hôtels, bibliothèque A/B/C et tracés OSRM exacts.
- **🎫 Résa** : réservations et fiches détaillées (PNR, PIN, téléphones, horaires, GPS, paiements).
- **⋯ Plus** : Essentiel (urgences, formalités, santé, réglages, export/import) et Budget.

Les fiches waypoint (photos, histoire, accès, anecdotes, conseils, sources) s'ouvrent au clic sur la carte ou depuis la timeline.

## Dépôt

- Racine : la PWA déployée (`index.html`, `sw.js`, `manifest.json`, icônes).
- `projet/source/` : sources de l'application et données embarquées.
- `projet/pois/` : scripts de génération des tracés, bibliothèque et POI.
- `projet/activites/` : base GetYourGuide filtrée et benchmark S/A/B/C/D.
- Les archives de travail, caches, contenus bruts et anciens générateurs sont conservés hors dépôt dans `../voyage-asie-2027-atelier/`.

## Crédits

Leaflet (BSD-2), Natural Earth (domaine public), OpenStreetMap (ODbL), Wikipédia / Wikivoyage (CC BY-SA), photos Wikimedia Commons avec crédits dans les fiches.


## Tests

Suite complète reproductible (Playwright Chromium, locale ou en ligne) :

```bash
node tests/run-all.mjs            # build local (serveur 8791)
node tests/run-all.mjs --online   # https://tasour.github.io/voyage-asie-2027/
```

Couvre les données, la navigation, l’agenda, les formulaires, la matrice mobile 320→430 px, le mode sombre, le hors-ligne, la sécurité du portillon, le service worker, l’accessibilité et les captures. Rapport JSON : `tests/rapport.json`.
