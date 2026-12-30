/* J1 améliorée (30 déc. 2026) : installation réaliste, sieste, dîner tôt Jalan Alor,
   puis un seul trajet Jalan Alor → KLCC pour les Petronas de nuit. */
(function(){
var d=DAYS[0];
d.t='Perth → Kuala Lumpur · installation, Jalan Alor, Petronas de nuit';
d.food=[130,'MYR'];
d.focus=[3,4,5,6,7,8,9];
d.pts=[
 {nm:'Parking de l’aéroport de Perth · Long Term L',ll:[-31.9445,115.9670],k:'x',t:'01:00',n:'Réf. CWZCQ · plaque 2CF3WN. Navette Long Term L → T1 (30–40 min avec l’attente).',cp:'CWZCQ'},
 {nm:'Aéroport de Perth (PER) · T1',ll:[-31.9403,115.9669],k:'a',t:'01:40',n:'Café/encas à emporter avant l’embarquement ; gourde remplie après la sécurité. Vol AirAsia AK605 de 04:40 (PNR NJPWKH), 3 h avant, bagage 20 kg, enregistrement fermé 60 min avant.'},
 {nm:'Aéroport KLIA2 (T2)',ll:[2.7395,101.6870],k:'a',t:'10:20',d:'Vol AK605 04:40 → 10:20. Immigration, bagages, retrait RM, eSIM/SIM, Grab. MDAC faite et hors-ligne.'},
 {nm:'Hôtel · Upstairs Downstairs (dépôt des bagages)',ll:[3.1434508,101.72843],k:'s',t:'≈ 12:15–12:45',d:'Grab KLIA2 → hôtel (50–70 min). Demande de dépôt à réactualiser pour 12:30 (l’ancienne demande indiquait 11:00) : ⏳ en attente de réponse. Check-in indicatif 14:00, non confirmé sur Booking. Plan B : consigne KLIA2 ou déjeuner avec les sacs.'},
 {nm:'Déjeuner Kampung Pandan / Maluri',ll:[3.1434508,101.72843],k:'f',t:'≈ 12:45',d:'Déjeuner léger près de l’hôtel (kopitiam, hawker), avec les sacs si le dépôt n’est pas possible.',c:[50,'MYR']},
 {nm:'Hôtel · Upstairs Downstairs (check-in, douche, sieste)',ll:[3.1434508,101.72843],k:'s',t:'14:00 → 16:15',d:'Check-in indicatif 14:00–15:00 (à confirmer), douche, sieste 60–90 min. Réveil à 16:15. Ne rien programmer d’ambitieux.'},
 {nm:'Bukit Bintang · balade',ll:[3.1466,101.7106],k:'v',t:'17:15',d:'Grab hôtel → Bukit Bintang (10–15 min). Photos, Lot 10 / Changkat, atmosphère.'},
 {nm:'Jalan Alor · dîner de rue',ll:[3.1458,101.7087],k:'f',t:'18:00',d:'Dîner tôt avant la foule : satay, poisson grillé, char kway teow, durian si saison. Compter ≈ RM 80 pour 2, cash. Eau scellée.',c:[80,'MYR']},
 {nm:'KLCC Park · Petronas de nuit',ll:[3.1579,101.7117],k:'v',t:'19:25',d:'Marche 20 min depuis Jalan Alor (1,4 km) ou Grab s’il pleut. Coucher du soleil ≈ 19:20. Fontaines du lac Symphony à 20:00 et 21:00. Photos depuis l’Esplanade et le parc. Skybridge non prévu (option payante, à réserver).'},
 {nm:'Retour à l’hôtel (Kampung Pandan)',ll:[3.1434508,101.72843],k:'s',t:'21:20',d:'Grab KLCC → hôtel (10–15 min). Douche, eau, préparer le sac J2 (Batu Caves, départ 06:45), charger les appareils.'}
];
d.legs=[
 {a:0,b:1,m:'bus',nm:'Navette Long Term L → T1',dur:'30–40 min',c:[0,'MYR']},
 {a:1,b:2,m:'fl',nm:'Vol AirAsia AK605 (04:40 → 10:20)',dur:'5 h 40',c:[0,'MYR'],rv:1,w:'Réservé · payé 1 174 AUD · PNR NJPWKH · bagage 20 kg.',cp:'AK605 · PNR NJPWKH',p:[[-31.9403,115.9669],[2.7395,101.6870]]},
 {a:2,b:3,m:'grab',nm:'Grab KLIA2 → Upstairs Downstairs',dur:'50–70 min',c:[85,'MYR'],n:'≈ RM 70–100 selon trafic ; suivre les panneaux e-hailing dans l’app.',p:[[2.7395,101.6870],[3.0000,101.6500],[3.1000,101.7000],[3.1434508,101.72843]]},
 {a:3,b:4,m:'walk',nm:'À pied',dur:'2 min',c:[0,'MYR']},
 {a:4,b:5,m:'walk',nm:'À pied',dur:'2 min',c:[0,'MYR']},
 {a:5,b:6,m:'grab',nm:'Grab hôtel → Bukit Bintang',dur:'10–15 min',c:[12,'MYR'],n:'≈ RM 10–15.'},
 {a:6,b:7,m:'walk',nm:'À pied',dur:'5 min',c:[0,'MYR']},
 {a:7,b:8,m:'walk',nm:'Jalan Alor → KLCC Park à pied (1,4 km)',dur:'20 min',c:[0,'MYR'],n:'Ou Grab 8–12 min s’il pleut.'},
 {a:8,b:9,m:'grab',nm:'Grab KLCC → hôtel',dur:'10–15 min',c:[15,'MYR'],n:'≈ RM 12–18.'}
];
d.alerts=[
 'Dépôt des bagages vers 12:30 : demande à réactualiser, en attente de confirmation. Check-in indicatif 14:00 (non confirmé sur Booking).'
];
d.tips=[
 'MDAC Malaisie : à remplir entre le 31 déc. et le 2 janv. (gratuit), puis garder la capture hors-ligne.',
 'Installer Grab + eSIM avant le départ ; ajouter une carte bancaire et prévoir du cash RM pour Jalan Alor.',
 'Check-in indicatif 14:00 (non confirmé), douche et sieste 60–90 min : ne rien programmer d’ambitieux.',
 'Jalan Alor : dîner tôt à 18:00, plus calme ; eau scellée ; ≈ RM 80 pour 2.',
 'Pluie : Grab Jalan Alor → KLCC ou abri à Suria KLCC. Budget J1 réaliste : ≈ RM 230–280 pour 2 hors hôtel/vol.'
];
d.book=[
 'MDAC Malaisie faite et hors-ligne (31 déc.–2 janv.)',
 'Message à l’hôtel pour confirmer le dépôt des bagages vers 12:30'
];
})();
