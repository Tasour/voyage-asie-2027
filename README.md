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
