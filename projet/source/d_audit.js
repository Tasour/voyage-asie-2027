/* AUDIT 30 déc. 2026 : correction des réservations, horaires, coordonnées et statuts
   à partir des confirmations Booking / Trip.com / 12Go / Easybook / Perth Airport / WhatsApp.
   Exécuté en dernier, après d_post.js. */
(function(){
function near(a,b){return Math.abs(a[0]-b[0])<2e-5&&Math.abs(a[1]-b[1])<2e-5}
var COORD={
 '3.1285,101.73':[3.1434508,101.72843],
 '3.2374,101.6839':[3.2374,101.6839],
 '4.6085,101.0885':[4.630237,101.0844538],
 '5.4172,100.3342':[5.41577,100.33784],
 '7.8915,98.399':[7.88262,98.38926],
 '8.085,98.91':[8.0636466,98.9162514],
 '8.912,98.534':[8.89036633399598,98.5230519888414],
 '13.762,100.498':[13.7654785,100.4981401],
 '13.7525,100.5335':[13.7540776,100.5282577],
 '13.38,103.875':[13.3793202,103.8661915],
 '11.5675,104.9235':[11.56722,104.92830],
 '10.613,104.182':[10.6072411,104.1835714],
 '11.495,104.875':[11.5183152,104.8860472],
 '5.4128,100.3449':[5.3947014,100.3642463],
 '5.4118,100.3435':[5.41200,100.3383243],
 '5.4202,100.3358':[5.4177917,100.3411285],
 '7.9296,98.3778':[7.91761,98.3957],
 '8.1005,98.9295':[8.09957,98.90567],
 '8.1155,98.9266':[8.1251461,98.9259093],
 '8.09,98.907':[8.09957,98.90567],
 '4.67028,101.07194':[4.66967,101.0734],
 '4.4686,101.3763':[4.47041,101.37949],
 '5.4038,100.2755':[5.4082633,100.2773397],
 '5.3983,100.2731':[5.3997214,100.2738891],
 '13.3667,103.8738':[13.3767276,103.8801486],
 '13.355,103.86':[13.3693922,103.8552575],
 '11.57,104.9209':[11.5744793,104.9271044],
 '10.61,104.18':[10.6089516,104.181935],
 '10.619,104.272':[10.6140854,104.3145207],
 '8.97714,98.82038':[8.9721349,98.8057812]
};
var oldKeys=Object.keys(COORD).map(function(k){return k.split(',').map(Number)});
var newVals=Object.keys(COORD).map(function(k){return COORD[k]});
function fixLL(o){if(!o||typeof o!=='object')return o;
 if(Array.isArray(o)){if(o.length===2&&typeof o[0]==='number'&&typeof o[1]==='number'){for(var i=0;i<oldKeys.length;i++)if(near(o,oldKeys[i]))return newVals[i].slice()}for(var j=0;j<o.length;j++)o[j]=fixLL(o[j]);return o}
 for(var k in o)if(typeof o[k]==='object'&&o[k])o[k]=fixLL(o[k]);return o}
fixLL(DAYS);

/* ---- Mises à jour ciblées par jour ---- */
function P(i,k){return DAYS[i]&&DAYS[i].pts&&DAYS[i].pts[k]}
function L(i,k){return DAYS[i]&&DAYS[i].legs&&DAYS[i].legs[k]}
function pt(i,k,ch){var p=P(i,k);if(p)for(var a in ch)p[a]=ch[a]}
function lg(i,k,ch){var l=L(i,k);if(l)for(var a in ch)l[a]=ch[a]}

/* J1 : bus TBS déjà réservé */
DAYS[0].book=['✅ Bus TBS Kuala Lumpur → Tanah Rata du 5 janv. 08:15 réservé (V5Z8EJ59, 35,48 AUD)'];
/* J2 */
DAYS[1].book=['✅ Bus TBS → Tanah Rata du 5 janv. 08:15 réservé (V5Z8EJ59 · Unititi n’est pas ce trajet)'];
/* J3 : check-in BRICKS */
DAYS[2].tips.push('BRICKS Cameron Hostel : check-in 14:00–00:00 ; arrivée 13:00–14:00 demandée, non garantie. Dépôt de garantie 100 MYR en espèces.');
/* J4 : bus du lendemain déjà réservé */
DAYS[3].book=['✅ Bus Tanah Rata → AmanJaya du 7 janv. 08:30 réservé (NP3ANDVS · Unititi Express · 10:45)'];
/* J5 : arrivée 10:45, Grab vers la vieille ville, textes obsolètes */
pt(4,0,{n:'Unititi Express, comptoirs 1 et 6 (tél. urgence +60 11-1610 3818). Arriver 45 min avant ; frais de terminal RM 0,50–2,00/pers.'});
pt(4,1,{t:'10:45',d:'Arrivée estimée du billet 10:45 à AmanJaya Bus Terminal, comptoir F1 (frais de terminal RM 0,50–2,00/pers.).'});
pt(4,2,{d:'Dépôt des sacs avant le check-in officiel (15:00). Arrivée 17:00–18:00 approuvée par l’hôtel. Dépôt de garantie 50 MYR en espèces.'});
lg(4,2,{m:'grab',nm:'Grab / tuk-tuk vers la vieille ville',dur:'10-15 min',c:[15,'MYR'],n:'The Great Hotel est à ≈3,8 km du centre historique : pas de marche de 5 min.'});
DAYS[4].book=['✅ Bus Tanah Rata → AmanJaya 8:30 réservé (NP3ANDVS · Unititi Express · 18,48 AUD · arrivée 10:45)'];
/* J6 : arrivée 11:19, ferry 12:00 */
pt(5,1,{nm:'Terminal Amanjaya (Meru Raya) · bus 9:15',d:'Bus Sri Maju Group · code d’embarquement SLE1J5QF · enregistrement 30 min avant · bagage 10 kg/pers. (voucher) · frais de terminal RM 0,50–2,00/pers.'});
pt(5,2,{t:'11:19',d:'Arrivée estimée du billet 11:19 à Penang Sentral (Butterworth). Terminal du ferry à ~500 m, passerelle couverte.'});
pt(5,3,{t:'≈ 12:00'});
pt(5,5,{d:'Check-in 15:00–23:00 ; arrivée 16:00–17:00 approuvée ; dépôt des bagages possible avant.'});
lg(5,1,{nm:'Bus Sri Maju Group AmanJaya → Butterworth (9:15)',w:'Payé 20,38 AUD · ID BUS27b5574a859a4a179 · code SLE1J5QF · arrivée 11:19.'});
lg(5,3,{p:[[5.3947014,100.3642463],[5.405,100.354],[5.4131567,100.3438952]]});
if(DAYS[5].marg&&DAYS[5].marg[0])DAYS[5].marg[0].rows[3]=['Arrivée à George Town prévue','≈ 12:30 (bus arrivé 11:19, ferry ≈12:00)'];
DAYS[5].book=['✅ Bus Sri Maju AmanJaya → Butterworth 9:15 réservé (BUS27b5574a859a4a179 · 20,38 AUD · arrivée 11:19)'];
/* J7 : Penang Hill lower station */
pt(6,1,{nm:'Penang Hill · station basse (funiculaire)',n:'Arriver à l’ouverture (queues dès 9h). Vue sur l’île. Retour avant 11h. Descendre vers 9:00 pour Kek Lok Si ; pause chaleur à l’heure du déjeuner. Billets en ligne ≥24 h avant.'});
/* J8 : navette n1 + Hugger */
pt(7,2,{t:'11:23',n:'Navette xploreglobe 11:00 → 11:23 (Booking 854892362). Vol AK1820 14:45 (terminal 1, réservé, PNR HING8X). Bagage 20 kg.'});
lg(7,1,{nm:'Navette xploreglobe Lil’s Inn → aéroport de Penang (11:00 → 11:23)',dur:'23 min',w:'Payé 24,18 AUD · Booking 854892362 · réf. 883944720 · pickup 15 Lorong Soo Hong.'});
DAYS[7].book=['✅ Navette xploreglobe 11:00 → 11:23 réservée (854892362)'];
/* J9 : bus Minibus 1996, arrivée 14:30 */
pt(8,2,{nm:'Phuket Bus Terminal 2 · bus 11:30',t:'11:00',n:'Check-in comptoir 28, ≥30 min avant. Bus Minibus 1996 (VIP Minibus), hotline 081-270-6593.'});
pt(8,3,{t:'14:30',d:'Arrivée estimée du billet 14:30 à Krabi Bus Terminal (Talat Kao, au nord de Krabi Town).'});
pt(8,4,{t:'≈ 14:50',d:'Dépôt des sacs ; Saran Hotel : check-in dès 14:00, arrivée 17:00–18:00 approuvée, réception 09:00–20:00.'});
lg(8,2,{nm:'Bus Minibus 1996 Phuket BT2 → Krabi BT (11:30)',dur:'≈ 3 h (11:30 → 14:30)',w:'Payé 33,51 AUD · ID AAXF9870 · comptoir 28.'});
DAYS[8].book=['✅ Bus Minibus 1996 Phuket BT2 → Krabi BT 11:30 réservé (AAXF9870 · arrivée 14:30)'];
/* J10 */
DAYS[9].book=['✅ Van Krabi → Khao Sok du 13 janv. 10:30 réservé (AAXG0508 · 30,07 AUD)'];
/* J11 : van + Khao Sok Eco House, plus de raft house */
pt(10,1,{nm:'Krabi Bus Terminal · van 10:30',t:'10:15',d:'Van réservé à 10:30 (Krabi Bus Terminal → Khao Sok Transfer), transfert jusqu’à Khao Sok Eco House inclus.'});
delete P(10,1).ap;
pt(10,2,{nm:'Hôtel · Khao Sok Eco House',t:'≈ 14:10–14:30',d:'Check-in 15:00–19:00 ; arrivée 16:00–17:00 approuvée. Sauvegardez le bagage en attendant.'});
lg(10,0,{nm:'Grab / tuk-tuk hôtel → Krabi Bus Terminal',dur:'15 min'});
lg(10,1,{nm:'Van Krabi Bus Terminal → Khao Sok Eco House (10:30)',dur:'3 h 30-4 h',w:'Payé 30,07 AUD · ID AAXG0508 · transfert hôtel inclus.'});
DAYS[10].alerts=['Van 10:30 réservé (AAXG0508), arrivée ≈14:10–14:30, check-in 15:00–19:00 (16–17 approuvé). Plus de raft house : nuit à Khao Sok Eco House.'];
DAYS[10].book=['✅ Van Krabi → Khao Sok Transfer 10:30 réservé (AAXG0508 · 30,07 AUD)'];
/* J12 */
pt(11,0,{nm:'Hôtel · Khao Sok Eco House'});
pt(11,3,{nm:'Hôtel · Khao Sok Eco House'});
/* J13 : minivan privé 11:00 */
pt(12,0,{nm:'Hôtel · Khao Sok Eco House',t:'11:00',d:'Minivan privé réservé avec l’hôtel pour 11:00 → URT (≈1 500 THB, paiement sur place confirmé). Check-out 11:00–12:00 : régler et remettre les clés avant 11:00.'});
pt(12,1,{t:'≈ 13:00',d:'Vol FD3232 15:55 (réservé, PNR VYR24F). Bagage limité à 15 kg.'});
lg(12,0,{nm:'Minivan privé Khao Sok Eco House → aéroport Surat Thani (11:00)',dur:'≈ 2 h',c:[1500,'THB'],rv:1,w:'Confirmé via messagerie Booking · ≈1 500 THB pour 2 · paiement sur place confirmé.'});
DAYS[12].alerts=['Vol FD3232 15:55 : minivan privé réservé à 11:00, arrivée URT ≈13:00, marge ≈2 h 45.'];
DAYS[12].book=['✅ Minivan privé Khao Sok Eco House → URT 11:00 réservé (≈1 500 THB, paiement sur place)'];
if(DAYS[12].marg&&DAYS[12].marg[0]){var m13=DAYS[12].marg[0];m13.rows[1]=['Départ de l’hôtel (Khao Sok Eco House)','11:00'];m13.rows[2]=['Arrivée à l’aéroport visée','13:00 (2 h 55 avant)'];m13.rows[3]=['Dernier départ acceptable','11:30 (≈2 h 25 avant)'];m13.note='Minivan privé confirmé par messagerie avec l’hôte ; ≈1 500 THB à régler sur place.'}
/* J16 : aéroport DMK confirmé */
DAYS[15].book=['e-Visa Cambodge imprimé / hors-ligne','✅ Vol FD614 du 19 janv. 15:50 au départ de DMK T1 (PNR TY3P5V)'];
/* J17 : navette DMK + Piseth */
pt(16,0,{nm:'Hôtel · Diamond Bangkok Apartment',d:'Check-out jusqu’à 11:30 ; dépôt des bagages le matin autorisé par l’hôtel.'});
pt(16,1,{t:'12:29',d:'Vol Thai AirAsia FD614 15:50 (DMK T1, PNR TY3P5V). Navette I Can Phuket 12:00 → 12:29, réf. 151500352.'});
pt(16,3,{d:'Hôte Piseth Yan (+855 93 300 240). Transfert SAI → homestay à réserver ≥24 h avant : voiture USD 25 (~45 min) ou tuk-tuk USD 16 (~60 min). Wi-Fi : Angkor Piseth Homestay / homestay.'});
lg(16,0,{nm:'Navette I Can Phuket Diamond Bangkok → DMK (12:00 → 12:29)',dur:'29 min',w:'Payé 27,67 AUD · Booking 188237196 · réf. prestataire 151500352.'});
lg(16,2,{w:'À réserver ≥24 h avant avec l’hôte : voiture USD 25 ou tuk-tuk USD 16 (aéroport SAI à 50 km).'});
DAYS[16].book=DAYS[16].book.filter(function(x){return !/Phare Circus/.test(x)});
DAYS[16].book.push('Réserver le transfert SAI → Angkor Piseth Homestay (≥24 h avant : USD 16 / 25)');
DAYS[16].book.push('Option : billets Phare Circus 20:00 (76 USD pour 2)');
/* J18 : lever du soleil + billetterie + tuktuk */
pt(17,2,{d:'Ouvert 5h-17h30. Épaules et genoux couverts. Lever du soleil ≈ 6:31 le 20 janv.'});
DAYS[17].book=['Pass Angkor 3 jours 62 USD/pers. à la billetterie vers 5:00','Confirmer le tuk-tuk avec l’hôte : 17 USD/jour (3 j ≈ 51 USD)'];
/* J20 : Banteay Srei 8:00 + bus du lendemain */
pt(19,1,{t:'8:00'});
lg(19,0,{nm:'Tuk-tuk à la journée (départ 7:00)',dur:'≈ 1 h'});
DAYS[19].alerts=['Confirmer avec le chauffeur que le tarif 17 USD/jour couvre ce circuit éloigné (~110 km) et le retour à l’hôtel.'];
DAYS[19].book=['✅ Bus Giant Ibis Siem Reap → Phnom Penh du 23 janv. 08:45 réservé (12go1797842553850 · 52,28 AUD)'];
/* J21 : Giant Ibis SR */
pt(20,1,{nm:'Siem Reap Giant Ibis · départ 8:45',t:'8:30',d:'Bus Giant Ibis 08:45 → ≈14:45 (ID 12go1797842553850). Terminal derrière l’Old Stadium / Khmer Pub Street.'});
pt(20,2,{t:'≈ 14:45'});
lg(20,1,{nm:'Bus Giant Ibis Siem Reap → Phnom Penh (08:45)',w:'Payé 52,28 AUD · ID 12go1797842553850 · arrivée ≈14:45.'});
DAYS[20].tips=DAYS[20].tips.filter(function(x){return !/réserver quelques jours/.test(x)});
DAYS[20].book=['✅ Bus Giant Ibis Siem Reap → Phnom Penh 08:45 réservé (12go1797842553850)'];
/* J23 : bus du lendemain */
DAYS[22].book=['✅ Bus Giant Ibis Phnom Penh → Kampot du 26 janv. 08:00 réservé (12go1797843376229 · 36,90 AUD)'];
/* J24 : Giant Ibis PP → Kampot */
pt(23,1,{nm:'Phnom Penh Giant Ibis · départ 8:00',t:'7:30',d:'Départ Giant Ibis 08:00 → ≈12:00 (ID 12go1797843376229). Terminal Street 106 / Night Market.'});
pt(23,2,{nm:'Kampot Giant Ibis',t:'≈ 12:00'});
lg(23,1,{nm:'Bus Giant Ibis Phnom Penh → Kampot (08:00)',c:[36.90,'AUD'],w:'Payé 36,90 AUD · ID 12go1797843376229 (aller de l’A/R 70,73 AUD).'});
DAYS[23].book=['✅ Bus Giant Ibis aller-retour Phnom Penh ↔ Kampot réservé (aller 26/1 08:00 · retour 28/1 13:30 · 70,73 AUD)'];
/* J25 : La Plantation + retour 13:30 */
pt(24,1,{d:'Visite gratuite, dégustation. Poivre de Kampot à emporter (déclarer à l’arrivée en Australie). Coordonnées exactes OSM.'});
lg(24,0,{p:[[10.6072411,104.1835714],[10.615,104.23],[10.6140854,104.3145207]]});
lg(24,1,{p:[[10.6140854,104.3145207],[10.50,104.30],[10.479,104.32]]});
DAYS[24].book=['✅ Bus Giant Ibis Kampot → Phnom Penh du 28 janv. 13:30 réservé (12go1797843378728 · 33,83 AUD)','Créneau de visite La Plantation (réservation en ligne conseillée de novembre à mars)'];
/* J26 : retour 13:30, plus d'alerte Kep supprimé */
pt(25,2,{nm:'Kampot Giant Ibis · départ 13:30',t:'13:00',d:'Bus Giant Ibis 13:30 → ≈17:15 (ID 12go1797843378728).'});
pt(25,3,{t:'≈ 17:15'});
lg(25,2,{nm:'Bus Giant Ibis Kampot → Phnom Penh (13:30)',c:[33.83,'AUD'],w:'Payé 33,83 AUD · ID 12go1797843378728 (retour de l’A/R 70,73 AUD).',p:[[10.6089516,104.181935],[10.9,104.5],[11.2,104.8],[11.5744793,104.9271044]]});
DAYS[25].alerts=DAYS[25].alerts.filter(function(x){return !/Kep supprimé/.test(x)});
DAYS[25].book=['✅ Navette Panha STAY SWEET → Techo le 29 janv. 03:00 → 03:20 réservée (USD 15 · rappel le 28)'];
/* J27 : départ 03:00 */
pt(26,0,{nm:'Hôtel · STAY SWEET',t:'03:00',d:'Navette Panha confirmée par WhatsApp : départ 03:00, arrivée Techo 03:20, USD 15. Rappeler l’hôte le 28 janv. ; check-out anticipé à organiser.'});
pt(26,1,{t:'03:20',d:'Vol AirAsia Cambodia KT163 07:20 (PNR QJET2X). Arrivée ≈4 h avant le vol. Bagage 20 kg.'});
pt(26,2,{d:'Vol 2 h (07:20 → 10:20, même billet QJET2X). Escale 3 h 50 à KLIA2 ; bagages enregistrés jusqu’à Perth (pas de réenregistrement). Vol AK606 14:10 → 19:55.'});
lg(26,0,{nm:'Navette Panha STAY SWEET → Techo (03:00 → 03:20)',dur:'20-30 min',c:[23.01,'AUD'],w:'USD 15 (≈23,01 AUD) · prestataire : hôte Panha +855 12 292 221 · rappel le 28 janv.'});
DAYS[26].alerts.push('Ne pas manquer un segment du billet QJET2X (KTI→KUL puis KUL→PER) : risque de refus d’embarquement.');
if(DAYS[26].marg&&DAYS[26].marg[0]){var m27=DAYS[26].marg[0];m27.rows[0]=['Navette STAY SWEET → Techo','03:00 → 03:20 (USD 15, Panha)'];m27.rows[1]=['Vol KT163 07:20','arrivée KLIA2 10:20, même billet QJET2X'];m27.note='Bagages enregistrés jusqu’à Perth : pas d’immigration ni de réenregistrement à KLIA2.'}

/* Nettoyage de textes obsolètes dans PRAT */
function walkStr(o){if(!o||typeof o!=='object')return;for(var k in o){if(typeof o[k]==='string'){o[k]=o[k].replace(/Giant Ibis : Siem Reap → Battambang 8h30 et 13h30 ; Phnom Penh → Kampot 8h et 14h45 ; Kampot → Phnom Penh 8h30, 14h45, 19h \(tarifs non trouvés\)\./g,'Giant Ibis : Siem Reap → Phnom Penh 8:45 (52,28 AUD) ; Phnom Penh → Kampot 8:00 (36,90 AUD) ; Kampot → Phnom Penh 13:30 (33,83 AUD) — réservés.');}else walkStr(o[k])}}
walkStr(PRAT);
if(PRAT.planb)PRAT.planb=PRAT.planb.map(function(x){return [x[0].replace(/14:45 au plus tard/,'13:30 (billet réservé)'),x[1].replace(/de 14:45 au plus tard, jamais celui de 19:00/,'de 13:30 (billet réservé), jamais celui de 19:00')]});

/* ---- BOOK : réécriture complète, fidèle aux confirmations ---- */
BOOK.length=0;
BOOK.push(
 ['h1','🛏 RÉSERVÉ · KL · Upstairs Downstairs CoLiving Kampung Pandan, 37 Jalan Kampung Pandan (3→5 janv., 2 nuits)','FAIT','Booking 10516240095894811809 · PIN 244639 · +60 10-226 4293 · 48,41 AUD payé',null,1],
 ['h2','🛏 RÉSERVÉ · Tanah Rata · BRICKS Cameron Hostel, 67B Persiaran Camelia 3 (5→7 janv., 2 nuits)','FAIT','Booking 6264993303 · PIN 1186 · +60 5 495 6658 · 55,74 AUD payé · dépôt 100 MYR',null,3],
 ['h3','🛏 RÉSERVÉ · Ipoh · The Great Hotel, 163A Jalan Kuala Kangsar (7→8 janv., 1 nuit)','À PAYER','Booking 6280946088 · PIN 5253 · +60 10-882 4811 · 23,94 AUD / MYR 64,84 à venir',[23.94,'AUD'],5],
 ['h4','🛏 RÉSERVÉ · Penang · Li’s Inn, 19 Lorong Soo Hong (8→10 janv., 2 nuits)','FAIT','Booking 5922076751 · PIN 9541 · +60 12 345 9548 · 53,44 AUD payé',null,6],
 ['h5','🛏 RÉSERVÉ · Phuket · Hugger Hostel, 64/4 Moo 4 Rasada Road (10→11 janv., 1 nuit)','FAIT','Booking 12007001940655701835 · PIN 931798 · +66 98 669 9316 · 47,19 AUD payé',null,8],
 ['h6','🛏 RÉSERVÉ · Krabi · Saran Hotel Krabi Thailand, 16-18-20 Soi Maharat 6 (11→13 janv., 2 nuits)','FAIT','Booking 5708125149 · PIN 5657 · +66 80 693 9101 · 50,27 AUD payé',null,9],
 ['h7','🛏 RÉSERVÉ · Khao Sok · Khao Sok Eco House, Farmerfamily (13→15 janv., 2 nuits)','À PAYER','Booking 5920649350 · PIN 0608 · +66 97 968 9511 · 75,52 AUD à venir (débit auto)',[75.52,'AUD'],11],
 ['h8','🛏 RÉSERVÉ · Bangkok · Samsen Sam Place, 48 Soi Sam Sen 3 (15→17 janv., 2 nuits)','FAIT','Booking 5927538843 · PIN 1367 · +66 2 628 7067 · 56,06 AUD payé',null,13],
 ['h9','🛏 RÉSERVÉ · Bangkok · Diamond Bangkok Apartment, 1/1 Soi Phetchaburi 10 (17→19 janv., 2 nuits)','À PAYER','Booking 6003142563 · PIN 1564 · +66 2 216 6999 · THB 1 701 ≈ 76,91 AUD à payer sur place + dépôt THB 500',[76.91,'AUD'],15],
 ['h10','🛏 RÉSERVÉ · Siem Reap · Angkor Piseth Homestay, #0091 Traing Village (19→23 janv., 4 nuits)','À PAYER','Booking 5507931719 · PIN 4721 · +855 93 300 240 · 87,97 AUD / USD 57,28 (prépaiement établissement à confirmer)',[87.97,'AUD'],17],
 ['h11','🛏 RÉSERVÉ · Phnom Penh · Best Central Point Hotel, 35 St 172 (23→26 janv., 3 nuits)','FAIT','Booking 7408937352650504357 · PIN 155746 · +855 96 525 3696 · 94,34 AUD payé',null,21],
 ['h12','🛏 RÉSERVÉ · Kampot · The Magic Sponge, St 730 (26→28 janv., 2 nuits)','À PAYER','Booking 5708108898 · PIN 2564 · +855 17 946 428 · USD 56 ≈ 86 AUD à payer sur place (petit-déj inclus)',[86,'AUD'],24],
 ['h13','🛏 RÉSERVÉ · Phnom Penh · STAY SWEET, #3 St 3A Dangkao (28→29 janv., 1 nuit)','À PAYER','Booking 5026186416 · PIN 7840 · +855 12 292 221 · 40,23 AUD à venir (débit auto)',[40.23,'AUD'],26],
 ['pk','🅿 RÉSERVÉ · Parking Perth Long Term L (2→30 janv., entrée 18:00 / sortie 18:00)','FAIT','Perth Airport · réf. CWZCQ · plaque 2CF3WN · payé 109,00 AUD (GST 9,91)',null,1],
 ['b1','Visa australien / formalités de rentrée (retour le 29 janv.)','FORMALITÉ','Site officiel (Home Affairs)',null,0],
 ['f1','✈ RÉSERVÉ · AirAsia AK605 · Perth T1 04:40 → Kuala Lumpur T2 10:20 (3 janv., 5 h 40)','FAIT','Payé 1 174,00 AUD · bagage 20 kg · PNR NJPWKH · Trip 1306273998001985 · PIN 1400',null,1],
 ['f2','✈ RÉSERVÉ · AirAsia AK1820 · Penang T1 14:45 → Phuket 14:55 (10 janv., 1 h 10)','FAIT','Payé 171,40 AUD · bagage 20 kg · PNR HING8X · Trip 1306274111745217 · PIN 6941',null,8],
 ['f3','✈ RÉSERVÉ · Thai AirAsia FD3232 · Surat Thani T1 15:55 → Bangkok DMK T2 17:10 (15 janv., 1 h 15)','FAIT','Payé 208,80 AUD · bagage 15 kg · PNR VYR24F · Trip 1306274111982273 · PIN 4924',null,13],
 ['f4','✈ RÉSERVÉ · Thai AirAsia FD614 · Bangkok DMK T1 15:50 → Siem Reap SAI 16:55 (19 janv., 1 h 05)','FAIT','Payé 460,00 AUD · bagage 20 kg · PNR TY3P5V · Trip 1306274112190081 · PIN 9886',null,17],
 ['f5','✈ RÉSERVÉ · KT163 Phnom Penh Techo 07:20 → KL T2 10:20 + AK606 KL T2 14:10 → Perth T1 19:55 (29 janv., escale 3 h 50)','FAIT','Payé 1 944,60 AUD · 1 seul PNR QJET2X · bagages enregistrés jusqu’à Perth · Trip 1306274112660097 · PIN 4129',null,27],
 ['b6','🚌 RÉSERVÉ · TBS Kuala Lumpur → Tanah Rata (5 janv., 08:15)','FAIT','Payé 35,48 AUD · ID V5Z8EJ59 · opérateur/arrivée à confirmer',[35.48,'AUD'],3],
 ['b11','Land Rover Mossy Forest (6 janv.)','À RÉSERVER','Via l’hôtel de Tanah Rata · 120 MYR',[120,'MYR'],4],
 ['b5a','🚌 RÉSERVÉ · Unititi Express Tanah Rata → AmanJaya (7 janv., 08:30 → 10:45)','FAIT','Payé 18,48 AUD · ID NP3ANDVS · comptoirs 1/6 · places 9/10',[18.48,'AUD'],5],
 ['b5','🚌 RÉSERVÉ · Sri Maju AmanJaya → Butterworth Penang Sentral (8 janv., 09:15 → 11:19)','FAIT','Payé 20,38 AUD · ID BUS27b5574a859a4a179 · code SLE1J5QF · places 9/10',[20.38,'AUD'],6],
 ['b14','TDAC Thaïlande (dans les 3 jours avant le 10 janv., arrivée à Phuket)','FORMALITÉ','Site officiel TDAC (gratuit)',[0,'THB'],8],
 ['b7b','🚌 RÉSERVÉ · Minibus 1996 Phuket BT2 → Krabi BT (11 janv., 11:30 → 14:30)','FAIT','Payé 33,51 AUD · ID AAXF9870 · comptoir 28 · hotline 081-270-6593',[33.51,'AUD'],9],
 ['b16','🚐 RÉSERVÉ · Van Krabi Bus Terminal → Khao Sok Transfer (13 janv., 10:30)','FAIT','Payé 30,07 AUD · ID AAXG0508 · transfert hôtel inclus',[30.07,'AUD'],11],
 ['b10b','Excursion à la journée au lac Cheow Lan (14 janv.)','À RÉSERVER','Via Khao Sok Eco House / agence · ≈1 500 THB/pers. (estimation)',[3000,'THB'],12],
 ['b12','Assurance voyage (numéro d’urgence 24/7 noté sur papier) + consultation médicale voyage','FORMALITÉ','AVANT LE 31 DÉC. · Médecin voyage / assureur',null,0],
 ['b13','MDAC Malaisie (3 jours avant l’arrivée du 3 janv.)','FORMALITÉ','31 DÉC.-2 JANV. · imigresen-online.imi.gov.my (gratuit)',[0,'MYR'],1],
 ['b15','e-Visa Cambodge ≈30 USD/pers. + formulaire d’arrivée (dans les 7 jours avant le 19 janv.)','FORMALITÉ','AVANT LE 19 JANV. · Site officiel du gouvernement uniquement',[60,'USD'],17],
 ['b26','Cirque Phare 20:00 (option, soir du 19 janv.), 38/28/18 USD/pers.','OPTIONNEL','Site officiel de Phare',[76,'USD'],17],
 ['b17','Pass Angkor 3 jours, 62 USD/pers. : acheté sur place le 20 janv. vers 5:00','SUR PLACE','Billetterie (carte bancaire/espèces)',[124,'USD'],18],
 ['b18','Tuk-tuk Angkor 3 jours (18-20 janv.) via l’hôte Piseth','À RÉSERVER','17 USD/jour (≈51 USD / 85 AUD pour 3 j) · confirmer circuit sites éloignés J20',[85,'AUD'],18],
 ['b20','🚌 RÉSERVÉ · Giant Ibis Siem Reap → Phnom Penh (23 janv., 08:45 → ≈14:45)','FAIT','Payé 52,28 AUD · ID 12go1797842553850',[52.28,'AUD'],21],
 ['b21','🚌 RÉSERVÉ · Giant Ibis Phnom Penh → Kampot (26 janv., 08:00) + retour (28 janv., 13:30)','FAIT','Payé 70,73 AUD A/R · aller 36,90 (12go1797843376229) · retour 33,83 (12go1797843378728)',[70.73,'AUD'],24],
 ['b23','🚕 RÉSERVÉ · Navette Panha STAY SWEET → Techo (29 janv., 03:00 → 03:20)','FAIT','USD 15 (≈23,01 AUD) · WhatsApp +855 12 292 221 · rappeler le 28 janv. · débit à confirmer',[23.01,'AUD'],26],
 ['n1','🚕 RÉSERVÉ · Navette xploreglobe Li’s Inn → aéroport de Penang (10 janv., 11:00 → 11:23)','FAIT','Payé 24,18 AUD · Booking 854892362 · réf. 883944720 · pickup 15 Lorong Soo Hong',[24.18,'AUD'],8],
 ['n2','🚐 RÉSERVÉ · Minivan privé Khao Sok Eco House → aéroport Surat Thani (15 janv., 11:00)','FAIT','≈1 500 THB pour 2 · confirmé par messagerie Booking · paiement sur place (hôte a confirmé)',[1500,'THB'],13],
 ['n3','🚕 RÉSERVÉ · Navette I Can Phuket Diamond Bangkok → DMK (19 janv., 12:00 → 12:29)','FAIT','Payé 27,67 AUD · Booking 188237196 · réf. 151500352 · Terminal 1 départs internationaux',[27.67,'AUD'],17]
);

/* ---- Statuts et détails des hébergements (affichés par sleepHtml) ---- */
var SLEEP={
 kl:{phone:'+60 10-226 4293',book:'10516240095894811809',pin:'244639',pay:'48,41 AUD payé',cancel:'Gratuite jusqu’au 28 déc. 2026 23:59'},
 cam:{phone:'+60 5 495 6658 / +60 19-661 7081',book:'6264993303',pin:'1186',pay:'55,74 AUD payé',ci:'14:00–00:00',co:'10:00–12:00',cancel:'24,05 AUD jusqu’au 5 janv. 23:59 ; puis 48,11 AUD',deposit:'100 MYR en espèces'},
 ipo:{phone:'+60 10-882 4811',book:'6280946088',pin:'5253',pay:'23,94 AUD / MYR 64,84 à régler (non payé)',ci:'15:00–00:00 (arrivée 17–18 approuvée)',co:'11:30–12:00',cancel:'Gratuite jusqu’au 1 janv. 23:59',deposit:'50 MYR en espèces'},
 pen:{phone:'+60 12 345 9548',book:'5922076751',pin:'9541',pay:'53,44 AUD payé',ci:'15:00–23:00 (arrivée 16–17 approuvée)',co:'11:00',cancel:'Non remboursable'},
 phu:{phone:'+66 98 669 9316',book:'12007001940655701835',pin:'931798',reg:'735615995',pay:'47,19 AUD payé',cancel:'Non remboursable'},
 kra:{phone:'+66 80 693 9101',book:'5708125149',pin:'5657',pay:'50,27 AUD payé',ci:'dès 14:00 (arrivée 17–18 approuvée ; réception 09–20)',co:'11:30–12:00',cancel:'Non remboursable'},
 kho:{phone:'+66 97 968 9511 / +66 93 791 1321',book:'5920649350',pin:'0608',pay:'75,52 AUD à venir (débit auto annoncé)',ci:'15:00–19:00 (arrivée 16–17 approuvée)',co:'11:00–12:00',cancel:'Gratuite jusqu’au 5 janv. 23:59'},
 sam:{phone:'+66 2 628 7067',email:'info@samsensam.com',book:'5927538843',pin:'1367',pay:'56,06 AUD payé',ci:'14:00–23:00 (arrivée 17–18 approuvée)',co:'07:00–11:30',cancel:'Non remboursable'},
 dia:{phone:'+66 2 216 6999',book:'6003142563',pin:'1564',pay:'THB 1 701 ≈ 76,91 AUD à payer sur place (carte)',ci:'dès 12:30 (bagages le matin ok)',co:'jusqu’à 11:30',cancel:'Gratuite jusqu’au 15 janv. 23:59',deposit:'500 THB en espèces'},
 sie:{phone:'+855 93 300 240',email:'yanpiseth1506@gmail.com',book:'5507931719',pin:'4721',pay:'87,97 AUD / USD 57,28 · prépaiement établissement à confirmer',ci:'14:00–23:30 (arrivée 17–18 approuvée ; >20 h prévenir)',co:'05:00–12:00',cancel:'Non remboursable',wifi:'Angkor Piseth Homestay / homestay'},
 pp1:{phone:'+855 96 525 3696 / +855 23 986 296',book:'7408937352650504357',pin:'155746',reg:'19655246557',pay:'94,34 AUD payé',ci:'14:00',co:'12:00',cancel:'47,17 AUD jusqu’au 21 janv. 23:59 ; puis 94,34 AUD'},
 kam:{phone:'+855 17 946 428',book:'5708108898',pin:'2564',pay:'USD 56 ≈ 86 AUD à payer sur place',ci:'14:00–21:00 (arrivée 17–18 approuvée ; pas après 22 h)',co:'07:30–11:30',cancel:'Gratuite jusqu’au 26 janv. 18:00',note:'Petit-déjeuner inclus.'},
 pp2:{phone:'+855 12 292 221 / +855 10 292 221',book:'5026186416',pin:'7840',pay:'40,23 AUD à venir (débit auto annoncé)',ci:'14:00–23:00 (arrivée 16–17 approuvée)',co:'06:30–11:00 (départ 03:00 à organiser)',cancel:'Remboursable jusqu’au 25 janv. 23:59'}
};
var KEYS=['kl','kl','cam','cam','ipo','pen','pen','phu','kra','kra','kho','kho','sam','sam','dia','dia','sie','sie','sie','sie','pp1','pp1','pp1','kam','kam','pp2'];
var HINFO={
 kl:{nm:'Upstairs Downstairs CoLiving Kampung Pandan',addr:'37 Jalan Kampung Pandan, 55100 Kuala Lumpur',tot:48.41},
 cam:{nm:'BRICKS Cameron Hostel',addr:'67B Persiaran Camelia 3, 39000 Tanah Rata',tot:55.74},
 ipo:{nm:'The Great Hotel (Ipoh)',addr:'163A Jalan Kuala Kangsar, Ipoh Grove, 30010 Ipoh',tot:23.94},
 pen:{nm:'Li’s Inn',addr:'19 Lorong Soo Hong, 10300 George Town',tot:53.44},
 phu:{nm:'Hugger Hostel',addr:'64/4 Moo 4 Rasada Road, Tambol Talad Neun, 83000 Phuket',tot:47.19},
 kra:{nm:'Saran Hotel Krabi Thailand',addr:'16-18-20 Soi Maharat 6, 81000 Krabi',tot:50.27},
 kho:{nm:'Khao Sok Eco House',addr:'Farmerfamily, 84250 Khao Sok',tot:75.52},
 sam:{nm:'Samsen Sam Place',addr:'48 Soi Sam Sen 3, Samsen Road, Banglumpoo, 10200 Bangkok',tot:56.06},
 dia:{nm:'Diamond Bangkok Apartment',addr:'1/1 Soi Phetchaburi 10, Phetburi Road, Ratchathewi, 10400 Bangkok',tot:76.91},
 sie:{nm:'Angkor Piseth Homestay',addr:'#0091 Traing Village, Slor Kram Commune, Siem Reap',tot:87.97},
 pp1:{nm:'Best Central Point Hotel',addr:'35 St 172, Sangkat Chey Chum Nas, Khan Daun Penh, Phnom Penh',tot:94.34},
 kam:{nm:'The Magic Sponge',addr:'St 730, Kampot',tot:86},
 pp2:{nm:'STAY SWEET',addr:'#3 St 3A, More Village, Sangkat Dangkao, Khan Dangkao, Phnom Penh',tot:40.23}
};
DAYS.forEach(function(d,i){var s=d.sleep,k=KEYS[i],v=SLEEP[k],h=HINFO[k];if(!s||!v||!h)return;
 delete s.ci;delete s.co;delete s.ap;delete s.note;
 for(var f in v){if(f==='pay'){s.payst=v[f];s.paid=/payé$/i.test(v[f]);}else s[f]=v[f]}
 if(!s.paid)delete s.paid;
 s.nm=h.nm;s.addr=h.addr;s.tot=h.tot;s.c=[h.tot,'AUD'];
 d.pts.forEach(function(p){if(p.k==='s'&&/^Hôtel ·|^Retour à l’hôtel/.test(p.nm)){
  delete p.ap;
  p.nm=p.nm.replace(/Hébergement de Phuket \(nom non noté\)/g,'Hugger Hostel')
           .replace(/Farmer Family/g,'Khao Sok Eco House')
           .replace(/Jalan Hotel/g,'Saran Hotel Krabi Thailand').replace(/Hôtel · Krabi Town/g,'Hôtel · Saran Hotel Krabi Thailand')
           .replace(/Angkor Pisech Homestay/g,'Angkor Piseth Homestay')
           .replace(/Lift Stay Sweet/g,'STAY SWEET')
           .replace(/\s*\(nom d’après vos notes\)/g,'');
  if(p.d)p.d=p.d.replace(/dans vos notes/g,'dans le carnet');
 }});
});
if(DAYS[11]&&DAYS[11].alerts)DAYS[11].alerts=DAYS[11].alerts.map(function(x){return x.replace(/Farmer Family/g,'Khao Sok Eco House')});

/* ---- Détails complets consultables dans l'onglet Réservations ---- */
function r(id,cat,title,dates,amount,pay,refs,contact,hours,gps,notes){return {id:id,cat:cat,title:title,dates:dates,amount:amount,pay:pay,refs:refs,contact:contact,hours:hours,gps:gps,notes:notes}}
window.RES=[
 r('h1','🛏 Hébergement','Upstairs Downstairs CoLiving Kampung Pandan','3→5 janv. · 2 nuits','48,41 AUD','Payé','Booking 10516240095894811809 · PIN 244639 · n° enreg. 734971671','+60 10-226 4293','Check-in/out horaires non affichés','3.1434508, 101.72843','37 Jalan Kampung Pandan, 55100 KL · chambre Standard lit Queen · demande bagages 11h non garantie · annulation 48,41 AUD dès le 29 déc.'),
 r('h2','🛏 Hébergement','BRICKS Cameron Hostel','5→7 janv. · 2 nuits','55,74 AUD','Payé','Booking 6264993303 · PIN 1186','+60 5 495 6658 / +60 19-661 7081','CI 14:00–00:00 · CO 10:00–12:00','4.47026, 101.37539','67B Persiaran Camelia 3 · double salle de bains commune · dépôt 100 MYR espèces · annulation 24,05 AUD jusqu’au 5 janv. 23:59'),
 r('h3','🛏 Hébergement','The Great Hotel','7→8 janv. · 1 nuit','23,94 AUD / MYR 64,84','À régler (débit à venir)','Booking 6280946088 · PIN 5253','+60 10-882 4811','CI 15:00–00:00 (17–18 ok) · CO 11:30–12:00','4.630237, 101.084454','163A Jalan Kuala Kangsar, Ipoh Grove · double Deluxe Queen · dépôt 50 MYR espèces · gratuite jusqu’au 1 janv. 23:59'),
 r('h4','🛏 Hébergement','Li’s Inn','8→10 janv. · 2 nuits','53,44 AUD','Payé','Booking 5922076751 · PIN 9541','+60 12 345 9548','CI 15:00–23:00 (16–17 ok) · CO 11:00','5.41577, 100.33784','19 Lorong Soo Hong, George Town · double salle de bains commune · non remboursable'),
 r('h5','🛏 Hébergement','Hugger Hostel','10→11 janv. · 1 nuit','47,19 AUD','Payé','Booking 12007001940655701835 · PIN 931798 · n° enreg. 735615995','+66 98 669 9316','Horaires non affichés (site : 14:00 / 12:00)','7.88262, 98.38926','64/4 Moo 4 Rasada Road, Phuket · double salle de bains privative · non remboursable'),
 r('h6','🛏 Hébergement','Saran Hotel Krabi Thailand','11→13 janv. · 2 nuits','50,27 AUD','Payé','Booking 5708125149 · PIN 5657','+66 80 693 9101','CI dès 14:00 (17–18 ok) · CO 11:30–12:00 · réception 09–20','8.0636466, 98.9162514','16-18-20 Soi Maharat 6, Krabi Town · double Deluxe · non remboursable'),
 r('h7','🛏 Hébergement','Khao Sok Eco House','13→15 janv. · 2 nuits','75,52 AUD','À régler (débit auto annoncé)','Booking 5920649350 · PIN 0608','+66 97 968 9511 / +66 93 791 1321','CI 15:00–19:00 (16–17 ok) · CO 11:00–12:00','8.8903663, 98.5230520','Farmerfamily, 84250 Khao Sok · bungalow ventilateur, salle de bains commune · gratuite jusqu’au 5 janv. 23:59 · ⚠ van `n2` à 11:00'),
 r('h8','🛏 Hébergement','Samsen Sam Place','15→17 janv. · 2 nuits','56,06 AUD','Payé','Booking 5927538843 · PIN 1367','+66 2 628 7067 · info@samsensam.com','CI 14:00–23:00 (17–18 ok) · CO 07:00–11:30','13.7654785, 100.4981401','48 Soi Sam Sen 3, Banglumpoo · double/2 lits salle de bains commune · non remboursable'),
 r('h9','🛏 Hébergement','Diamond Bangkok Apartment','17→19 janv. · 2 nuits','THB 1 701 ≈ 76,91 AUD','À payer sur place','Booking 6003142563 · PIN 1564','+66 2 216 6999','CI dès 12:30 (bagages matin ok) · CO jusqu’à 11:30','13.7540776, 100.5282577','1/1 Soi Phetburi 10, Ratchathewi · appartement entier · dépôt 500 THB espèces · Visa/Mastercard/JCB · gratuite jusqu’au 15 janv. 23:59'),
 r('h10','🛏 Hébergement','Angkor Piseth Homestay','19→23 janv. · 4 nuits','87,97 AUD / USD 57,28','Prépaiement établissement à confirmer','Booking 5507931719 · PIN 4721','+855 93 300 240 (WhatsApp/Telegram) · yanpiseth1506@gmail.com','CI 14:00–23:30 (17–18 ok ; >20h prévenir) · CO 05:00–12:00','13.3793202, 103.8661915','#0091 Traing Village, Slor Kram · double en bois · Wi-Fi Angkor Piseth Homestay / homestay · transfert SAI à réserver ≥24h (voiture USD 25 / tuk-tuk USD 16)'),
 r('h11','🛏 Hébergement','Best Central Point Hotel','23→26 janv. · 3 nuits','94,34 AUD','Payé','Booking 7408937352650504357 · PIN 155746 · n° enreg. 19655246557','+855 96 525 3696 / +855 23 986 296','CI 14:00 · CO 12:00','11.56722, 104.92830','35 St 172, Daun Penh · double Supérieure avec fenêtre · 47,17 AUD jusqu’au 21 janv. 23:59'),
 r('h12','🛏 Hébergement','The Magic Sponge','26→28 janv. · 2 nuits','USD 56 ≈ 86 AUD','À payer sur place','Booking 5708108898 · PIN 2564','+855 17 946 428 (Kirsty)','CI 14:00–21:00 (17–18 ok ; pas après 22h) · CO 07:30–11:30','10.6072411, 104.18357','St 730, Kampot · double, petit-déjeuner inclus · restaurant/bar 07:30–22:00 · gratuite jusqu’au 26 janv. 18:00'),
 r('h13','🛏 Hébergement','STAY SWEET','28→29 janv. · 1 nuit','40,23 AUD / USD 25,23','À régler (débit auto annoncé)','Booking 5026186416 · PIN 7840','+855 12 292 221 / +855 10 292 221 (Panha)','CI 14:00–23:00 (16–17 ok) · CO 06:30–11:00','11.5183152, 104.88605','#3 St 3A, Dangkao · double éco · navette aéroport USD 15 · remboursable jusqu’au 25 janv. 23:59'),
 r('f1','✈ Vol','AirAsia AK605 · Perth T1 → KL T2','3 janv. · 04:40 → 10:20','1 174,00 AUD','Payé','PNR NJPWKH · Trip 1306273998001985 · PIN 1400','','', 'PER → KUL','5 h 40 · bagage 20 kg · 5,14 Trip Coins + 1 168,86 AUD EFTPOS'),
 r('f2','✈ Vol','AirAsia AK1820 · Penang T1 → Phuket','10 janv. · 14:45 → 14:55','171,40 AUD','Payé','PNR HING8X · Trip 1306274111745217 · PIN 6941','','', 'PEN → HKT','1 h 10 · bagage 20 kg · 2,85 + 168,55 AUD'),
 r('f3','✈ Vol','Thai AirAsia FD3232 · Surat Thani T1 → DMK T2','15 janv. · 15:55 → 17:10','208,80 AUD','Payé','PNR VYR24F · Trip 1306274111982273 · PIN 4924','','', 'URT → DMK','1 h 15 · bagage limité à 15 kg · 0,41 + 208,39 AUD'),
 r('f4','✈ Vol','Thai AirAsia FD614 · DMK T1 → Siem Reap SAI','19 janv. · 15:50 → 16:55','460,00 AUD','Payé','PNR TY3P5V · Trip 1306274112190081 · PIN 9886','','', 'DMK → SAI','1 h 05 · bagage 20 kg · 0,51 + 459,49 AUD'),
 r('f5','✈ Vol','KT163 Phnom Penh → KL + AK606 KL → Perth','29 janv. · 07:20 → 10:20 / 14:10 → 19:55','1 944,60 AUD','Payé','PNR QJET2X (billet unique) · Trip 1306274112660097 · PIN 4129','','', 'KTI → KUL → PER','Escale 3 h 50 · bagages enregistrés jusqu’à Perth · ne pas manquer un segment · 1,11 + 1 943,49 AUD'),
 r('b6','🚌 Bus','TBS Kuala Lumpur → Tanah Rata','5 janv. · 08:15','35,48 AUD','Payé','12Go V5Z8EJ59','','', 'TBS → Tanah Rata','Opérateur, heure d’arrivée et QR à vérifier dans « View details »'),
 r('b5a','🚌 Bus','Unititi Express · Tanah Rata → AmanJaya','7 janv. · 08:30 → 10:45','18,48 AUD','Payé','12Go NP3ANDVS · trip 8114216 · billets BOT678114216101 / BOT63811421691','+60 11-1610 3818','Comptoirs 1/6 ; ≥45 min avant ; comptoir F1 à AmanJaya','4.47041,101.37949 → 4.66967,101.0734','Places 9/10 · frais de terminal RM 0,50–2/pers.'),
 r('b5','🚌 Bus','Sri Maju Group · AmanJaya → Butterworth','8 janv. · 09:15 → 11:19','20,38 AUD','Payé','12Go BUS27b5574a859a4a179 · code SLE1J5QF · billets 90015544 / 90015545','+60 18-969 3980 · Easybook WA +60 18-969 1080','Enregistrement ≥30 min avant','AmanJaya → Penang Sentral','Places 9/10 · bagage 10 kg/pers. (voucher) · frais RM 0,50–2/pers. · bus sans toilettes'),
 r('b7b','🚌 Bus','Minibus 1996 · Phuket BT2 → Krabi BT','11 janv. · 11:30 → 14:30','33,51 AUD','Payé','12Go AAXF9870','081-270-6593','Comptoir 28 · ≥30 min avant','7.91761,98.3957 → 8.09957,98.90567','VIP Minibus · pas de limite de bagage · arrivée Talat Kao'),
 r('b16','🚐 Van','Krabi Bus Terminal → Khao Sok Transfer','13 janv. · 10:30','30,07 AUD','Payé','12Go AAXG0508','','', 'Krabi BT → Khao Sok','Transfert hôtel inclus · opérateur/arrivée exacte à confirmer'),
 r('b20','🚌 Bus','Giant Ibis · Siem Reap → Phnom Penh','23 janv. · 08:45 → ≈14:45','52,28 AUD','Payé','12Go 12go1797842553850','','', 'Giant Ibis SR → PP','QR/opérateur à vérifier dans « View details »'),
 r('b21a','🚌 Bus','Giant Ibis · Phnom Penh → Kampot','26 janv. · 08:00 → ≈12:00','36,90 AUD','Payé','12Go 12go1797843376229','','', 'Giant Ibis PP → Kampot','Aller de l’A/R 70,73 AUD · QR à vérifier'),
 r('b21b','🚌 Bus','Giant Ibis · Kampot → Phnom Penh','28 janv. · 13:30 → ≈17:15','33,83 AUD','Payé','12Go 12go1797843378728','','', 'Giant Ibis Kampot → PP','Retour de l’A/R 70,73 AUD · planning public Giant Ibis annonce 14:45 : reconfirmer le 27 janv.'),
 r('n1','🚕 Transfert','xploreglobe · Li’s Inn → aéroport de Penang','10 janv. · 11:00 → 11:23','24,18 AUD','Payé','Booking 854892362 · réf. xploreglobe 883944720','Chauffeur à venir','2 pers. · Standard · 23 min','15 Lorong Soo Hong → PEN','Annulation gratuite 24 h avant · pickup au n°15 (hôtel au n°19)'),
 r('n3','🚕 Transfert','I Can Phuket · Diamond Bangkok → DMK','19 janv. · 12:00 → 12:29','27,67 AUD','Payé','Booking 188237196 · réf. prestataire 151500352','Chauffeur à venir','2 pers. · Standard · 29 min','1,1 Thanon Phetchaburi → DMK','Demander dépôt Terminal 1 – départs internationaux · annulation gratuite 24 h avant'),
 r('b23','🚕 Transfert','Panha · STAY SWEET → aéroport Techo','29 janv. · 03:00 → 03:20','USD 15 ≈ 23,01 AUD','Réservé (paiement sur place)','WhatsApp +855 12 292 221 · pas de n°','Panha (+855 12 292 221 / +855 10 292 221)','23 km · 20–30 min','STAY SWEET → KTI','Rappeler l’hôte le 28 janv. · check-out anticipé à organiser'),
 r('n2','🚐 Transfert','Minivan privé Khao Sok Eco House → Surat Thani URT','15 janv. · 11:00 → ≈13:00','≈1 500 THB','Confirmé (paiement sur place)','Messagerie Booking (pas de n°)','Khao Sok Eco House +66 97 968 9511','≈2 h · 2 pers., 2 sacs','Khao Sok Eco House → URT','Paiement sur place confirmé par l’hôte · vol FD3232 15:55'),
 r('pk','🅿 Parking','Perth Airport · Long Term L','2 janv. 18:00 → 30 janv. 18:00','109,00 AUD','Payé','Réf. CWZCQ · plaque 2CF3WN','','Navette Long Term G/H/J/K/L → T1/T2 (+30 min en pointe)','Airport Drive, Paltridge Rd','Reconnaissance de plaque ; conserver le ticket de sortie ; ne pas appuyer sur le bouton vert en cas d’échec')
];
})();
