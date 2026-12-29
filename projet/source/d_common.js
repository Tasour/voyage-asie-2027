/* Données communes : taux, optimiseur de trajets, réservations, frontières, pratique */
window.RATES={USD:1,MYR:0.239,THB:0.0294,AUD:0.66}; window.FXNOTE='THB et MYR : taux du 15 déc. 2026 (1 USD = 34,05 THB = 4,18 MYR). AUD : sources contradictoires (≈ 0,64 à 0,70 USD) : valeur indicative 0,66, à corriger dans l’appli.'; /* valeur en USD d’une unité — modifiables dans l’appli */

/* Optimiseur : coût POUR 2, h = durée porte-à-porte en heures, e = confort/facilité 1-5, r = risque 0 faible / 1 modéré / 2 élevé */
window.OPT={
L01:{t:'KLIA → Kuala Lumpur',d:1,o:[
 {nm:'Grab direct (prix fixe)',c:[100,'MYR'],h:1,e:5,r:0},
 {nm:'KLIA Ekspres + Grab',c:[125,'MYR'],h:1,e:4,r:0},
 {nm:'Bus aéroport + Grab',c:[41,'MYR'],h:1.7,e:3,r:0}]},
L02:{t:'KL → Tanah Rata (Cameron)',d:3,o:[
 {nm:'Bus TBS → Tanah Rata',c:[80,'MYR'],h:4.5,e:4,r:0,n:'départs 8h-14h'},
 {nm:'Grab / voiture privée',c:[450,'MYR'],h:3.5,e:5,r:0}]},
L03:{t:'Tanah Rata → Ipoh',d:5,o:[
 {nm:'Bus direct',c:[36,'MYR'],h:2.5,e:3,r:0,n:'peu de départs'},
 {nm:'Grab',c:[160,'MYR'],h:2,e:5,r:0}]},
L04:{t:'Ipoh → George Town (Penang)',d:7,o:[
 {nm:'ETS + ferry',c:[83,'MYR'],h:3,e:5,r:0,n:'gare centrale, ponctuel'},
 {nm:'Bus Ipoh → Penang Sentral + ferry',c:[43,'MYR'],h:3.5,e:3,r:0},
 {nm:'Grab',c:[220,'MYR'],h:2.3,e:5,r:0}]},
L05:{t:'Penang → Krabi (FRONTIÈRE)',d:9,o:[
 {nm:'A · Ferry + Komuter + navette + minivan',c:[26,'MYR'].concat([]),c2:[[26,'MYR'],[1000,'THB']],h:10,e:2,r:1,n:'plan du guide · couloir Sadao–Hat Yai'},
 {nm:'B · Minivan direct Penang → Hat Yai + Krabi',c2:[[280,'MYR'],[900,'THB']],c:[280,'MYR'],h:9.5,e:3,r:1,n:'même couloir'},
 {nm:'C · Vol Penang → Phuket + minivan Krabi',c2:[[40,'MYR'],[130,'USD'],[700,'THB']],c:[130,'USD'],h:6,e:5,r:0,n:'vol à confirmer le 11 janv.'}]},
L06:{t:'Krabi → Khao Sok',d:11,o:[
 {nm:'Minivan public',c:[800,'THB'],h:3,e:4,r:0},
 {nm:'Taxi privé',c:[2500,'THB'],h:2.5,e:5,r:0}]},
L08:{t:'Quai du lac → aéroport de Surat Thani',d:13,o:[
 {nm:'Bus / minivan public via Phanom',c:[200,'THB'],h:2.7,e:2,r:0,n:'marge ≥ 3 h avant vol'},
 {nm:'Transfert partagé de l’opérateur',c:[700,'THB'],h:2.2,e:4,r:0},
 {nm:'Taxi privé depuis le quai',c:[2000,'THB'],h:1.8,e:5,r:0}]},
L09:{t:'Surat Thani → Bangkok',d:13,o:[
 {nm:'Vol (bagage 20 kg)',c:[4000,'THB'],h:3.5,e:5,r:0},
 {nm:'Train de nuit couchette',c:[3600,'THB'],h:12,e:2,r:0,n:'perd la soirée'}]},
L10:{t:'Bangkok → Siem Reap',d:17,o:[
 {nm:'Vol (seule voie : frontière fermée)',c:[150,'USD'],h:3.5,e:5,r:0},
 {nm:'Terre via Aranyaprathet–Poipet',c:[70,'USD'],h:11,e:1,r:2,n:'FERMÉE depuis juin 2025 ; zone déconseillée'}]},
L11:{t:'Aéroport SAI → Siem Reap',d:17,o:[
 {nm:'Taxi prépayé / hôtel',c:[28,'USD'],h:1,e:5,r:0},
 {nm:'PassApp / Grab',c:[22,'USD'],h:1,e:4,r:0},
 {nm:'Tuk-tuk',c:[35,'USD'],h:1.3,e:3,r:0}]},
L12:{t:'Angkor (tuk-tuk ou vélo)',d:18,o:[
 {nm:'Tuk-tuk à la journée',c:[25,'USD'],h:0,e:5,r:0},
 {nm:'Vélo (2 pers.)',c:[6,'USD'],h:0.8,e:2,r:0,n:'Petit Circuit seulement ; chaleur, route de nuit au lever du soleil'},
 {nm:'Vélo électrique (2 pers.)',c:[28,'USD'],h:0.4,e:3,r:0}]},
L13:{t:'Siem Reap → Battambang',d:21,o:[
 {nm:'Bus local',c:[14,'USD'],h:3.8,e:3,r:0},
 {nm:'Bus confort (Giant Ibis…)',c:[24,'USD'],h:3.5,e:4,r:0},
 {nm:'Taxi privé',c:[65,'USD'],h:3,e:5,r:0}]},
L14:{t:'Battambang → Chi Phat',d:23,o:[
 {nm:'Bus direct → Koh Kong + bateau (non confirmé)',c:[54,'USD'],h:9,e:2,r:1,n:'aucun bus direct trouvé ; zone dans les 50 km de la frontière'},
 {nm:'Chauffeur privé + bateau',c:[260,'USD'],h:7,e:5,r:1},
 {nm:'Via Phnom Penh (2 jours)',c:[75,'USD'],h:14,e:2,r:0,n:'scénario B (par défaut) : aucun bus direct confirmé'}]},
L15:{t:'Chi Phat → Kampot',d:25,o:[
 {nm:'Bateau + minivan',c:[44,'USD'],h:7.5,e:3,r:0}]},
L16:{t:'Kampot → La Plantation',d:26,o:[
 {nm:'Vélo (2 pers.)',c:[6,'USD'],h:1,e:3,r:0},
 {nm:'Tuk-tuk privé',c:[28,'USD'],h:0.7,e:5,r:0}]},
L17:{t:'Kampot → Phnom Penh',d:27,o:[
 {nm:'Bus',c:[18,'USD'],h:3.5,e:4,r:0},
 {nm:'Taxi privé',c:[70,'USD'],h:3,e:5,r:0}]},
L18:{t:'Phnom Penh → Kratie',d:29,o:[
 {nm:'Bus',c:[24,'USD'],h:5.5,e:3,r:0},
 {nm:'Minivan',c:[24,'USD'],h:5,e:2,r:0},
 {nm:'Taxi privé',c:[110,'USD'],h:4.5,e:5,r:0}]},
L19:{t:'Kratie → Sen Monorom',d:30,o:[
 {nm:'Minivan',c:[20,'USD'],h:4,e:3,r:0}]},
L20:{t:'Sen Monorom → Phnom Penh',d:32,o:[
 {nm:'Bus / minivan',c:[26,'USD'],h:6,e:3,r:0},
 {nm:'Taxi privé',c:[140,'USD'],h:5,e:5,r:0}]}
};

/* Réservations : id, quoi, quand (échéance), où, coût pour 2, jour lié */
window.BOOK=[
['b1','Visa australien / formalités de rentrée (retour le 29 janv.)','CETTE SEMAINE','Site officiel (Home Affairs)',null,0],
['f1','✈ RÉSERVÉ · Perth T1 4:40 → Kuala Lumpur T2 10:20 (dim. 3 janv., 5 h 40)','FAIT','—',null,1],
['f2','✈ RÉSERVÉ · Penang T1 14:45 → Phuket 14:55 (dim. 10 janv., 1 h 10)','FAIT','—',null,8],
['f3','✈ RÉSERVÉ · Surat Thani T1 15:55 → Bangkok Don Mueang T2 17:10 (ven. 15 janv., 1 h 15)','FAIT','—',null,13],
['f4','✈ RÉSERVÉ · Bangkok Don Mueang T1 15:50 → Siem Reap-Angkor 16:55 (mar. 19 janv., 1 h 05)','FAIT','—',null,17],
['f5','✈ RÉSERVÉ · Phnom Penh Techo 7:20 → KL T2 10:20 puis KL T2 14:10 → Perth T1 19:55 (ven. 29 janv., escale 3 h 50)','FAIT','—',null,27],
['b6','Bus KL (TBS) → Tanah Rata (5 janv., matin)','CETTE SEMAINE','Agrégateurs de bus malaisiens',[80,'MYR'],3],
['b11','Land Rover Mossy Forest (6 janv.)','SOUS 10 JOURS','Via l’hôtel de Tanah Rata',[120,'MYR'],4],
['b5a','Bus Tanah Rata → Ipoh (7 janv.), dès RM 21,30/pers.','LA VEILLE','Guichet / agrégateur',[43,'MYR'],5],
['b5','Trains Ipoh → Kuala Kangsar → Butterworth (8 janv.) : vérifier d’abord les horaires','CETTE SEMAINE','Appli KTMB',[100,'MYR'],6],
['b14','TDAC Thaïlande (dans les 3 jours avant le 10 janv., arrivée à Phuket)','7-10 JANV.','Site officiel TDAC (gratuit)',[0,'THB'],8],
['b7','Hôtel à Phuket Town (nuit du 10 janv.)','SOUS 10 JOURS','Au choix',[1600,'THB'],8],
['b7b','Minivan / bus Phuket → Ao Nang (11 janv., la veille)','VEILLE','Hôtel ou agence',[700,'THB'],9],
['b16','Minivan Krabi → Khao Sok (13 janv.)','VEILLE','Hôtel ou agence',[800,'THB'],11],
['b10','Raft house Cheow Lan (14 janv.) — ≈ 95 USD/pers. 2j/1n budget, 4 repas inclus, hors parc (320 THB)','SOUS 10 JOURS','Opérateur de Khao Sok',[7000,'THB'],12],
['b12','Assurance voyage (numéro d’urgence 24/7 noté sur papier) + consultation médicale voyage','AVANT LE 31 DÉC.','Médecin voyage / assureur',null,0],
['b13','MDAC Malaisie (3 jours avant l’arrivée du 3 janv.)','31 DÉC.-2 JANV.','imigresen-online.imi.gov.my (site officiel)',[0,'MYR'],1],
['b15','e-Visa Cambodge ≈ 30 USD/pers. + formulaire d’arrivée (dans les 7 jours avant le 19 janv.)','AVANT LE 19 JANV.','Site officiel du gouvernement uniquement',[60,'USD'],17],
['b26','Cirque Phare 20:00 (option, soir du 19 janv.), 38/28/18 USD/pers.','OPTIONNEL','Site officiel de Phare',[76,'USD'],17],
['b17','Pass Angkor 3 jours, 62 USD/pers. : acheté sur place le 20 janv. vers 5:00 (guichet fermé à l’arrivée le 19)','SUR PLACE','Billetterie (carte bancaire/espèces)',[124,'USD'],18],
['b18','Tuk-tuk : chauffeur pour 3 jours à Angkor (18-20)','19 JANV.','Hôtel',[85,'USD'],18],
['b20','Bus Siem Reap → Phnom Penh (23 janv.)','5-10 JOURS AVANT','Hôtel / agrégateur',[30,'USD'],21],
['b21','Bus Phnom Penh → Kampot (26 janv., Giant Ibis 8:00 ou 14:45)','5-10 JOURS AVANT','Hôtel / Giant Ibis',[24,'USD'],24],
['b22','Bus Kampot → Phnom Penh (28 janv., 14:45 de préférence ; PAS le dernier)','5-10 JOURS AVANT','Hôtel / Giant Ibis',[24,'USD'],26],
['b23','Taxi hôtel → aéroport Techo pour le 29 janv. à 4:15','LA VEILLE','Hôtel',[25,'USD'],26]
];

/* Frontières */
window.BORDERS=[
{id:'pb',t:'Padang Besar — Malaisie → Thaïlande (train)',lvl:1,lab:'RISQUE MODÉRÉ',lat:6.6598,lng:100.3205,
 resume:'Le poste de Padang Besar est routinier et très fréquenté. Le sujet, c’est le couloir Sadao – Hat Yai (route et voie ferrée), qui traverse le sud de la province de Songkhla.',
 faits:[
  'Attaques de novembre 2026 : explosions sur des poteaux électriques à Sadao (route Hat Yai–Sadao), Chana (Songkhla), Thung Wa (Satun, 3 élèves blessés) et Yala (10-11 nov.). Cibles : forces de sécurité et infrastructures ; peu de touristes visés.',
  'Avis divergents : le Royaume-Uni déconseille les voyages non essentiels sur la ligne Hat Yai – Padang Besar ; Hat Yai et Sadao ne sont pas dans ses districts rouges. L’Australie (Smartraveller) cible Yala, Pattani, Narathiwat ; une source rapporte un classement « Ne pas voyager » pour toute la province de Songkhla (vérifier en direct).',
  'Hat Yai a subi des attentats par le passé (dont 2012) : éviter d’y passer la nuit.',
  'Fuseau : Thaïlande = Malaisie − 1 h. Le TDAC est obligatoire. Fournir le billet de sortie (Phnom Penh → Perth).',
  'Frais : Komuter RM 11,40/pers. (1h51, départ Butterworth ≤ 8:35 pour la navette de 10:15 TH) ; navette SRT Padang Besar → Hat Yai 50 THB/pers., 2 trains/jour (10:15 et 15:40 heure thaïe), billet au guichet SRT ; immigration sur le quai. Pas d’ETS jusqu’à Padang Besar. Horaires issus d’agrégateurs (2023-2026) : non confirmés par KTMB/SRT.'],
 regle:'Règle de décision : (1) vérifier smartraveller.gov.au la veille ; (2) si « Do not travel » couvre Hat Yai/Sadao, ou si l’assureur exclut la zone, prendre la variante C (vol Penang → Phuket) ; (3) sinon, variante A en pleine journée, arrivée à Krabi avant la nuit, sans nuit à Hat Yai.',
 conseils:['Passer de jour, avec tout le dossier hors-ligne (passeports, TDAC, assurance).','Éviter de rester dans la gare de Hat Yai à la nuit tombée.','Ne pas payer de « frais » aux agents ni aux rabatteurs ; garder les prix affichés (navette 50 THB).','Prévenir l’hôtel de Krabi de l’heure d’arrivée.']},
{id:'thkh',t:'Thaïlande ↔ Cambodge (terre)',lvl:2,lab:'FERMÉE · NE PAS TENTER',lat:13.66,lng:102.56,
 resume:'Aucun poste terrestre n’est ouvert : fermeture thaïlandaise fin juin 2025, cessez-le-feu du 27 décembre 2025, mais le gouvernement thaïlandais a indiqué en novembre 2026 que les points de passage resteraient fermés.',
 faits:[
  'Postes fermés : Poipet–Aranyaprathet, Cham Yeam–Hat Lek, O’Smach–Chong Jom, Pailin–Ban Pakard, Choam–Chong Sa-Ngam.',
  'Conseils officiels : éviter tout voyage à moins de 50 km de la frontière (Australie, Canada) ; le Royaume-Uni déconseille à moins de 20 km (mines, frappes, affrontements).',
  'Itinéraire : le vol Bangkok → Siem Reap/Phnom Penh passe sans aucun risque terrestre. Vols normaux.'],
 regle:'Garder le vol Bangkok → Siem Reap. Billets modifiables ; un billet sortant d’Asie aide aussi à l’entrée en Thaïlande.',
 conseils:['Écarter tout site à moins de 50 km de la frontière (Preah Vihear, Koh Ker, Banteay Chhmar, Anlong Veng…).','Dans l’appli : bandes rouges = 20 km, orange = 50 km ; les points du voyage s’affichent avec la distance.']},
{id:'khz',t:'Cambodge · zone Koh Kong – Chi Phat (côte sud-ouest)',lvl:1,lab:'À SURVEILLER',lat:11.6153,lng:102.984,
 resume:'Koh Kong est à ≈ 10 km du poste fermé de Cham Yeam ; Andoung Teuk à ≈ 40 km ; Chi Phat à ≈ 55-60 km. Le plan passe dans la bande des 50 km.',
 faits:[
  'Dans la bande de 50 km : Koh Kong et Andoung Teuk (déposes de bus). À éviter : séjourner à Koh Kong ville ; privilégier la descente à Andoung Teuk et le bateau vers Chi Phat.',
  'Mines et munitions non explosées : rester sur les chemins avec guide (Chi Phat, Phnom Sampeau).',
  'Vérifier la situation locale avec le centre CBET de Chi Phat la veille ; en cas de tensions, plan B via Phnom Penh.'],
 regle:'Itinéraire par défaut (scénario B) : Battambang → Phnom Penh → Andoung Teuk → Chi Phat, bateau calé sur le bus (≈ 12:30). Ne pas dormir à Koh Kong. Zone dans les 50 km de la frontière : suivre les avis avant le 26 janv.',
 conseils:['Aucune photographie de militaires ou de postes.','Garder le passeport sur soi dans cette zone.']},
{id:'air',t:'Frontières aériennes : KLIA, Bangkok, Siem Reap, Phnom Penh, Perth',lvl:0,lab:'RISQUE FAIBLE',lat:13.41,lng:104.33,
 resume:'Pas de risque particulier : formalités en ligne et vérifications de documents.',
 faits:['Malaisie : MDAC en ligne dans les 3 jours avant l’arrivée.','Thaïlande : TDAC en ligne (3 jours avant) ; e-Visa Cambodge sur le site officiel du gouvernement UNIQUEMENT (nombreux faux sites) ; formulaire d’arrivée Cambodge.','Australie : carte d’arrivée ; biosécurité (semelles, nourriture, poivre de Kampot à déclarer).','Passeports ≥ 6 mois, pages libres. Billets de sortie à portée de main.'],
 regle:'Imprimer ou enregistrer hors-ligne tous les QR codes avant le départ.',conseils:['Deux copies : une dans le téléphone, une dans le sac.']}
];

/* Pratique */
window.PRAT={
urgences:[['Malaisie','999 / 112'],['Thaïlande','191 police · 1155 police touristique · 1669 secours'],['Cambodge','117 police · 119 ambulance'],['Ambassade / DFAT','Voir smartraveller.gov.au (urgence consulaire 24/7)']],
form:['Passeports (≥ 6 mois, pages libres)','Visa australien compatible avec la rentrée du 4 fév.','MDAC Malaisie (31 déc.–2 janv.)','TDAC Thaïlande (8-10 janv.)','e-Visa Cambodge (site officiel du gouvernement uniquement) + formulaire d’arrivée','Assurance voyage (numéro d’urgence 24/7 noté sur papier)','Dossier hors-ligne : scans, billets, e-Visa, polices'],
argent:['Deux cartes dans deux endroits. Les transports se paient en ligne ou en espèces.','Thaïlande : frais fixes par retrait, retirer le maximum en une fois. 500-1 000 THB en liquide à l’entrée.','Cambodge : dollars US neufs, sans déchirure ; petites coupures (1, 5, 10, 20 USD) et riels. Les distributeurs donnent souvent du 50-100 USD, à casser dans un supermarché.','Prévoir 10-15 % d’imprévus. Aucun pourboire aux agents de frontière.'],
sante:['Vaccins et antipaludique : à décider avec un médecin voyage (forêts : Cameron, Khao Sok, Cardamomes, Mondolkiri).','Répulsif DEET 30-50 % ou picaridine, y compris de jour (dengue). Chaussettes hautes en forêt (sangsues).','Rage : ne pas toucher singes et chiens. Morsure : savon 15 min, hôpital sous 24 h.','Eau en bouteille. Sels de réhydratation les jours de trek. Imodium, paracétamol, pansements ampoules.'],
secu:['Vols à l’arraché à moto : téléphone côté intérieur, sac côté trottoir.','Passeports, argent et médicaments dans le 40 L, jamais en soute de bus ou de minivan. Cadenas sur les fermetures.','Applis de taxi (Grab, Bolt, PassApp) plutôt que taxis hélés. Négocier le tuk-tuk avant de monter.','Minivans thaïlandais : sac sur les genoux quand c’est possible, ceinture bouclée.','Grand Palais de Bangkok : ignorer ceux qui annoncent un site « fermé » avant l’entrée.','Drones interdits à Angkor.','Bangkok : surveiller son verre (Khao San, Sukhumvit). Taxi à compteur ou Grab.'],
bag:['Laisser les 55 L à la consigne de l’hôtel à Khao Sok (14 janv.) et à Chi Phat si possible ; lac et trek avec un 40 L.','Minivans et bus : les 55 L en soute, étiquettes visibles, housse de pluie ; les 40 L à bord.','Vêtements respirants, 2 manches longues, pantalon léger, polaire fine (Cameron, Mondolkiri), poncho, chaussures de marche, sandales, chaussettes hautes.','Dry bag 10 L, 2 frontales (Angkor 5h, safari de nuit), batterie externe (cabine), adaptateur universel, cadenas.','Temples : épaules et genoux couverts. Sandales faciles à retirer.'],
mots:[['Merci','Terima kasih','Khop khun khrap / kha','Orkun'],['Combien ?','Berapa ?','Tao rai ?','Tlay pon-man ?'],['Non merci','Tak nak','Mai ao','Ot te'],['Pas épicé','Tak pedas','Mai phet','Ot hal']],
planb:[
['Train de Padang Besar raté ou complet','Minivan jusqu’à Hat Yai (≈ 1h30) ou minivan direct Penang → Hat Yai. Une nuit à Hat Yai est une option de dernier recours ; ou basculer sur la variante C (vol).'],
['Pluies ou inondations dans le sud thaïlandais','Vol Hat Yai → Bangkok, puis Siem Reap ; sauter Krabi et Khao Sok si les routes sont coupées.'],
['Vol Bangkok → Siem Reap indisponible','Vol Bangkok → Phnom Penh, puis inverser le Cambodge (PP → Kampot → Chi Phat → Battambang → Siem Reap → PP).'],
['Chi Phat injoignable ou transfert raté','Dormir à Andoung Teuk, passer par Phnom Penh, ou transfert privé avec chauffeur (≈ 220-310 USD pour un véhicule entier Koh Kong ↔ Battambang).'],
['Fatigue','Retirer Ayutthaya (18 janv.), la cascade de Bou Sraa ou la demi-journée de Railay. Aucune réservation à reporter.'],
['Royal Belum en option','Seulement avec un transfert privé depuis Ipoh et un hébergement qui gère permis, guide et bateau ; à envoyer 10-14 jours avant. Non inclus dans ce plan.']]
};

/* Zone « Sud profond » (approximative, d’après les avis du Royaume-Uni et de l’Australie) */
window.DEEPSOUTH=[[7.12,100.60],[7.12,101.05],[6.98,101.45],[6.60,101.95],[6.20,102.15],[5.80,101.95],[5.60,101.40],[5.75,101.05],[6.10,100.95],[6.40,100.75],[6.70,100.60]];

window.SOURCES=[
['Statut des frontières Thaïlande–Cambodge (14 nov. 2026)','https://cambodiakingdom.com/getting-here/thailand-cambodia-border'],
['Smartraveller · Thaïlande','https://www.smartraveller.gov.au/destinations/asia/thailand'],
['FCDO (Royaume-Uni) · risques régionaux Thaïlande','https://www.gov.uk/foreign-travel-advice/thailand/regional-risks'],
['Attaques du 11 nov. 2026 (Satun, Songkhla)','https://www.nationthailand.com/news/general/40073360'],
['Niveau 4 sud thaïlandais (airtraveler.club)','https://www.airtraveler.club/intel/australias-level-4-travel-advisory-covers-four-southern-thai-provinces/'],
['Train Butterworth–Padang Besar–Hat Yai','https://www.train36.com/butterworth-to-hatyai-train.html'],
['Chi Phat · accès','https://www.chi-phat.org/GettingHere.html'],
['Ferry Langkawi–Satun (variante lente)','https://travel-penang-malaysia.com/satun-langkawi-ferry.html'],
['Vols Penang → Phuket (AirAsia, 2026)','https://newsroom.airasia.com/news/airasia-strengthens-asean-connectivity-with-new-penangphuket-route']
];
