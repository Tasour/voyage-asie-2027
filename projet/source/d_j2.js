/* J2 améliorée (30 déc. 2026) : Batu Caves tôt, KTM jusqu'à Bank Negara,
   temple visité avant la pause de l'après-midi, pause hôtel et préparatifs du bus. */
(function(){
var d=DAYS[1];
d.t='KL culturel · Batu Caves, Merdeka, Chinatown';
d.food=[145,'MYR'];
d.pts=[
 {nm:'Hôtel · Upstairs Downstairs',ll:[3.1434508,101.72843],k:'s',t:'06:45',d:'Grab à commander à 06:45 (35–45 min, ≈ RM 30–35). Petit-déjeuner rapide à emporter avant le départ ; gourde remplie.'},
 {nm:'Batu Caves',ll:[3.2374,101.6839],k:'v',t:'07:25–09:15',d:'Grotte du temple gratuite, 272 marches, statue de Murugan. Épaules et genoux couverts, pas de nourriture en main (singes), eau. Dark Cave fermée au public depuis 2019. Arriver avant 9:00.'},
 {nm:'Dataran Merdeka',ll:[3.1488,101.6935],k:'v',t:'≈ 10:10',d:'Sultan Abdul Samad Building, confluence des rivières, photos. KTM Komuter Batu Caves → Bank Negara (≈ 30 min) puis 15 min à pied.'},
 {nm:'Masjid Jamek',ll:[3.1494,101.6960],k:'v',t:'11:00',d:'Visite non-musulmans 10:00–12:30 (fermé le vendredi), entrée libre, tenue couvrante (robe et voile prêtés). Vérifier les horaires de prière sur place.'},
 {nm:'Sri Mahamariamman Temple',ll:[3.1433851,101.6964976],k:'v',t:'12:00',d:'Temple hindou le plus ancien de KL (se déchausser, tenue couvrante). Visite avant la pause possible de l’après-midi (fermeture 13:00–16:00 selon les guides).'},
 {nm:'Déjeuner + Central Market / Petaling Street',ll:[3.1445,101.6962],k:'f',t:'12:45–14:30',d:'Chinatown, kopitiam, Hokkien mee, air mata kucing ; Central Market climatisé.',c:[60,'MYR']},
 {nm:'Hôtel · pause et repos',ll:[3.1434508,101.72843],k:'s',t:'15:00–17:15',d:'Grab Central Market → hôtel (15–20 min, ≈ RM 15). Douche, repos, lessive éventuelle, eau. Éviter Grab entre 17h et 19h.'},
 {nm:'Dîner Kampung Pandan / Maluri',ll:[3.1434508,101.72843],k:'f',t:'18:00',d:'Dîner léger près de l’hôtel (zone approximative autour de l’hôtel).',c:[70,'MYR'],ap:1},
 {nm:'Hôtel · préparatifs bus et coucher',ll:[3.1434508,101.72843],k:'s',t:'19:30–21:30',d:'Sacs 40 L/55 L, billet bus V5Z8EJ59 hors-ligne, polaire pour la clim, réveil 06:00, Grab 07:00 vers TBS. Coucher tôt.'}
];
d.legs=[
 {a:0,b:1,m:'grab',nm:'Grab hôtel → Batu Caves',dur:'35–45 min',c:[32,'MYR'],n:'≈ RM 30–35 ; partir à 06:45.',p:[[3.1434508,101.72843],[3.18,101.70],[3.2374,101.6839]]},
 {a:1,b:2,m:'tr',nm:'KTM Komuter Batu Caves → Bank Negara + marche 15 min',dur:'45–50 min',c:[5.2,'MYR'],n:'≈ RM 2,60/pers. (≈ RM 5,20 pour 2) + 15 min à pied jusqu’à Dataran Merdeka. Plan B : Grab ≈ RM 25–30.',p:[[3.2374,101.6839],[3.2000,101.6800],[3.1700,101.6900],[3.1550,101.6920],[3.1488,101.6935]]},
 {a:2,b:3,m:'walk',nm:'À pied',dur:'8 min',c:[0,'MYR']},
 {a:3,b:4,m:'walk',nm:'À pied',dur:'10 min',c:[0,'MYR']},
 {a:4,b:5,m:'walk',nm:'À pied',dur:'2 min',c:[0,'MYR']},
 {a:5,b:6,m:'grab',nm:'Grab Central Market → hôtel',dur:'15–20 min',c:[15,'MYR'],n:'Éviter 17–19 h ; ≈ RM 12–18.',p:[[3.1445,101.6962],[3.1300,101.7100],[3.1434508,101.72843]]},
 {a:6,b:7,m:'walk',nm:'À pied',dur:'2 min',c:[0,'MYR']},
 {a:7,b:8,m:'walk',nm:'À pied',dur:'2 min',c:[0,'MYR']}
];
d.alerts=[
 'Sri Mahamariamman Temple : fermeture possible entre 13:00 et 16:00 selon les guides → visite avancée à 12:00.'
];
d.tips=[
 'Batu Caves : épaules et genoux couverts, pas de nourriture en main (singes), eau et crème solaire. Dark Cave fermée au public depuis 2019.',
 'KTM Komuter : fréquence 20–30 min ; vérifier l’horaire en gare ou dans l’app. Plan B : Grab Batu Caves → Dataran Merdeka ≈ RM 25–30.',
 'Masjid Jamek : visite non-musulmans 10:00–12:30 (fermé le vendredi), tenue couvrante, robe et voile prêtés.',
 'Sri Mahamariamman : passer avant 13:00 ou après 16:00 ; se déchausser ; tenue couvrante.',
 'Ce soir : sacs prêts pour le bus de 08:15 (billet V5Z8EJ59 hors-ligne), polaire pour la clim, réveil 06:00 et Grab 07:00. Éviter Grab entre 17h et 19h.'
];
d.book=[
 '✅ Bus TBS → Tanah Rata 5 janv. 08:15 réservé (V5Z8EJ59 · 35,48 AUD · arrêt TBS)',
 'Réveil 06:00 ; billet 12Go hors-ligne + Grab hôtel → TBS à 07:00'
];
})();
