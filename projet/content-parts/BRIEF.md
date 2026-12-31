# Brief rédaction fiches waypoints (Voyage Asie 2027)

Objectif : produire des fiches éditoriales françaises, factuelles et sourcées pour chaque waypoint d'un lot.
Sortie : un seul fichier `projet/content-parts/content-<LOT>.json` (tableau JSON). Ne modifier AUCUN autre fichier.

## Format exact d'une entrée
```json
{
  "id": "kl-lib-Batu Caves-3.2374",
  "n": "Batu Caves",
  "x": "Histoire et contexte en 2–4 phrases précises (époque, fondateur, style, fonction, événement).",
  "a": "Accès concret : quartier, rue/station, temps à pied ou tuk-tuk/Grab, coordonnées, entrée.",
  "p": "Infos pratiques : horaires, tarif, durée conseillée, réservation, tenue, fermetures.",
  "an": "Une anecdote ou particularité spécifique et vérifiable (pas une généralité).",
  "t": ["Conseil de visite concret 1", "Conseil de visite concret 2"],
  "sources": [{"url": "https://...", "titre": "..."}]
}
```

## Règles impératives
- Utiliser exactement l'`id` et le `n` de `assign-<LOT>.json`.
- Rédiger en français, 4 blocs obligatoires : `x`, `a`, `p`, `an`, et au moins 2 conseils `t`.
- Chaque affirmation doit être vérifiée par une source web (Wikipédia, Wikivoyage, site officiel, office de tourisme, UNESCO, etc.). `sources` doit contenir au moins une URL.
- Interdit : « Description non disponible », « Vérifiez horaires », « à voir », « incontournable » sans fait précis, texte générique, invention d'horaires/adresses/prix.
- Si un lieu est obscur et qu'aucune information fiable n'est trouvable : ne pas inventer ; omettre l'entrée et le signaler dans le résumé final.
- Ne pas recopier mot pour mot de longs passages : reformuler en style guide de voyage.
- Utiliser les fichiers existants comme point de départ si utile :
  - `projet/content-parts/assign-<LOT>.json` (liste des waypoints à couvrir)
  - `projet/source/lib.json` (nom, coordonnées, niveau)
  - `projet/source/d_wpcontent_auto.js` (extraits Wikipédia existants)
  - `projet/source/d_wpcontent.js` (fiches manuelles existantes)
- Travailler par lots internes de 10 waypoints ; écrire le fichier JSON au fur et à mesure (JSON valide) pour ne rien perdre.
- À la fin : vérifier que le JSON est valide (`python3 -m json.tool`) et répondre avec le nombre d'entrées produites, le nombre omises et leur liste.

## Exemple de bonne entrée
```json
{"id":"siemreap-lib-East Mebon-13.4466","n":"East Mebon","x":"Temple-montagne du Xe siècle construit par Rajendravarman II et dédié à Shiva, au centre de l'ancien East Baray.","a":"Sur le Grand Circuit, entre Ta Som et Pre Rup, à 15 min en tuk-tuk d'Angkor Thom ; arrêt au pied du tertre.","p":"Inclus dans le Pass Angkor 3 jours ; prévoir 30 à 45 min ; eau recommandée, pas de restauration sur place.","an":"Les éléphants sculptés aux angles du tertre rappellent que le temple était une île au milieu du réservoir.","t":["Montez tôt pour la lumière et éviter la foule.","Approchez-vous des éléphants côté nord, mieux conservés."],"sources":[{"url":"https://en.wikipedia.org/wiki/East_Mebon","titre":"Wikipedia — East Mebon"}]}
```
