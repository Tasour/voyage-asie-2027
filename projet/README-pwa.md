# Carte voyage Asie 2027 (hors-ligne)

Application libre et gratuite (Leaflet BSD-2, Natural Earth domaine public, OpenStreetMap ODbL). Aucun serveur, aucune donnée envoyée.

## Option 1 : fichier unique
Ouvrez `Carte voyage Asie 2027 hors-ligne.html` dans le navigateur du téléphone. Marche hors-ligne, sans installation.

## Option 2 : application installable (PWA), hébergement gratuit
1. Créez un dépôt GitHub (public ou privé selon votre offre), ajoutez le contenu de ce dossier (`index.html`, `sw.js`, `manifest.json`, icônes).
2. Réglages > Pages > Branche `main`, dossier `/ (root)`.
3. Ouvrez l'adresse `https://VOTRE-NOM.github.io/DEPOT/` sur le téléphone, une fois avec du réseau.
4. Menu du navigateur > « Ajouter à l'écran d'accueil » (Android Chrome : « Installer l'application »; iPhone Safari : Partager > « Sur l'écran d'accueil »).
5. Ouvrez-la une fois en ligne : le service worker garde l'appli. Sur la carte : 🗂 > « Préparer tout le voyage » pour garder les tuiles des étapes.

Alternative sans compte : `python3 -m http.server` dans ce dossier, depuis un ordinateur sur le même Wi-Fi (le service worker exige HTTPS ou localhost : cette alternative sert surtout à tester sur l'ordinateur).

## Sauvegarde
Pratique > Mes données : Exporter / Importer (notes, cases, dépenses, taux). Pas de synchronisation automatique entre appareils.

## Limites
Horaires, prix et avis : voir l'onglet Pratique > « Ce qui n'est pas vérifié ».
