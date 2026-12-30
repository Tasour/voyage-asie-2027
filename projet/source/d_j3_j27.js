/* J3–J27 (30 déc. 2026) : passe de cohérence horaires, repas, pauses, bagages,
   réservations confirmées et vues carte locales. */
(function(){
function D(i){return DAYS[i]}
function pt(i,k,o){Object.assign(D(i).pts[k],o)}
function lg(i,k,o){Object.assign(D(i).legs[k],o)}

/* Corrections transverses */
DAYS.forEach(function(d){
 d.pts.forEach(function(p){
  if(!p.nm)return;
  p.nm=p.nm.replace(/Lil's Inn Hotel|Lil’s Inn Hotel/g,'Li’s Inn')
           .replace(/Bricks Cameron Hostel/g,'BRICKS Cameron Hostel')
           .replace(/Upstairs Downstairs Coliving \(Kampung Pandan\)/g,'Upstairs Downstairs CoLiving Kampung Pandan')
           .replace(/Hôtel · Saran Hotel Krabi Thailand \(nom d’après vos notes\)/g,'Hôtel · Saran Hotel Krabi Thailand');
 });
});
/* Billets 12Go : montants payés réels dans les trajets */
lg(2,1,{c:[35.48,'AUD'],dur:'4–4,5 h',w:'Payé 35,48 AUD · ID V5Z8EJ59 · arrivée à confirmer.'});
lg(4,0,{c:[18.48,'AUD'],w:'Payé 18,48 AUD · ID NP3ANDVS · Unititi Express.'});
lg(5,1,{c:[20.38,'AUD'],w:'Payé 20,38 AUD · ID BUS27b5574a859a4a179 · code SLE1J5QF · arrivée 11:19.'});
lg(8,2,{c:[33.51,'AUD'],w:'Payé 33,51 AUD · ID AAXF9870 · comptoir 28 · arrivée 14:30.'});
lg(20,1,{c:[52.28,'AUD'],w:'Payé 52,28 AUD · ID 12go1797842553850 · arrivée ≈14:45.'});

/* J3 — KL → Cameron Highlands */
(function(){
 var d=D(2);d.food=[110,'MYR'];
 d.pts=[
  {nm:'Hôtel · Upstairs Downstairs CoLiving Kampung Pandan',ll:[3.1434508,101.72843],k:'s',t:'07:00',d:'Départ avec les sacs. Grab à commander pour 07:00 (30–40 min, ≈ RM 25).'},
  {nm:'Terminal TBS · bus 08:15',ll:[3.0775,101.7129],k:'x',t:'07:40',rv:1,d:'Bus 12Go V5Z8EJ59 payé 35,48 AUD. Arriver 30 min avant ; billet hors-ligne + passeport. Sac 55 L en soute avec étiquette, 40 L à bord.'},
  {nm:'Hôtel · BRICKS Cameron Hostel',ll:[4.47026,101.37539],k:'s',t:'≈ 13:15–13:45',rv:1,d:'Altitude ≈ 1 450 m, 12–22 °C. Check-in 14:00–00:00 : arrivée 13:15–13:45, déposer les sacs et déjeuner en attendant. Arrivée anticipée 13:00–14:00 demandée, non garantie. Dépôt de garantie 100 MYR en espèces.'},
  {nm:'Déjeuner à Tanah Rata',ll:[4.4700,101.3770],k:'f',t:'13:45–14:45',ap:1,d:'Kopitiam / hawker près de la station ou de l’hôtel ; en attendant le check-in de 14:00.',c:[35,'MYR']},
  {nm:'Balade Tanah Rata · thé',ll:[4.4710,101.3790],k:'f',t:'15:30',d:'Scones et thé, Jalan Besar, sentier court Parit Falls.',c:[40,'MYR']}
 ];
 d.legs=[
  {a:0,b:1,m:'grab',nm:'Grab hôtel → TBS',dur:'30–40 min',c:[25,'MYR'],n:'≈ RM 25 ; partir à 07:00 pour être à TBS à 07:40.'},
  {a:1,b:2,m:'bus',nm:'Bus TBS → Tanah Rata (08:15)',dur:'4–4,5 h',c:[35.48,'AUD'],rv:1,w:'Payé 35,48 AUD · ID V5Z8EJ59 · arrivée à confirmer.',p:[[3.0775,101.7129],[3.2130,101.5760],[3.6790,101.5200],[4.1060,101.2930],[4.1990,101.2610],[4.3570,101.3500],[4.47026,101.37539]]},
  {a:2,b:3,m:'walk',nm:'À pied',dur:'5 min',c:[0,'MYR']},
  {a:3,b:4,m:'walk',nm:'À pied',dur:'5 min',c:[0,'MYR']}
 ];
 d.alerts=['Arrivée 13:15–13:45 pour un check-in à 14:00 : déposer les sacs à l’hôtel puis déjeuner. Dépôt de garantie 100 MYR en espèces.'];
 d.tips=['Bus très climatisé : polaire en cabine.','Papiers, argent et médicaments dans le 40 L, jamais en soute.','BRICKS : arrivée anticipée 13:00–14:00 demandée, non garantie.'];
 d.book=['Land Rover Mossy Forest demain via l’hôtel (≈ RM 120 pour 2, à réserver ce soir)','Billet bus 5 janv. V5Z8EJ59 hors-ligne + QR','Message à BRICKS pour confirmer le dépôt des sacs vers 13:15'];
})();

/* J4 — Cameron Highlands */
(function(){
 var d=D(3);d.food=[110,'MYR'];
 d.pts=[
  {nm:'Tanah Rata · départ du tour',ll:[4.47041,101.37949],k:'s',t:'08:30',d:'Hébergement : BRICKS Cameron Hostel. Rendez-vous avec le Land Rover devant l’hôtel / au point de la station.'},
  {nm:'Mossy Forest (boardwalk)',ll:[4.5224,101.3925],k:'n',t:'09:00',ap:1,d:'Forêt moussue à ≈ 2 000 m, passerelle de bois, brume. Très fréquenté après 10h. Entrée étrangers RM 30/pers. si non incluse dans le tour. Fermeture possible du boardwalk de novembre à janvier : confirmer avec le tour avant de réserver.'},
  {nm:'Boh Sungai Palas (plantation de thé)',ll:[4.5164,101.4162],k:'v',t:'10:45',d:'Vue sur les terrasses, salon de thé. Fermé le lundi : ouvert aujourd’hui (mercredi).',c:[30,'MYR']},
  {nm:'Ferme à papillons / abeilles',ll:[4.4985,101.3890],k:'v',t:'12:30',ap:1,d:'Arrêt de tour. Fraises, miel.',c:[30,'MYR']},
  {nm:'Hôtel · BRICKS Cameron Hostel (retour)',ll:[4.47026,101.37539],k:'s',t:'13:30',d:'Retour à Tanah Rata : déjeuner tardif, repos, lessive ; préparer le bus de 08:30 demain (billet NP3ANDVS hors-ligne).'},
  {nm:'Dîner à Tanah Rata',ll:[4.4710,101.3770],k:'f',t:'18:30',ap:1,d:'Dîner simple au village ; acheter eau et encas pour le bus de demain.',c:[50,'MYR']}
 ];
 d.legs=[
  {a:0,b:1,m:'jeep',nm:'Land Rover (demi-journée, partagé)',dur:'4–5 h au total',c:[120,'MYR'],w:'Via l’hôtel, la veille. ≈ RM 50–60/pers. en groupe.',p:[[4.47026,101.37539],[4.5000,101.3800],[4.5224,101.3925],[4.5164,101.4162],[4.4985,101.3890],[4.47026,101.37539]]},
  {a:3,b:4,m:'jeep',nm:'Retour en Land Rover',dur:'20 min',c:[0,'MYR']},
  {a:4,b:5,m:'walk',nm:'À pied',dur:'5 min',c:[0,'MYR']}
 ];
 d.alerts=['Mossy Forest : confirmer la veille avec l’hôtel l’ouverture du boardwalk (fermeture possible nov.–janv.) et le départ à 08:30.'];
 d.tips=['Les sites sont très fréquentés après 10h : départ matinal.','Chaussures fermées, polaire fine ; sangsues possibles après la pluie.','Land Rover 4–5 h via l’hôtel : ≈ RM 120 pour 2 (à réserver la veille).'];
 d.book=['Réserver Land Rover Mossy Forest via l’hôtel (≈ RM 120 pour 2)','✅ Bus Tanah Rata → AmanJaya 7 janv. 08:30 (NP3ANDVS · 18,48 AUD)'];
})();

/* J5 — Tanah Rata → Ipoh */
(function(){
 var d=D(4);d.food=[120,'MYR'];
 d.pts=[
  {nm:'Tanah Rata · gare routière · bus 08:30',ll:[4.47041,101.37949],k:'x',t:'07:45',rv:1,d:'Bus Unititi Express 08:30 (ID NP3ANDVS · comptoirs 1 et 6 · tél. urgence +60 11-1610 3818). Arriver 45 min avant ; billet hors-ligne + passeport ; frais de terminal RM 0,50–2,00/pers.'},
  {nm:'Terminal bus d’Ipoh (Meru Raya, ex-Amanjaya)',ll:[4.66967,101.0734],k:'x',t:'10:45',d:'Arrivée estimée du billet 10:45 à AmanJaya Bus Terminal, comptoir F1 (frais de terminal RM 0,50–2,00/pers.). Éloigné du centre : Grab jusqu’à l’hôtel (≈ RM 25).'},
  {nm:'Hôtel · The Great Hotel (Ipoh)',ll:[4.630237,101.0844538],k:'s',t:'11:45',rv:1,d:'Dépôt des sacs avant le check-in (15:00). Arrivée 17:00–18:00 approuvée par l’hôtel. Dépôt de garantie 50 MYR en espèces.'},
  {nm:'Concubine Lane · café blanc · déjeuner',ll:[4.5958,101.0775],k:'f',t:'12:15',d:'Vieux café blanc, street art. Dim sum / poulet aux germes.',c:[55,'MYR']},
  {nm:'Sam Poh Tong',ll:[4.5637,101.1154],k:'v',t:'14:00',d:'Temple dans la grotte, jardin de tortues. Don libre.'},
  {nm:'Kek Lok Tong (grotte-temple)',ll:[4.5700,101.1190],k:'v',t:'15:00',ap:1,d:'Grotte avec jardin intérieur. Une source indique 9:00–16:30 : arriver avant 16:00. Voisine de Sam Poh Tong.'},
  {nm:'Perak Tong',ll:[4.6442,101.0992],k:'v',t:'16:00',d:'Grotte bouddhiste, ≈ 400–450 marches vers la vue. Ouvert ≈ 8:00–17:00, don. Dernière montée vers 16:15.'},
  {nm:'Dîner de rue · Ipoh',ll:[4.5960,101.0800],k:'f',t:'19:00',d:'Hawkers de Lorong Ipoh Garden / Sin Yoon Loong : nasi ganja, tauge ayam.',c:[60,'MYR']},
  {nm:'Hôtel · The Great Hotel (retour)',ll:[4.630237,101.0844538],k:'s',t:'20:15',d:'Retour, douche, préparer le bus de 08:30 demain (ID BUS27b5574a859a4a179 · code SLE1J5QF).'}
 ];
 d.legs=[
  {a:0,b:1,m:'bus',nm:'Bus Tanah Rata → Ipoh Amanjaya (08:30)',dur:'≈ 2 h 30',c:[18.48,'AUD'],rv:1,w:'Payé 18,48 AUD · ID NP3ANDVS · arrivée 10:45.',opt:'L03',p:[[4.47041,101.37949],[4.3570,101.3500],[4.1990,101.2610],[4.4780,101.1680],[4.66967,101.0734]]},
  {a:1,b:2,m:'grab',nm:'Grab terminal → hôtel',dur:'20–30 min',c:[25,'MYR']},
  {a:2,b:3,m:'grab',nm:'Grab / tuk-tuk vers la vieille ville',dur:'10–15 min',c:[15,'MYR'],n:'The Great Hotel est à ≈3,8 km du centre historique : pas de marche de 5 min.'},
  {a:3,b:4,m:'grab',nm:'Grab',dur:'15 min',c:[18,'MYR']},
  {a:4,b:5,m:'walk',nm:'À pied / vélo',dur:'15 min',c:[0,'MYR']},
  {a:5,b:6,m:'grab',nm:'Grab',dur:'20 min',c:[18,'MYR']},
  {a:6,b:7,m:'grab',nm:'Grab',dur:'20 min',c:[20,'MYR']},
  {a:7,b:8,m:'grab',nm:'Grab retour hôtel',dur:'10 min',c:[10,'MYR']}
 ];
 d.alerts=['Perak Tong ferme ≈17:00 : dernière montée vers 16:15 ; Kek Lok Tong possiblement fermée à 16:30. Horaires des grottes non confirmés officiellement.'];
 d.tips=['Trois grottes dont deux voisines (Sam Poh Tong et Kek Lok Tong) : retirez Perak Tong (marches) si l’énergie baisse.','Ipoh = capitale du café blanc ; goûter le kopi ping et les dim sum.','Grottes : tenue couvrante, se déchausser, rester discret dans les lieux de culte.'];
 d.book=['✅ Bus Tanah Rata → AmanJaya 7 janv. 08:30 (NP3ANDVS · 18,48 AUD)','✅ Bus Sri Maju AmanJaya → Butterworth 8 janv. 09:15 (code SLE1J5QF)','Confirmer le check-out 11:30 demain (arrivée approuvée 17–18 aujourd’hui).'];
})();

/* J6 — Ipoh → Penang */
(function(){
 var d=D(5);d.food=[110,'MYR'];
 pt(5,8,{t:'20:30',d:'Retour après dîner ; préparer J7 (Penang Hill 07:30, billets en ligne ≥24 h avant).'});
 d.alerts=['Tous les bagages voyagent avec vous : bus Sri Maju 09:15 (code SLE1J5QF), puis ferry. Bagage 10 kg/pers. sur le voucher.'];
 d.tips=['Mosquée Ubudiah retirée du programme (pas de train sur cette étape).','Vélo de location possible à George Town (≈ RM 15–25/jour) : centre plat, circulation dense.','Penang : bus CAT gratuit dans le centre historique.'];
 d.book=['✅ Bus Sri Maju AmanJaya → Butterworth (BUS27b5574a859a4a179 · 20,38 AUD)','✅ Ferry Butterworth → George Town : billets à bord (RM 2/pers., toutes les 20–30 min)','Message à Li’s Inn pour confirmer le dépôt des bagages vers 14:00.'];
})();

/* J7 — Penang */
(function(){
 var d=D(6);d.food=[130,'MYR'];
 d.pts=[
  {nm:'Hôtel · Li’s Inn',ll:[5.41577,100.33784],k:'s',t:'06:45',d:'Petit-déjeuner rapide ou à emporter ; partir pour Penang Hill.'},
  {nm:'Penang Hill · station basse (funiculaire)',ll:[5.4082633,100.2773397],k:'n',t:'07:30–09:00',c:[80,'MYR'],n:'Arriver à l’ouverture (queues dès 9h). Vue sur l’île. Descendre vers 9:00 pour Kek Lok Si ; pause chaleur à l’heure du déjeuner. Billets en ligne ≥24 h avant.'},
  {nm:'Kek Lok Si',ll:[5.3997214,100.2738891],k:'v',t:'09:30–11:15',c:[10,'MYR'],d:'Plus grand temple bouddhiste de Malaisie. Ouvert 8h30–17h30. Temple gratuit ; pagode RM 2 ; ascenseur incliné ≈ RM 3–6.'},
  {nm:'Déjeuner à George Town',ll:[5.4150,100.3360],k:'f',t:'12:00–13:00',ap:1,c:[50,'MYR'],d:'Kopitiam / char kway teow autour de Chulia Street ou Kimberly Street.'},
  {nm:'Khoo Kongsi',ll:[5.4144,100.3370],k:'v',t:'13:15',c:[30,'MYR'],d:'Maison de clan chinoise. RM 15/pers. étrangers ; 9h–17h tous les jours (fermé au Nouvel An chinois).'},
  {nm:'Pinang Peranakan Mansion',ll:[5.4177917,100.3411285],k:'v',t:'14:30',c:[50,'MYR'],d:'Visite ≈1 h. Tarif ≈ RM 25/pers. (à confirmer) ; horaire non vérifié.'},
  {nm:'Little India · Chulia Street',ll:[5.4153,100.3390],k:'f',t:'17:30',c:[80,'MYR'],d:'Thali, dosa, sucré indien ; dîner Chulia Street.'},
  {nm:'Hôtel · Li’s Inn (retour, préparatifs)',ll:[5.41577,100.33784],k:'s',t:'19:30',d:'Retour à pied ; sacs prêts pour la navette de 11:00 demain (pickup 15 Lorong Soo Hong, être dehors à 10:50), TDAC, 500–1 000 THB en espèces.'}
 ];
 d.legs=[
  {a:0,b:1,m:'grab',nm:'Grab hôtel → Penang Hill',dur:'25 min',c:[25,'MYR']},
  {a:1,b:2,m:'bus',nm:'Rapid Penang / Grab → Kek Lok Si',dur:'15 min',c:[15,'MYR']},
  {a:2,b:3,m:'bus',nm:'Retour George Town (Rapid Penang 201/203 ou Grab)',dur:'25 min',c:[20,'MYR']},
  {a:3,b:4,m:'walk',nm:'À pied',dur:'10 min',c:[0,'MYR']},
  {a:4,b:5,m:'walk',nm:'À pied',dur:'10 min',c:[0,'MYR']},
  {a:5,b:6,m:'walk',nm:'À pied',dur:'10 min',c:[0,'MYR']},
  {a:6,b:7,m:'walk',nm:'À pied',dur:'10 min',c:[0,'MYR']}
 ];
 d.alerts=['Demain vol AK1820 14:45 : navette xploreglobe 11:00 (pickup 15 Lorong Soo Hong, être dehors à 10:50), TDAC faite, 500–1 000 THB en espèces.'];
 d.tips=['Billets funiculaire Penang Hill en ligne ≥24 h avant (Fast Lane).','Kek Lok Si : pagode RM 2, ascenseur incliné ≈ RM 3–6 ; tenue correcte.','Khoo Kongsi RM 15/pers. ; Pinang Peranakan Mansion ≈ RM 25/pers. (tarif à confirmer).'];
 d.book=['TDAC Thaïlande faite et hors-ligne (7–10 janv.)','✅ Navette xploreglobe du 10 janv. 11:00 (Booking 854892362)','Billets Penang Hill en ligne (≥24 h avant)'];
})();

/* J8 — Penang → Phuket */
(function(){
 var d=D(7);d.focus=[3,4,5,6,7];
 d.pts=[
  {nm:'Hôtel · Li’s Inn',ll:[5.41577,100.33784],k:'s',t:'08:00',d:'Petit-déjeuner et balade matinale dans George Town ; retour à l’hôtel pour les sacs à 10:40.'},
  {nm:'Armenian Street · petit-déjeuner',ll:[5.4147,100.3366],k:'f',t:'08:30',c:[30,'MYR'],d:'Dernière balade dans les fresques, kopitiam (café, œufs, toast).'},
  {nm:'Aéroport de Penang (PEN) · départ',ll:[5.2971,100.2768],k:'a',t:'11:23',rv:1,d:'Navette xploreglobe 11:00 → 11:23 (pickup 15 Lorong Soo Hong, Booking 854892362). Vol AirAsia AK1820 14:45 (PNR HING8X, terminal 1), bagage 20 kg. Arriver 3 h avant.'},
  {nm:'Aéroport de Phuket (HKT) · arrivée',ll:[8.1132,98.3169],k:'a',t:'14:55 (heure thaïe)',rv:1,d:'Vol 1 h 10 (décalage −1 h). TDAC faite et hors-ligne. Immigration ≈30–60 min ; retirer des THB.'},
  {nm:'Hôtel · Hugger Hostel',ll:[7.88262,98.38926],k:'s',t:'≈ 18:00',rv:1,d:'Check-in 14:00–12:00 (horaires indicatifs) ; déposer les sacs, douche rapide.'},
  {nm:'Vieille ville · Thalang Road, Soi Romanee',ll:[7.8840,98.3862],k:'v',t:'18:30',ap:1,d:'Maisons sino-portugaises colorées. Dimanche : marché de rue sur Thalang Road, ≈16:00–21:00 (source 1er déc. 2026).'},
  {nm:'Dîner · cuisine de Phuket',ll:[7.8845,98.3870],k:'f',t:'20:00',ap:1,c:[900,'THB'],d:'Mee hokkien, moo hong, dim sum : à goûter au marché ou dans les restaurants de la vieille ville.'},
  {nm:'Hôtel · Hugger Hostel (retour)',ll:[7.88262,98.38926],k:'s',t:'21:15',d:'Retour à pied (5–10 min) ; préparer J9 (bus Phuket BT2 11:30, check-in comptoir 28 à 11:00).'}
 ];
 d.legs=[
  {a:0,b:1,m:'walk',nm:'À pied',dur:'10 min',c:[0,'MYR']},
  {a:1,b:2,m:'grab',nm:'Navette xploreglobe Li’s Inn → aéroport de Penang (11:00 → 11:23)',dur:'23 min',c:[24.18,'AUD'],rv:1,w:'Payé 24,18 AUD · Booking 854892362 · réf. 883944720 · pickup 15 Lorong Soo Hong.'},
  {a:2,b:3,m:'fl',nm:'Vol AirAsia AK1820 (14:45 → 14:55 heure thaïe)',dur:'1 h 10',c:[0,'USD'],rv:1,w:'Payé 171,40 AUD · PNR HING8X · bagage 20 kg.',p:[[5.2971,100.2768],[8.1132,98.3169]]},
  {a:3,b:4,m:'bus',nm:'Bus aéroport → Phuket Town',dur:'≈ 1 h 30',c:[200,'THB'],n:'Bus de l’aéroport vers le vieux terminal de Phuket Town : 100 THB/pers., payé à bord ; départs horaires ≈8:30–20:30. Puis tuk-tuk court jusqu’à l’hôtel.'},
  {a:4,b:5,m:'grab',nm:'Grab / tuk-tuk',dur:'10 min',c:[100,'THB']},
  {a:5,b:6,m:'walk',nm:'À pied',dur:'5 min',c:[0,'THB']},
  {a:6,b:7,m:'walk',nm:'À pied',dur:'5 min',c:[0,'THB']}
 ];
 d.alerts=['Navette xploreglobe 11:00 devant le 15 Lorong Soo Hong : sortir de l’hôtel à 10:50. Vol AK1820 14:45, PNR HING8X.'];
 d.tips=['TDAC Thaïlande remplie et hors-ligne avant le vol.','Bus aéroport HKT → Phuket Town : 100 THB/pers., payé à bord, départs horaires.','Dimanche : marché de rue de Thalang Road ≈16:00–21:00.','Retirer des THB à l’aéroport ; taxis plus chers que le bus.'];
 d.book=['✅ Navette xploreglobe (Booking 854892362)','✅ Vol AirAsia AK1820 (PNR HING8X)','TDAC Thaïlande faite et hors-ligne'];
})();

/* J9 — Phuket → Krabi */
(function(){
 var d=D(8);d.food=[800,'THB'];d.focus=[3,4,5,6,7];
 d.pts=[
  {nm:'Hôtel · Hugger Hostel',ll:[7.88262,98.38926],k:'s',t:'08:30',rv:1,d:'Petit-déjeuner et départ des sacs ; laisser les bagages à la réception si besoin.'},
  {nm:'Vieille ville · cafés et ruelles',ll:[7.8840,98.3860],k:'v',t:'09:00',d:'Fresques, cafés, boutiques de Thalang Road et Soi Romanee. Le musée Thai Hua est fermé le lundi (retiré du programme).'},
  {nm:'Phuket Bus Terminal 2 · bus 11:30',ll:[7.91761,98.3957],k:'x',t:'11:00',rv:1,d:'Check-in comptoir 28, ≥30 min avant. Bus Minibus 1996 (VIP Minibus), hotline 081-270-6593.'},
  {nm:'Krabi · gare routière',ll:[8.09957,98.90567],k:'x',t:'14:30',rv:1,d:'Arrivée estimée du billet 14:30 à Krabi Bus Terminal (Talat Kao, au nord de Krabi Town).'},
  {nm:'Hôtel · Saran Hotel Krabi Thailand',ll:[8.0636466,98.9162514],k:'s',t:'≈ 14:50',rv:1,d:'Dépôt des sacs ; check-in dès 14:00, arrivée 17:00–18:00 approuvée, réception 09:00–20:00.'},
  {nm:'Wat Kaew Korawaram (Krabi Town)',ll:[8.0780,98.9150],k:'v',t:'≈ 17:00',ap:1,d:'Temple de la ville ; promenade en fin de journée.'},
  {nm:'Dîner au night market de Krabi',ll:[8.0650,98.9150],k:'f',t:'18:30',ap:1,c:[250,'THB'],d:'Street food à Krabi Town (night market) ; eau et fruits pour demain.'},
  {nm:'Hôtel · Saran Hotel Krabi Thailand (retour)',ll:[8.0636466,98.9162514],k:'s',t:'20:00',d:'Retour, douche ; préparer J10 (longtail Railay 07:45, cash THB).'}
 ];
 d.legs=[
  {a:0,b:1,m:'grab',nm:'Grab / tuk-tuk',dur:'10 min',c:[100,'THB']},
  {a:1,b:2,m:'grab',nm:'Grab vieille ville → gare routière 2',dur:'20 min',c:[150,'THB'],n:'Estimation non sourcée.'},
  {a:2,b:3,m:'bus',nm:'Bus Minibus 1996 Phuket BT2 → Krabi BT (11:30)',dur:'≈ 3 h (11:30 → 14:30)',c:[33.51,'AUD'],rv:1,w:'Payé 33,51 AUD · ID AAXF9870 · comptoir 28.',p:[[7.91761,98.3957],[8.0300,98.3300],[8.1900,98.2950],[8.2330,98.3250],[8.3300,98.3700],[8.4509,98.5298],[8.4240,98.6750],[8.3836,98.7595],[8.2300,98.8600],[8.09957,98.90567]]},
  {a:3,b:4,m:'grab',nm:'Grab / taxi gare routière → hôtel',dur:'15 min',c:[150,'THB'],n:'Estimation non sourcée.'},
  {a:4,b:5,m:'walk',nm:'À pied / songthaew',dur:'15 min',c:[0,'THB']},
  {a:5,b:6,m:'walk',nm:'À pied',dur:'5 min',c:[0,'THB']},
  {a:6,b:7,m:'walk',nm:'À pied',dur:'10 min',c:[0,'THB']}
 ];
 d.alerts=['Bus Minibus 1996 11:30 : check-in comptoir 28 à 11:00. Arrivée estimée 14:30 à Krabi Bus Terminal.'];
 d.tips=['Le musée Thai Hua est fermé le lundi (retiré du programme).','Gare de Krabi à Talat Kao, au nord du centre : Grab/tuk-tuk 15 min jusqu’à l’hôtel.','Le vol Penang → Phuket remplace la frontière terrestre TH–KH fermée.'];
 d.book=['✅ Bus Minibus 1996 Phuket BT2 → Krabi BT 11:30 (AAXF9870 · arrivée 14:30)','Check-in comptoir 28 à 11:00 pour le bus de 11:30.'];
})();

/* J10 — Krabi */
(function(){
 var d=D(9);d.food=[800,'THB'];
 pt(9,4,{d:'≈ 1 237 marches, plus calme en fin d’après-midi et à l’ombre ; entrée libre. Commencer à monter vers 15:30 et redescendre avant la nuit (coucher ≈ 18:20). Prévoir eau, chaussures fermées, tenue couvrante.'});
 delete D(9).pts[4].ap;
 pt(9,5,{d:'Retour, douche, dîner au night market de Krabi Town (≈250 THB pour 2) ; préparer le van de 10:30 demain (AAXG0508).'});
 d.alerts=['Gilets de sauvetage obligatoires sur les bateaux. Dernier longtail Railay → Ao Nang avant 18:00 : ne pas attendre le soir.'];
 d.tips=['Option : tour Phang Nga / Koh Hong avec ramassage à l’hôtel ≈ 1 800–2 500 THB/pers.','Vous dormez à Krabi Town : retour de Railay / Ao Nang en songthaew ou taxi (≈20–30 min, estimation).','Emerald Pool : ≈1 h de taxi de Krabi Town, alternative à Railay si besoin (non vérifié).'];
 d.book=['✅ Van Krabi → Khao Sok 13 janv. 10:30 (AAXG0508 · 30,07 AUD)','Billets longtail Railay : cash (100 THB/pers. l’aller)','Prévoir eau et crème solaire pour Railay et Tiger Cave.'];
})();

/* J11 — Krabi → Khao Sok */
(function(){
 var d=D(10);d.food=[850,'THB'];d.focus=[2,3,4,5];
 d.pts=[
  {nm:'Hôtel · Saran Hotel Krabi Thailand',ll:[8.0636466,98.9162514],k:'s',t:'09:45',rv:1,d:'Check-out, tous les bagages. Réception 09:00–20:00 ; être prêt pour le Grab de 09:45.'},
  {nm:'Krabi Bus Terminal · van 10:30',ll:[8.09957,98.90567],k:'x',t:'10:15',rv:1,d:'Van réservé à 10:30 (Krabi Bus Terminal → Khao Sok Transfer), transfert jusqu’à Khao Sok Eco House inclus.'},
  {nm:'Hôtel · Khao Sok Eco House',ll:[8.89036633399598,98.5230519888414],k:'s',t:'≈ 14:10–14:30',rv:1,d:'Check-in 15:00–19:00 ; arrivée 16:00–17:00 approuvée. Déposer les sacs en attendant.'},
  {nm:'Parc national de Khao Sok · sentier court',ll:[8.9367,98.5303],k:'n',t:'15:30',d:'Sentier Bang Hua Raet ou cascades proches. Entrée parc 200 THB/pers. (étrangers) ; le lac Cheow Lan (300 THB/pers.) se paie en plus.',c:[400,'THB']},
  {nm:'Dîner au village',ll:[8.89036633399598,98.5230519888414],k:'f',t:'17:45',ap:1,d:'Dîner rapide au village avant le safari de nuit.',c:[250,'THB']},
  {nm:'Safari de nuit en groupe (départ hôtel)',ll:[8.89036633399598,98.5230519888414],k:'n',t:'19:00',d:'Marche nocturne avec guide, dépend de la pluie ; prévoir frontale et chaussures fermées.',c:[1200,'THB']}
 ];
 d.legs=[
  {a:0,b:1,m:'grab',nm:'Grab / tuk-tuk hôtel → Krabi Bus Terminal',dur:'15 min',c:[100,'THB'],n:'Estimation non sourcée.'},
  {a:1,b:2,m:'van',nm:'Van Krabi Bus Terminal → Khao Sok Eco House (10:30)',dur:'3 h 30–4 h',c:[30.07,'AUD'],rv:1,w:'Payé 30,07 AUD · ID AAXG0508 · transfert hôtel inclus.',p:[[8.09957,98.90567],[8.36,98.9],[8.64,98.87],[8.863,98.807],[8.91,98.65],[8.89036633399598,98.5230519888414]]},
  {a:2,b:3,m:'tuk',nm:'Tuk-tuk / navette hôtel → parc',dur:'10 min',c:[100,'THB'],n:'≈100 THB ou navette de l’hôtel.'},
  {a:3,b:4,m:'tuk',nm:'Retour au village',dur:'10 min',c:[100,'THB']},
  {a:4,b:5,m:'walk',nm:'Départ depuis l’hôtel',dur:'2 min',c:[0,'THB']}
 ];
 d.alerts=['Van 10:30 réservé (AAXG0508), arrivée ≈14:10–14:30 ; check-in 15:00–19:00 (16–17 approuvé). Plus de raft house : nuit à Khao Sok Eco House.'];
 d.tips=['Le village et le quai du lac sont à ≈1 h de minivan.','Réserver l’excursion Cheow Lan du 14 janv. auprès de l’hôtel (≈1 500 THB/pers., à confirmer).','Parc national : entrée 200 THB/pers. ; sentier Bang Hua Raet ; chaussures fermées.'];
 d.book=['✅ Van Krabi → Khao Sok Transfer 10:30 (AAXG0508 · 30,07 AUD)','Confirmer l’excursion Cheow Lan du 14 janv. avec Khao Sok Eco House','Prévoir frontale et chaussures fermées pour le safari de nuit.'];
})();

/* J12 — Lac Cheow Lan */
(function(){
 var d=D(11);d.food=[900,'THB'];
 pt(11,3,{d:'Retour au village, douche ; préparer le départ de demain (minivan 11:00, check-out 11:00–12:00 : demander un check-out anticipé à 10:45).'});
 d.alerts=['Plus de nuit sur le lac : le raft house est remplacé par une excursion à la journée, car Khao Sok Eco House est réservé du 13 au 15 janv.'];
 d.tips=['Prendre le sac de jour seulement ; les gros sacs restent à l’hôtel.','Prévoir maillot, serviette, sandales, eau et sac étanche ; déjeuner inclus selon l’agence.'];
 d.book=['Confirmer l’excursion à la journée Cheow Lan (départ 8:45, retour 17:00) avec Khao Sok Eco House','Préparer le sac de jour (maillot, serviette, eau, sac étanche)','Demander le check-out anticipé 10:45 pour le minivan de 11:00 demain.'];
})();

/* J13 — Khao Sok → Bangkok */
(function(){
 var d=D(12);d.focus=[2,3,4];
 d.pts=[
  {nm:'Hôtel · Khao Sok Eco House',ll:[8.89036633399598,98.5230519888414],k:'s',t:'11:00',rv:1,d:'Minivan privé réservé avec l’hôtel pour 11:00 → URT (≈1 500 THB, paiement sur place confirmé). Check-out officiel 11:00–12:00 : régler la note et remettre les clés avant 11:00 (check-out anticipé à confirmer).'},
  {nm:'Aéroport de Surat Thani (URT)',ll:[9.1326,99.1355],k:'a',t:'≈ 13:00',rv:1,d:'Vol Thai AirAsia FD3232 15:55 (PNR VYR24F). Bagage limité à 15 kg. Enregistrement et contrôle avant 15:00.'},
  {nm:'Aéroport de Bangkok Don Mueang (DMK)',ll:[13.9126,100.6068],k:'a',t:'17:10',rv:1,d:'Vol 1 h 15. Récupérer les bagages, puis Grab / taxi officiel vers Banglamphu (≈400 THB, 40–60 min).'},
  {nm:'Hôtel · Samsen Sam Place',ll:[13.7654785,100.4981401],k:'s',t:'≈ 18:30',rv:1,d:'Check-in 14:00–23:00 ; arrivée 17:00–18:00 approuvée (retard possible ≈18:30). Déposer les sacs et check-in à l’arrivée.'},
  {nm:'Dîner près de Samsen',ll:[13.7654785,100.4981401],k:'f',t:'19:15',ap:1,c:[250,'THB'],d:'Dîner simple autour de Samsen Road / Khao San ; acheter eau et encas pour demain.'}
 ];
 d.legs=[
  {a:0,b:1,m:'van',nm:'Minivan privé Khao Sok Eco House → aéroport Surat Thani (11:00)',dur:'≈ 2 h',c:[1500,'THB'],rv:1,w:'Confirmé via messagerie Booking · ≈1 500 THB pour 2 · paiement sur place confirmé.',p:[[8.89036633399598,98.5230519888414],[9.1326,99.1355]]},
  {a:1,b:2,m:'fl',nm:'Vol Thai AirAsia FD3232 (15:55 → 17:10)',dur:'1 h 15',c:[0,'THB'],rv:1,w:'Payé 208,80 AUD · PNR VYR24F · bagage limité à 15 kg.',p:[[9.1326,99.1355],[13.9126,100.6068]]},
  {a:2,b:3,m:'grab',nm:'Grab / taxi DMK → Samsen',dur:'40–60 min',c:[400,'THB'],n:'≈400 THB ; suivre les panneaux taxi officiel à la sortie des bagages.'},
  {a:3,b:4,m:'walk',nm:'À pied',dur:'5 min',c:[0,'THB']}
 ];
 d.alerts=['Vol FD3232 15:55 : minivan privé réservé à 11:00, arrivée URT ≈13:00, marge ≈2 h 45. Check-out anticipé 10:45 à confirmer avec Khao Sok Eco House.'];
 d.tips=['Pas de vol plus tard le même jour : ne pas traîner au lac.','Bagage limité à 15 kg sur FD3232.','Samsen Sam Place : check-in 14:00–23:00, check-out 07:00–11:30 ; réception 24h à confirmer.'];
 d.book=['✅ Minivan privé 15 janv. 11:00 (≈1 500 THB, paiement sur place)','Demander un check-out anticipé 10:45 à Khao Sok Eco House','✅ Vol Thai AirAsia FD3232 15:55 (PNR VYR24F · bagage 15 kg)'];
 if(D(12).marg&&D(12).marg[0]){var m=D(12).marg[0];m.rows[0]=['Vol','15:55 (réservé), arrivée DMK 17:10, bagage 15 kg'];m.rows[1]=['Départ de l’hôtel (Khao Sok Eco House)','11:00'];m.rows[2]=['Arrivée à l’aéroport visée','13:00 (2 h 55 avant)'];m.rows[3]=['Dernier départ acceptable','11:30 (≈2 h 25 avant)'];m.note='Minivan privé confirmé par messagerie avec l’hôte ; ≈1 500 THB à régler sur place. Check-out anticipé 10:45 à confirmer.';}
})();

/* J14 — Bangkok royal */
(function(){
 var d=D(13);d.food=[1000,'THB'];
 d.pts=[
  {nm:'Grand Palais + Wat Phra Kaew',ll:[13.7500,100.4913],k:'v',t:'08:30',d:'Ouvert ≈8h30–15h30. 500 THB/pers. Tenue stricte (épaules, genoux). Ignorer ceux qui annoncent « palais fermé ».',c:[1000,'THB']},
  {nm:'Wat Pho (Bouddha couché)',ll:[13.7465,100.4930],k:'v',t:'11:00',d:'Bouddha couché, 300 THB/pers. Prévoir une pause à l’ombre.',c:[600,'THB']},
  {nm:'Déjeuner à Tha Tien',ll:[13.7480,100.4930],k:'f',t:'12:30',ap:1,d:'Déjeuner simple près de Wat Pho / Tha Tien, puis pause café à l’ombre avant la traversée.',c:[400,'THB']},
  {nm:'Wat Arun',ll:[13.7437,100.4889],k:'v',t:'16:15',d:'Traversée en ferry depuis Tha Tien (≈5 THB/pers.). Entrée ≈200 THB/pers. Fermeture ≈18h.',c:[400,'THB']},
  {nm:'Yaowarat (Chinatown) · dîner',ll:[13.7400,100.5100],k:'f',t:'19:00',d:'Rue de cantines : fruits de mer, nouilles. Mieux la nuit.',c:[600,'THB']},
  {nm:'Hôtel · Samsen Sam Place (retour)',ll:[13.7654785,100.4981401],k:'s',t:'21:00',d:'Retour en Grab/taxi depuis Yaowarat (≈100 THB, 15–20 min) ; préparer J15 (check-out 05:45, bagages à Diamond).'}
 ];
 d.legs=[
  {a:0,b:1,m:'walk',nm:'À pied',dur:'10 min',c:[0,'THB']},
  {a:1,b:2,m:'walk',nm:'À pied',dur:'5 min',c:[0,'THB']},
  {a:2,b:3,m:'ferry',nm:'Ferry Tha Tien → Wat Arun',dur:'15 min',c:[40,'THB'],n:'Traversée ≈5 THB/pers. ; vérifier les départs du bateau-bus.'},
  {a:3,b:4,m:'tr',nm:'MRT / bateau-bus → Wat Mangkon',dur:'35 min',c:[100,'THB']},
  {a:4,b:5,m:'grab',nm:'Grab / taxi Yaowarat → Samsen',dur:'15–20 min',c:[100,'THB']}
 ];
 d.alerts=['Grand Palais : tenue stricte, arrivée à 8:30 ; Wat Arun ferme ≈18h — partir de Tha Tien avant 17h.'];
 d.tips=['Tenue couvrante : sarong dans le sac.','Application Grab ou Bolt pour les taxis ; taxi-meter obligatoire.','Billets sur place : Grand Palais 500 THB/pers., Wat Pho 300 THB/pers., Wat Arun ≈200 THB/pers.'];
 d.book=['Prévoir cash pour Grand Palais / Wat Pho / Wat Arun (achat sur place)','Vérifier les horaires du train de Maeklong pour demain'];
})();

/* J15 — Maeklong et Amphawa */
(function(){
 var d=D(14);d.food=[750,'THB'];
 d.pts=[
  {nm:'Hôtel · Samsen Sam Place (check-out)',ll:[13.7654785,100.4981401],k:'s',t:'05:45',rv:1,d:'Check-out anticipé : préparer les sacs la veille. Check-out officiel 07:00–11:30, réception à confirmer.'},
  {nm:'Hôtel · Diamond Bangkok Apartment (dépôt des bagages)',ll:[13.7540776,100.5282577],k:'s',t:'06:05',rv:1,d:'Déposer les bagages le matin : accord confirmé par message de l’hôtel (check-in 12:30–00:00). Revenir ce soir pour le check-in.'},
  {nm:'Gare de Wongwian Yai',ll:[13.7229,100.4943],k:'x',t:'06:35',d:'Train vers Mahachai (3e classe ≈10 THB/pers.). Plusieurs départs dès ≈5h30 : viser 07:00, vérifier la veille.'},
  {nm:'Mahachai',ll:[13.5471,100.2736],k:'x',t:'≈ 08:00',d:'Traversée en bac (≈4 THB/pers.) puis second train Ban Laem 10:10 → Maeklong 11:10 (à confirmer).'},
  {nm:'Marché ferroviaire de Maeklong',ll:[13.4083,99.9995],k:'v',t:'11:00–12:30',d:'Arrivée du train ≈11:10 : les auvents se replient. Déjeuner léger sur place (≈250 THB pour 2).'},
  {nm:'Marché flottant d’Amphawa',ll:[13.4254,99.9553],k:'v',t:'15:00–18:00',d:'Vendredi–dimanche seulement (dimanche 17 janv. ouvert). Balade en barque, dîner sur place (≈400 THB pour 2).'},
  {nm:'Hôtel · Diamond Bangkok Apartment (check-in)',ll:[13.7540776,100.5282577],k:'s',t:'≈ 21:00',rv:1,d:'Retour en minivan jusqu’à Victory Monument puis Grab/taxi ; check-in, douche, préparation du sac pour J16.'}
 ];
 d.legs=[
  {a:0,b:1,m:'grab',nm:'Grab Samsen Sam Place → Diamond Bangkok (bagages)',dur:'15–20 min',c:[80,'THB'],n:'Demander à Diamond de garder les bagages tôt le matin ; message envoyé.'},
  {a:1,b:2,m:'grab',nm:'Grab Diamond Bangkok → gare de Wongwian Yai',dur:'15–20 min',c:[80,'THB'],n:'Départ 06:35 pour viser le train de 07:00.'},
  {a:2,b:3,m:'tr',nm:'Train Wongwian Yai → Mahachai (07:00)',dur:'≈ 1 h',c:[20,'THB'],n:'3e classe ≈10 THB/pers. ; horaire à confirmer la veille.'},
  {a:3,b:4,m:'tr',nm:'Bac Mahachai → Ban Laem + train → Maeklong',dur:'≈ 1 h 15',c:[40,'THB'],n:'Bac ≈4 THB/pers. ; train Ban Laem 10:10 → Maeklong 11:10 (à confirmer).'},
  {a:4,b:5,m:'van',nm:'Songthaew Maeklong → Amphawa',dur:'20 min',c:[40,'THB']},
  {a:5,b:6,m:'van',nm:'Minivan Amphawa → Victory Monument + Grab/taxi',dur:'1 h 30–2 h',c:[280,'THB'],n:'Minivan ≈80–100 THB/pers. ; puis Grab/taxi vers Diamond (≈80 THB). Demander les horaires avant de partir.'}
 ];
 d.alerts=['Journée longue avec changement d’hôtel : déposer les bagages à Diamond le matin (accord confirmé par message), puis train de 07:00 ; vérifier les horaires la veille. Plan B : Grab direct vers Maeklong.'];
 d.tips=['Gare de Wongwian Yai : acheter les billets sur place ; train 3e classe ≈10 THB/pers.','Maeklong : passages du train ≈8:30, 11:10, 14:30, 17:40 ; auvents repliés à l’approche du train.','Amphawa : marché vendredi–dimanche seulement (dimanche 17 janv. ouvert) ; dîner sur place ≈400 THB pour 2.','Retour : minivan Amphawa → Victory Monument ≈80–100 THB/pers., puis Grab vers Diamond.'];
 d.book=['Déposer les bagages à Diamond Bangkok le matin (message envoyé à l’hôtel)','Vérifier la veille horaires train Wongwian Yai → Mahachai et Ban Laem → Maeklong','Préparer chapeau, eau, crème solaire pour la journée.'];
})();

/* J16 — Journée tampon · Ayutthaya */
(function(){
 var d=D(15);d.food=[800,'THB'];
 d.pts=[
  {nm:'Gare de Krung Thep Aphiwat (Bang Sue)',ll:[13.8050,100.54167],k:'x',t:'08:00',d:'Trains pour Ayutthaya ≈1h30–2h, 3e classe ≈15–20 THB/pers. Vérifier l’horaire en gare ; certains services partent encore de Hua Lamphong.'},
  {nm:'Ayutthaya · gare',ll:[14.3562,100.5527],k:'x',t:'≈ 10:00',ap:1,d:'Louer un vélo ≈50–100 THB/jour/pers. ou tuk-tuk à l’heure.'},
  {nm:'Wat Mahathat',ll:[14.3563,100.5671],k:'v',t:'10:45',d:'Tête de Bouddha dans les racines. 80 THB/pers. par site ; combiné 7 sites 300 THB/pers.',c:[160,'THB']},
  {nm:'Wat Ratchaburana',ll:[14.35889,100.56778],k:'v',t:'12:00',d:'Prang bien conservé. 80 THB/pers. par site ; billet combiné 7 sites 300 THB/pers.',c:[160,'THB']},
  {nm:'Déjeuner à Ayutthaya',ll:[14.3560,100.5620],k:'f',t:'13:00',ap:1,d:'Déjeuner simple près des ruines (≈300 THB pour 2) ; pause à l’ombre.',c:[300,'THB']},
  {nm:'Wat Chaiwatthanaram',ll:[14.3438,100.5420],k:'v',t:'15:00',d:'Coucher de soleil. 80 THB/pers. par site ; combiné 7 sites 300 THB/pers.',c:[160,'THB']},
  {nm:'Hôtel · Diamond Bangkok Apartment (retour)',ll:[13.7540776,100.5282577],k:'s',t:'19:00',rv:1,d:'Retour, douche, dîner près de l’hôtel (≈300 THB pour 2) ; préparer la navette de 12:00 demain (Booking 188237196), être prêt à 11:50.'}
 ];
 d.legs=[
  {a:0,b:1,m:'tr',nm:'Train Bang Sue → Ayutthaya',dur:'1 h 30–2 h',c:[40,'THB']},
  {a:1,b:2,m:'bike',nm:'Vélo (location)',dur:'10 min',c:[200,'THB']},
  {a:2,b:3,m:'bike',nm:'Vélo',dur:'10 min',c:[0,'THB']},
  {a:3,b:4,m:'bike',nm:'Vélo',dur:'5 min',c:[0,'THB']},
  {a:4,b:5,m:'bike',nm:'Vélo',dur:'15 min',c:[0,'THB']},
  {a:5,b:6,m:'tr',nm:'Train / minivan retour',dur:'1 h 30–2 h',c:[100,'THB']}
 ];
 d.alerts=['Journée option : si fatigue, retirer Ayutthaya et ne garder que Jim Thompson House (≈200 THB/pers.) + lessive. Le Musée national est fermé lundi et mardi.'];
 d.tips=['Train Bang Sue → Ayutthaya : 3e classe ≈15–20 THB/pers., 1h30–2h ; vérifier l’horaire en gare.','Vélo à la gare d’Ayutthaya ≈50–100 THB/jour/pers. ou tuk-tuk à l’heure.','Navette Diamond Bangkok → DMK demain 12:00 → 12:29 (Booking 188237196) ; être prêt à 11:50.','e-Visa Cambodge imprimé et hors-ligne ; vol FD614 15:50, PNR TY3P5V.'];
 d.book=['e-Visa Cambodge imprimé / hors-ligne','✅ Vol FD614 19 janv. 15:50 DMK T1 (PNR TY3P5V)','✅ Navette Diamond Bangkok → DMK 12:00 (Booking 188237196)'];
})();

/* J17 — Bangkok → Siem Reap */
(function(){
 var d=D(16);d.focus=[2,3,4];
 pt(16,0,{t:'11:50',d:'Check-out avant 11:30 ; dépôt des bagages autorisé le matin ; être devant l’hôtel à 11:50 pour la navette de 12:00.'});
 pt(16,2,{d:'Vol 1 h 05 (décalage −1 h). e-Visa (≈30 USD/pers.) et carte d’arrivée (dans les 7 jours avant). L’aéroport SAI est à ≈50 km, ≈1 h de la ville : transfert organisé avec l’hôte ou taxi ≈35 USD.'});
 pt(16,3,{d:'Hôte Piseth Yan (+855 93 300 240, WhatsApp/Telegram). Transfert SAI → homestay à réserver ≥24 h avant : voiture USD 25 (~45 min) ou tuk-tuk USD 16 (~60 min). Wi-Fi : Angkor Piseth Homestay / homestay.'});
 d.alerts=['Transfert SAI → Angkor Piseth Homestay à réserver ≥24 h avant (voiture USD 25 ou tuk-tuk USD 16) ; à défaut taxi ≈35 USD. Pass Angkor : guichet fermé à l’arrivée, achat demain vers 5:00.'];
 d.tips=['Frontière terrestre Thaïlande–Cambodge fermée : seul l’avion passe.','Wi-Fi Angkor Piseth Homestay / homestay ; hôte +855 93 300 240 (WhatsApp/Telegram).','Phare Circus 20:00 : option seulement si le transfert est confirmé et l’arrivée à l’hôtel avant 19:15.'];
 d.book=['Réserver le transfert SAI → Angkor Piseth Homestay (≥24 h avant : voiture USD 25 ou tuk-tuk USD 16)','e-Visa Cambodge + carte d’arrivée imprimés / hors-ligne','Chauffeur de tuk-tuk pour 3 jours (17 USD/jour via l’hôte)'];
 lg(16,2,{c:[25,'USD'],nm:'Transfert SAI → Angkor Piseth Homestay (à réserver)',w:'Voiture USD 25 (~45 min) ou tuk-tuk USD 16 (~60 min) ; à défaut taxi ≈35 USD.'});
})();

/* J18 — Angkor jour 1 */
(function(){
 var d=D(17);d.food=[28,'USD'];
 d.pts=[
  {nm:'Hôtel · Angkor Piseth Homestay',ll:[13.3793202,103.8661915],k:'s',t:'04:30',d:'Réveil matinal ; prévoir eau, frontale, tenue couvrante. Tuk-tuk commandé pour 04:30–04:45.'},
  {nm:'Billetterie du Pass Angkor',ll:[13.3767276,103.8801486],k:'x',t:'≈ 04:45–05:00',d:'Pass 3 jours 62 USD/pers. (1 jour 37, 7 jours 72). À acheter avant le lever du soleil ; horaire d’ouverture du guichet à confirmer.',c:[124,'USD']},
  {nm:'Angkor Wat · lever du soleil',ll:[13.4125,103.8667],k:'v',t:'05:00 (arriver)',d:'Ouvert 5h–17h30. Épaules et genoux couverts. Lever du soleil ≈6:31 le 20 janv.'},
  {nm:'Ta Prohm',ll:[13.4350,103.8892],k:'v',t:'08:30',d:'Racines de fromagers. Arriver après la foule du lever du soleil.'},
  {nm:'Angkor Thom (Baphuon, Terrasses des Éléphants et du Roi lépreux)',ll:[13.4438,103.8562],k:'v',t:'10:00',d:'Baphuon, Terrasses des Éléphants et du Roi lépreux ; prévoir de l’eau et des pauses à l’ombre.'},
  {nm:'Bayon',ll:[13.4413,103.8587],k:'v',t:'12:00',d:'Visages de pierre ; entre 12:00 et 14:00 le temple est le plus calme (deux guides), mais il fait chaud : repos ensuite.'},
  {nm:'Hôtel · pause méridienne',ll:[13.3793202,103.8661915],k:'s',t:'13:30',d:'Retour après Bayon, déjeuner tardif (≈10 USD), douche, sieste. Après-midi libre ; dîner libre et coucher tôt.'}
 ];
 d.legs=[
  {a:0,b:1,m:'tuk',nm:'Tuk-tuk vers la billetterie',dur:'10 min',c:[0,'USD']},
  {a:1,b:2,m:'tuk',nm:'Tuk-tuk vers Angkor Wat',dur:'25 min',c:[17,'USD'],w:'≈17 USD/jour pour le tuk-tuk attitré (via l’hôte). Alternative : vélo ≈3 USD/jour/pers.'},
  {a:2,b:3,m:'tuk',nm:'Tuk-tuk',dur:'10 min',c:[0,'USD']},
  {a:3,b:4,m:'tuk',nm:'Tuk-tuk',dur:'10 min',c:[0,'USD']},
  {a:4,b:5,m:'tuk',nm:'Tuk-tuk',dur:'5 min',c:[0,'USD']},
  {a:5,b:6,m:'tuk',nm:'Tuk-tuk retour hôtel',dur:'15 min',c:[3,'USD']}
 ];
 d.alerts=['Pass Angkor 3 jours 62 USD/pers. : acheter à la billetterie avant 5:00 ; prévoir 124 USD pour 2 + tuk-tuk 17 USD/jour.'];
 d.tips=['Après le Bayon (≈13:00) : repos à l’hôtel, chaleur forte.','Vélo : jour 1 en tuk-tuk (route de nuit), jours suivants au choix (Petit Circuit ≈17–26 km).','Épaules et genoux couverts. Frontale pour le lever du soleil.'];
 d.book=['Pass Angkor 3 jours 62 USD/pers. à la billetterie vers 5:00 (124 USD pour 2)','Confirmer le tuk-tuk avec l’hôte : 17 USD/jour (3 j ≈ 51 USD)','Prévoir eau, frontale et tenue couvrante pour le lever du soleil.'];
})();

/* J19 — Angkor jour 2 (Grand Circuit) */
(function(){
 var d=D(18);d.food=[28,'USD'];
 d.pts=[
  {nm:'Hôtel · Angkor Piseth Homestay',ll:[13.3793202,103.8661915],k:'s',t:'07:00'},
  {nm:'Preah Khan',ll:[13.4620,103.8716],k:'v',t:'07:30',d:'Temple-labyrinthe, calme tôt le matin.'},
  {nm:'Neak Pean',ll:[13.4631,103.8944],k:'v',t:'09:15'},
  {nm:'Ta Som',ll:[13.4645,103.9128],k:'v',t:'10:00'},
  {nm:'East Mebon',ll:[13.4466,103.9202],k:'v',t:'10:45'},
  {nm:'Hôtel · pause méridienne',ll:[13.3793202,103.8661915],k:'s',t:'≈ 11:30',d:'Retour, déjeuner, sieste ; repartir vers 16:15 pour Pre Rup.'},
  {nm:'Pre Rup · coucher du soleil',ll:[13.4355,103.9205],k:'v',t:'16:45',d:'Prévoir 1,5 L d’eau/pers. et une frontale ; redescendre avant la nuit.'}
 ];
 d.legs=[
  {a:0,b:1,m:'tuk',nm:'Tuk-tuk',dur:'30 min',c:[17,'USD'],w:'≈17 USD/jour pour le tuk-tuk attitré.'},
  {a:1,b:2,m:'tuk',nm:'Tuk-tuk',dur:'10 min',c:[0,'USD']},
  {a:2,b:3,m:'tuk',nm:'Tuk-tuk',dur:'10 min',c:[0,'USD']},
  {a:3,b:4,m:'tuk',nm:'Tuk-tuk',dur:'10 min',c:[0,'USD']},
  {a:4,b:5,m:'tuk',nm:'Tuk-tuk retour hôtel',dur:'20 min',c:[0,'USD']},
  {a:5,b:6,m:'tuk',nm:'Tuk-tuk vers Pre Rup',dur:'20 min',c:[0,'USD']}
 ];
 d.alerts=['Prévoir eau, chapeau et frontale : le coucher du soleil à Pre Rup se fait après 17h.'];
 d.tips=['Le Grand Circuit est plus calme que le Petit.','Vélo électrique possible ≈10–15 USD/jour, mais ≈40–45 km aller-retour depuis la ville : tuk-tuk recommandé.','Retour à l’hôtel entre 12h et 15h pour éviter la chaleur.'];
 d.book=['Prévoir 1,5 L d’eau/pers., chapeau et frontale (coucher du soleil à Pre Rup)','Confirmer le tuk-tuk 3 jours avec l’hôte (17 USD/jour)'];
})();

/* J20 — Angkor jour 3 (sites éloignés) */
(function(){
 var d=D(19);d.food=[28,'USD'];
 d.pts=[
  {nm:'Hôtel · Angkor Piseth Homestay',ll:[13.3793202,103.8661915],k:'s',t:'07:00'},
  {nm:'Banteay Srei',ll:[13.5989,103.9629],k:'v',t:'08:00',d:'Grès rose, ouverture 7h30. Environ 35 km.'},
  {nm:'Kbal Spean (montée ≈ 45 min)',ll:[13.6874,104.0151],k:'n',t:'09:15',d:'Rivière aux mille lingas. Dernière entrée ≈15h. Inclus dans le pass.'},
  {nm:'Beng Mealea',ll:[13.4764,104.2383],k:'v',t:'12:30',d:'Temple envahi par la jungle. Inclus dans le Pass Angkor (sinon 10 USD/pers. à l’unité).'},
  {nm:'Hôtel · Angkor Piseth Homestay (retour)',ll:[13.3793202,103.8661915],k:'s',t:'≈ 14:45',d:'Retour après Beng Mealea (≈1h15), repos, lessive ; préparer le bus de 08:45 demain (Giant Ibis, terminal Khmer Pub Street).'},
  {nm:'Dîner près de l’hôtel',ll:[13.3793202,103.8661915],k:'f',t:'18:30',ap:1,c:[12,'USD'],d:'Dîner simple ; coucher tôt avant le départ de 07:45 demain.'}
 ];
 d.legs=[
  {a:0,b:1,m:'tuk',nm:'Tuk-tuk à la journée (départ 7:00)',dur:'≈ 1 h',c:[38,'USD'],w:'Négocier la veille : départ 7h ; confirmer que le tarif couvre Banteay Srei, Kbal Spean et Beng Mealea.'},
  {a:1,b:2,m:'tuk',nm:'Tuk-tuk',dur:'30 min',c:[0,'USD']},
  {a:2,b:3,m:'tuk',nm:'Tuk-tuk',dur:'1 h',c:[0,'USD']},
  {a:3,b:4,m:'tuk',nm:'Tuk-tuk retour hôtel',dur:'1 h 15',c:[0,'USD']},
  {a:4,b:5,m:'walk',nm:'À pied',dur:'2 min',c:[0,'USD']}
 ];
 d.alerts=['Sites éloignés (~110 km) : confirmer avec le chauffeur que le tarif de 38 USD couvre Banteay Srei, Kbal Spean et Beng Mealea, retour inclus.'];
 d.tips=['Sites éloignés (~110 km) : ne pas tenter à vélo ; prévoir eau, chapeau et chaussures fermées.','Kbal Spean : montée ≈45 min ; dernière entrée ≈15h.','Le tuk-tuk du jour doit couvrir Banteay Srei, Kbal Spean et Beng Mealea, retour inclus (38 USD à confirmer).'];
 d.book=['✅ Bus Giant Ibis Siem Reap → Phnom Penh 23 janv. 08:45 (12go1797842553850 · 52,28 AUD)','Confirmer le tuk-tuk circuit éloigné (38 USD) + retour hôtel','Préparer les sacs pour le check-out de 07:45 demain.'];
})();

/* J21 — Siem Reap → Phnom Penh */
(function(){
 var d=D(20);d.focus=[2,3,4,5,6];
 d.pts=[
  {nm:'Hôtel · Angkor Piseth Homestay',ll:[13.3793202,103.8661915],k:'s',t:'07:45',rv:1,d:'Check-out, départ avec tous les bagages. Tuk-tuk commandé pour 07:45.'},
  {nm:'Siem Reap Giant Ibis · départ 08:45',ll:[13.3693922,103.8552575],k:'x',t:'08:30',rv:1,d:'Bus Giant Ibis 08:45 → ≈14:45 (ID 12go1797842553850, payé 52,28 AUD). Terminal derrière l’Old Stadium / Khmer Pub Street.'},
  {nm:'Phnom Penh · gare routière',ll:[11.5744793,104.9271044],k:'x',t:'≈ 14:45'},
  {nm:'Hôtel · Best Central Point Hotel',ll:[11.56722,104.9283],k:'s',t:'≈ 15:15',rv:1,d:'Dépôt des sacs ; check-in 14:00, réception 24h à confirmer.'},
  {nm:'Palais royal',ll:[11.5636,104.9312],k:'v',t:'15:45',c:[20,'USD'],d:'Ouvert ≈8h–11h et 14h–17h (vérifier). 10 USD/pers. Tenue couvrante.'},
  {nm:'Quais Sisowath (promenade)',ll:[11.5655,104.9360],k:'f',t:'17:45',c:[24,'USD'],d:'Promenade au coucher du soleil et dîner sur les quais.'},
  {nm:'Hôtel · Best Central Point Hotel (retour)',ll:[11.56722,104.9283],k:'s',t:'19:30',d:'Retour, douche ; préparer J22 (Tuol Sleng 08:15).'}
 ];
 d.legs=[
  {a:0,b:1,m:'tuk',nm:'Tuk-tuk',dur:'10 min',c:[3,'USD']},
  {a:1,b:2,m:'bus',nm:'Bus Giant Ibis Siem Reap → Phnom Penh (08:45)',dur:'≈ 5 h 30–6 h',c:[52.28,'AUD'],rv:1,w:'Payé 52,28 AUD · ID 12go1797842553850 · arrivée ≈14:45.'},
  {a:2,b:3,m:'tuk',nm:'Tuk-tuk / PassApp',dur:'15 min',c:[4,'USD']},
  {a:3,b:4,m:'tuk',nm:'Tuk-tuk',dur:'10 min',c:[4,'USD']},
  {a:4,b:5,m:'walk',nm:'À pied',dur:'10 min',c:[0,'USD']},
  {a:5,b:6,m:'walk',nm:'À pied',dur:'12 min',c:[0,'USD']}
 ];
 d.alerts=['Palais royal fermé à 17:00 : si le bus est en retard, il sera visité le 25 janv. (journée plus légère).'];
 d.tips=['Palais royal : 10 USD/pers., tenue couvrante ; dernière entrée avant 17:00.','Applis de taxi : Grab, Bolt, PassApp.','Dîner sur les quais Sisowath (≈12 USD/pers.).'];
 d.book=['✅ Bus Giant Ibis Siem Reap → Phnom Penh 08:45 (12go1797842553850 · 52,28 AUD)','Préparer le sac pour Tuol Sleng demain (08:15).'];
})();

/* J22 — Phnom Penh · Tuol Sleng, Choeung Ek, marché central */
(function(){
 var d=D(21);d.food=[50,'USD'];
 d.pts=[
  {nm:'Hôtel · Best Central Point Hotel',ll:[11.56722,104.9283],k:'s',t:'07:45',rv:1,d:'Petit-déjeuner rapide ; tuk-tuk pour Tuol Sleng.'},
  {nm:'Tuol Sleng (S-21)',ll:[11.5494,104.9178],k:'v',t:'08:15',d:'Ouvert 8h–17h. 5 USD/pers. (audioguide + 5 USD). Prévoir du temps, c’est dense.',c:[10,'USD']},
  {nm:'Choeung Ek (Killing Fields)',ll:[11.4844,104.9020],k:'v',t:'10:45',d:'Ouvert 8h–17h30. 6 USD/pers., audioguide inclus. Prévoir une tenue sobre et de l’eau.',c:[12,'USD']},
  {nm:'Déjeuner calme (retour en ville)',ll:[11.5350,104.9150],k:'f',t:'≈ 13:30',ap:1,c:[20,'USD'],d:'Déjeuner tranquille à l’ombre avant le marché central.'},
  {nm:'Marché central (Psar Thmei)',ll:[11.5688,104.9211],k:'v',t:'14:30',ap:1,d:'Bâtiment art déco, bijoux, souvenirs. Horaire non vérifié (≈7h–17h).'},
  {nm:'Hôtel · pause et dîner libre',ll:[11.56722,104.9283],k:'s',t:'16:00',rv:1,d:'Retour, pause, lessive ; dîner libre près de la rivière (≈12 USD/pers.). Coucher tôt.'}
 ];
 d.legs=[
  {a:0,b:1,m:'tuk',nm:'Tuk-tuk',dur:'15 min',c:[4,'USD']},
  {a:1,b:2,m:'tuk',nm:'Tuk-tuk à la journée / Grab',dur:'35 min',c:[18,'USD']},
  {a:2,b:3,m:'tuk',nm:'Tuk-tuk retour en ville',dur:'40 min',c:[10,'USD']},
  {a:3,b:4,m:'tuk',nm:'Tuk-tuk',dur:'15 min',c:[5,'USD']},
  {a:4,b:5,m:'walk',nm:'À pied',dur:'20 min',c:[0,'USD']}
 ];
 d.alerts=['Journée émotionnellement dense : pause longue au déjeuner, pas d’autre visite l’après-midi.'];
 d.tips=['Choeung Ek : audioguide inclus ; Tuol Sleng : audioguide en supplément (≈5 USD).','Prévoir eau, mouchoirs et tenue sobre (épaules couvertes).','Prendre un tuk-tuk à la journée ou Grab pour Choeung Ek (≈18 USD).'];
 d.book=['Acheter les billets sur place : Tuol Sleng 5 USD/pers., Choeung Ek 6 USD/pers.','Prévoir eau et mouchoirs ; retour hôtel avant 16:00.'];
})();

/* J23 — Phnom Penh · marché russe, musée national, Wat Phnom */
(function(){
 var d=D(22);d.food=[40,'USD'];
 d.alerts=[];
 d.tips=['Journée tampon : rattrapage du palais royal si le bus du 23 était en retard.','Bus Giant Ibis Phnom Penh → Kampot 26 janv. 08:00 : être à 07:30 au terminal Street 106.'];
 d.book=['✅ Bus Giant Ibis Phnom Penh → Kampot 26 janv. 08:00 (12go1797843376229 · 36,90 AUD)','Acheter billets Musée national sur place (10 USD/pers.)'];
})();

/* J24 — Phnom Penh → Kampot */
(function(){
 var d=D(23);d.food=[45,'USD'];d.focus=[2,3,4,5,6];
 d.pts=[
  {nm:'Hôtel · Best Central Point Hotel',ll:[11.56722,104.9283],k:'s',t:'07:15',rv:1,d:'Check-out avec tous les bagages ; départ vers Giant Ibis.'},
  {nm:'Phnom Penh Giant Ibis · départ 08:00',ll:[11.5744793,104.9271044],k:'x',t:'07:30',rv:1,d:'Départ Giant Ibis 08:00 → ≈12:00 (ID 12go1797843376229, payé 36,90 AUD). Terminal Street 106 / Night Market.'},
  {nm:'Kampot Giant Ibis',ll:[10.6089516,104.181935],k:'x',t:'≈ 12:00'},
  {nm:'Hôtel · The Magic Sponge',ll:[10.6072411,104.1835714],k:'s',t:'12:30',rv:1,d:'Dépôt des sacs ; check-in 14:00–21:00, arrivée 17:00–18:00 approuvée.'},
  {nm:'Déjeuner à Kampot',ll:[10.6100,104.1800],k:'f',t:'13:00',ap:1,c:[12,'USD'],d:'Déjeuner simple en ville (≈12 USD pour 2) avant le check-in.'},
  {nm:'Promenade de la rivière · vieille ville',ll:[10.6120,104.1830],k:'f',t:'17:00',c:[22,'USD'],d:'Architecture coloniale, rivière, coucher de soleil, dîner.'},
  {nm:'Hôtel · The Magic Sponge (retour)',ll:[10.6072411,104.1835714],k:'s',t:'19:30',d:'Retour, douche ; préparer J25 (tuk-tuk 08:30, La Plantation 09:00).'}
 ];
 d.legs=[
  {a:0,b:1,m:'tuk',nm:'Tuk-tuk',dur:'15 min',c:[4,'USD']},
  {a:1,b:2,m:'bus',nm:'Bus Giant Ibis Phnom Penh → Kampot (08:00)',dur:'≈ 3 h 30–4 h',c:[36.9,'AUD'],rv:1,w:'Payé 36,90 AUD · ID 12go1797843376229 (aller de l’A/R 70,73 AUD).'},
  {a:2,b:3,m:'tuk',nm:'Tuk-tuk',dur:'10 min',c:[3,'USD']},
  {a:3,b:4,m:'walk',nm:'À pied',dur:'5 min',c:[0,'USD']},
  {a:4,b:5,m:'walk',nm:'À pied',dur:'10 min',c:[0,'USD']},
  {a:5,b:6,m:'walk',nm:'À pied',dur:'10 min',c:[0,'USD']}
 ];
 d.alerts=['Check-in The Magic Sponge 14:00–21:00, arrivée 17–18 approuvée : dépôt des sacs à 12:30.'];
 d.tips=['Après-midi libre : vélo de location possible à Kampot.','Dîner sur la rivière ; petit-déjeuner inclus à l’hôtel demain.'];
 d.book=['✅ Bus Giant Ibis A/R Phnom Penh ↔ Kampot (aller 26/1 08:00 · retour 28/1 13:30 · 70,73 AUD)','Check-in 14:00–21:00, bagages en dépôt à 12:30.'];
})();

/* J25 — Kampot · poivrière et Kep */
(function(){
 var d=D(24);d.food=[45,'USD'];
 delete D(24).pts[1].ap;
 d.pts.push({nm:'Hôtel · The Magic Sponge (retour)',ll:[10.6072411,104.1835714],k:'s',t:'19:30',d:'Retour, douche, dîner léger ; préparer le bus de 13:30 demain (être au terminal à 13:00).'});
 d.legs.push({a:4,b:5,m:'walk',nm:'À pied',dur:'5 min',c:[0,'USD']});
 d.alerts=['Tuk-tuk à la journée Kampot · Kep ≈28 USD : négocier le prix et l’itinéraire avant de partir.'];
 d.tips=['Bokor Hill : demi-journée en taxi, alternative à Kep si vous préférez.','Kep ≈25 km de Kampot : tuk-tuk à la journée nécessaire (≈28 USD à négocier).','La Plantation : visite gratuite ; réserver un créneau en ligne (conseillé nov.–mars).'];
 d.book=['✅ Bus Giant Ibis Kampot → Phnom Penh 28 janv. 13:30 (33,83 AUD)','Créneau La Plantation (réservation en ligne conseillée)','Tuk-tuk à la journée Kampot · Kep (≈28 USD à négocier)'];
})();

/* J26 — Kampot → Phnom Penh */
(function(){
 var d=D(25);d.focus=[3,4,5];
 pt(25,5,{d:'Navette Panha confirmée à 03:00 → Techo 03:20 (USD 15). Check-out officiel 06:30–11:00 : départ anticipé à organiser ; régler la note ce soir et rappeler l’hôte (+855 12 292 221).'});
 d.alerts=['Navette Panha 03:00 demain : régler la note ce soir, sacs prêts, rappeler l’hôte ; check-out officiel 06:30–11:00 mais départ à 03:00 à confirmer.'];
 d.tips=['Phnom Chhngok : vélo ≈12 km ou tuk-tuk ; partir avant 9h pour éviter la chaleur.','Bus Giant Ibis 13:30 : être au terminal à 13:00 (ID 12go1797843378728).','Dîner rapide sur les quais puis STAY SWEET ; coucher tôt (navette 03:00).'];
 d.book=['✅ Navette Panha STAY SWEET → Techo 29 janv. 03:00 → 03:20 (USD 15)','Check-out anticipé 03:00 à confirmer avec STAY SWEET','✅ Bus Giant Ibis Kampot → Phnom Penh 28 janv. 13:30 (33,83 AUD)'];
 if(D(25).marg&&D(25).marg[0]){var m=D(25).marg[0];m.rows[3]=['Navette pour Techo','03:00 → 03:20 (USD 15, Panha)'];m.note='Navette confirmée par WhatsApp ; rappeler l’hôte le 28 janv. Le bus de 13:30 laisse la soirée à Phnom Penh avant le vol de 7:20.';}
})();

/* J27 — Phnom Penh → KL → Perth */
(function(){
 var d=D(26);d.focus=[0,1];
 d.pts=[
  {nm:'Hôtel · STAY SWEET',ll:[11.5183152,104.8860472],k:'s',t:'03:00',rv:1,d:'Navette Panha confirmée par WhatsApp : départ 03:00, arrivée Techo 03:20, USD 15. Rappeler l’hôte le 28 janv. ; check-out anticipé à organiser.'},
  {nm:'Aéroport Techo (KTI)',ll:[11.36292,104.91661],k:'a',t:'03:20',rv:1,d:'Vol AirAsia Cambodia KT163 07:20 (PNR QJET2X). Arrivée ≈4 h avant le vol. Bagage 20 kg.'},
  {nm:'Aéroport KLIA2 (T2)',ll:[2.7395,101.6870],k:'a',t:'10:20 (heure malaisienne)',rv:1,d:'Vol 2 h (07:20 → 10:20, même billet QJET2X). Escale 3 h 50 à KLIA2 ; bagages enregistrés jusqu’à Perth (pas de réenregistrement). Vol AK606 14:10 → 19:55.'},
  {nm:'Perth (PER)',ll:[-31.9403,115.9669],k:'a',t:'19:55',rv:1,d:'Vol 5 h 45 (14:10 → 19:55). Biosécurité : semelles propres, aucun produit brut non déclaré. Poivre de Kampot scellé : à déclarer. Carte d’arrivée australienne. Parking réservé jusqu’au 30 janv.'},
  {nm:'Parking de l’aéroport de Perth · Long Term L',ll:[-31.9445,115.9670],k:'x',t:'≈ 21:30',d:'Navette T1 → Long Term L (20–30 min). Récupérer la voiture avec le ticket de sortie ; sortie avant le 30 janv. 18:00 (réf. CWZCQ · plaque 2CF3WN).'}
 ];
 d.legs=[
  {a:0,b:1,m:'grab',nm:'Navette Panha STAY SWEET → Techo (03:00 → 03:20)',dur:'20–30 min',c:[23.01,'AUD'],rv:1,w:'USD 15 (≈23,01 AUD) · prestataire : hôte Panha +855 12 292 221 · rappel le 28 janv.'},
  {a:1,b:2,m:'fl',nm:'Vol AirAsia Cambodia KT163 (07:20 → 10:20)',dur:'2 h',c:[0,'USD'],rv:1,w:'Même billet QJET2X · bagages enregistrés jusqu’à Perth.',p:[[11.36292,104.91661],[2.7395,101.6870]]},
  {a:2,b:3,m:'fl',nm:'Vol AirAsia AK606 (14:10 → 19:55)',dur:'5 h 45',c:[0,'USD'],rv:1,w:'Même billet QJET2X · escale 3 h 50 à KLIA2.',p:[[2.7395,101.6870],[-31.9403,115.9669]]},
  {a:3,b:4,m:'bus',nm:'Navette T1 → Long Term L',dur:'20–30 min',c:[0,'AUD'],n:'Récupérer la voiture ; ticket de sortie à conserver.'}
 ];
 d.alerts=['Ne pas manquer un segment du billet QJET2X (KTI→KUL puis KUL→PER) : risque de refus d’embarquement.','Biosécurité Australie : poivre de Kampot scellé et tout produit alimentaire à déclarer ; semelles propres.'];
 d.tips=['Carte d’arrivée australienne à remplir dans l’avion.','Parking Long Term L : ticket de sortie à conserver, sortie avant le 30 janv. 18:00 (réf. CWZCQ).','Vol très tôt : valises prêtes la veille, passeports et cartes à portée de main.'];
 d.book=['Carte d’arrivée australienne + déclaration biosécurité','Parking Long Term L : ticket de sortie à portée de main'];
 if(D(26).marg&&D(26).marg[0]){var m=D(26).marg[0];m.rows[2]=['Escale KLIA2','10:20 → 14:10 = 3 h 50, même billet QJET2X, bagages enregistrés jusqu’à Perth (pas de réenregistrement)'];m.note='Vols réservés : KT163 07:20 et AK606 14:10, même PNR QJET2X.';}
})();
})();
