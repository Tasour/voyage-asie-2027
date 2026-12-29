# Carte voyage Asie 2027 (3 → 29 janvier)

- `Carte voyage Asie 2027 hors-ligne.html` : l'appli complète en un seul fichier. Double-clic pour l'ouvrir (PC) ; fonctionne hors-ligne, sauf les tuiles de carte en ligne et les photos Wikipedia (mises en cache après une première visite avec du réseau).
- `pwa/` : la version installable sur téléphone. À mettre sur un hébergement https gratuit (Netlify Drop, GitHub Pages, Cloudflare Pages), puis « Installer l'application » / « Sur l'écran d'accueil ». Ouvrir une fois avec du réseau avant de partir.
- `source/` : le code (données `d_*.js`, `app.js`, `app.css`, `tpl.html`) et `assemble.py` pour régénérer le HTML (`python3 assemble.py`, depuis ce dossier ; le fichier produit est `voyage.html`, écrit dans le dossier parent). `snap.js` recalcule les tracés routiers (`node snap.js`).
- `tests/` : scripts Playwright utilisés pour vérifier l'appli.

Dernière mise à jour : billets de transport du 29 déc. (bus, vans, navettes), mosquée Ubudiah retirée.
