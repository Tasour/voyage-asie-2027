# Voyage Asie 2027 — carte et carnet hors-ligne

Application web installable (PWA) pour le voyage Malaisie · Thaïlande · Cambodge (3 → 29 janvier 2027).

- Application : https://tasour.github.io/voyage-asie-2027/
- Fonctionne hors-ligne après une première ouverture en ligne (service worker + tuiles mises en cache).
- Installable sur Android (« Installer l'application ») et iPhone (Partager → « Sur l'écran d'accueil »).
- Aucun serveur : toutes les données de voyage restent dans le navigateur. Exporter/importer depuis l'onglet Pratique.

## Contenu du dépôt

- Racine : la PWA déployée (`index.html`, `sw.js`, `manifest.json`, icônes).
- `projet/` : archive du projet (version fichier unique hors-ligne, `source/`, `tests/`, trace `v01trace.json`).

## Mise à jour du 30 décembre 2026

Toutes les réservations vérifiées (13 hébergements, 5 vols, 8 billets 12Go, transferts, parking) sont dans l'onglet Résa avec références, PIN/PNR, téléphones, horaires, GPS et statuts de paiement. `d_audit.js` applique ces corrections par-dessus les données d'origine.

## Crédits

Leaflet (BSD-2), Natural Earth (domaine public), OpenStreetMap (ODbL), Wikipédia (photos mises en cache).

## POI touristiques — bibliothèque A/B/C + enrichissements OSM/Wikivoyage

- Les cercles de la carte sont la **Bibliothèque** (`lib.json`) : niveau A rouge (incontournable), B orange (à voir), C gris (option).
- Les fiches sont enrichies par correspondance nom + proximité avec OpenStreetMap (ODbL) et Wikivoyage (CC BY-SA 4.0, Wikivoyage contributors).
- Chaque étape du programme affiche, dans la timeline, les suggestions de la bibliothèque autour d’elle (A/B visibles, C dans un dépliant gris).
- Les suggestions A/B (et C si le calque gris est activé) sont tracées sur la carte en pointillés depuis l’étape d’ancrage, avec marqueurs et popups ; le partage/impression du jour inclut ces détours.
- Chaque groupe A/B est ordonné par **optimisation exacte** (durée puis distance) et son trajet exact est calculé via OSRM FOSSGIS (`foot` en centre-ville, `car` au-delà), avec cache local.
- Le planning affiche l’ordre (`1.`, `2.`, …), les temps/distance par tronçon et la carte trace la géométrie exacte.
- Les **legs continus du programme** (marche, Grab, tuk-tuk, van, bus, vélo, jeep) utilisent aussi les tracés routiers exacts OSRM (`projet/source/d_legroutes.js`, 127 legs routés) ; vols, ferries, bateaux et trains conservent leur tracé propre.
- Régénérer les tracés continus : `cd projet/pois && node build-legroutes.mjs` (cache dans `cache/routes/`).
- Régénérer les suggestions et itinéraires : `cd projet/pois && node build-libprog.mjs` → `projet/source/d_libprog.js`.
- Outils MCP ajoutés : `route_osm`, `route_matrix`, `optimize_itinerary` (redémarrer OpenCode pour les charger).
- MCP local `organic-maps` : OSM/Wikivoyage + exports KMZ/GeoJSON/GPX (outil `export_organicmaps`, fichiers dans `projet/pois/exports/`).

## POI touristiques (OpenStreetMap + Wikivoyage)

- Onglet Jour : section repliable « À voir autour » (top 12 autour des étapes du jour), sources OpenStreetMap (ODbL) et Wikivoyage (CC BY-SA 4.0, Wikivoyage contributors).
- Export Organic Maps : `projet/pois/exports/voyage-asie-2027-pois.kmz` (1 188 lieux, dossiers par ville), plus GeoJSON et GPX.
- MCP local `organic-maps` : `~/.config/opencode/mcp-organic-maps/server.mjs` (tools `pois_osm`, `wikivoyage_page`, `wikivoyage_listings`, `pois_merged`, `export_organicmaps`).
- Régénérer : `cd projet/pois && node fetch-pois.mjs` (cache dans `cache/`, puis `projet/source/d_pois.js` et exports).
