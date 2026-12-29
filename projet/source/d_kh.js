/* Jours 17-33 : Cambodge. Coûts en USD pour 2 */
const SR={nm:'Siem Reap',ll:[13.3548,103.8548],c:[40,U]};
DAYS.push(
{n:17,d:'2027-01-19',t:'Vol Bangkok → Siem Reap',cc:'TH>KH',sun:'6:20 / 17:45',sleep:SR,food:[28,U],
 pts:[
  {nm:'Aéroport de Bangkok Don Mueang (DMK)',ll:[13.9126,100.6068],k:'a',t:'vol 7:15 ou 10:00',d:'Seule liaison : Thaï AirAsia depuis DMK (≈ 16 vols/semaine : 7:15, 10:00, 15:50, 16:20 ; 1 h 05). Pas de vol depuis BKK (Suvarnabhumi) : ne pas se tromper d’aéroport. Bagage 20 kg. Arriver 2 h avant.'},
  {nm:'Aéroport de Siem Reap-Angkor (SAI)',ll:[13.37528,104.22083],k:'a',t:'≈ +1 h 15',d:'e-Visa (≈ 30 USD/pers.), carte d’arrivée en ligne. Le nouvel aéroport (SAI) est à ≈ 50 km, ≈ 1 h de la ville : taxi ≈ 35 USD. Carte d’arrivée en ligne dans les 7 jours avant l’arrivée.'},
  {nm:'Siem Reap · hôtel',ll:[13.3548,103.8548],k:'s',t:'≈ 13:00'},
  {nm:'Billetterie du Pass Angkor',ll:[13.3667,103.8738],k:'x',t:'17:00',d:'Pass 3 jours 62 USD/pers. (1 jour 37, 7 jours 72). Acheté après 17h : l’entrée du soir est gratuite.',c:[124,U],ap:1},
  {nm:'Coucher de soleil sur les temples',ll:[13.4355,103.9205],k:'n',t:'17:15',d:'Pre Rup ou Phnom Bakheng (foule). Entrée du soir gratuite.',ap:0},
  {nm:'Phare, The Cambodian Circus',ll:[13.3539,103.8390],k:'v',t:'20:00',d:'Spectacle 20:00 (matinée 17:00 mer./ven./dim.). Billets 38 / 28 / 18 USD selon la catégorie.',c:[60,U]}],
 legs:[{a:0,b:1,m:'fl',nm:'Vol Bangkok → Siem Reap',dur:'≈ 1 h 15',c:[150,U],w:'≈ 60-110 USD/pers. Seul passage possible : la frontière terrestre est fermée.',opt:'L10',p:[[13.9126,100.6068],[13.4000,104.3300]]},
  {a:1,b:2,m:'tuk',nm:'Taxi aéroport → ville',dur:'45-60 min',c:[28,U],w:'Taxi prépayé ou transfert de l’hôtel.',opt:'L11'},
  {a:2,b:3,m:'tuk',nm:'Tuk-tuk',dur:'15 min',c:[6,U]},{a:3,b:4,m:'tuk',nm:'Tuk-tuk',dur:'20 min',c:[8,U]},{a:4,b:5,m:'tuk',nm:'Tuk-tuk',dur:'25 min',c:[8,U]}],
 alerts:['Frontière terrestre Thaïlande–Cambodge fermée depuis 2025 : seul l’avion passe. Voir « Frontières ».'],
 tips:['Lien avec un chauffeur de tuk-tuk pour 3 jours (≈ 20-25 USD/jour).','Pass acheté après 17h : valable à partir du lendemain, entrée du soir gratuite.'],
 book:['e-Visa Cambodge (site officiel du gouvernement)','Chauffeur de tuk-tuk pour 3 jours']},

{n:18,d:'2027-01-20',t:'Angkor · jour 1',cc:'KH',sun:'6:20 / 17:45',sleep:SR,food:[28,U],
 pts:[
  {nm:'Siem Reap (hôtel)',ll:[13.3548,103.8548],k:'s',t:'4:30'},
  {nm:'Angkor Wat · lever du soleil',ll:[13.4125,103.8667],k:'v',t:'5:00 (arriver)',d:'Ouvert 5h-17h30. Épaules et genoux couverts. Lever ≈ 6h20.'},
  {nm:'Bayon',ll:[13.4413,103.8587],k:'v',t:'8:30',d:'Visages de pierre ; arriver à l’ouverture.'},
  {nm:'Angkor Thom (Baphuon, Terrasses des Éléphants et du Roi lépreux)',ll:[13.4438,103.8562],k:'v',t:'9:45'},
  {nm:'Ta Prohm',ll:[13.4350,103.8892],k:'v',t:'11:30',d:'Racines de fromagers. Sortie avant la chaleur.'}],
 legs:[{a:0,b:1,m:'tuk',nm:'Tuk-tuk attitré',dur:'25 min',c:[25,U],w:'≈ 20-25 USD/jour. Alternative : vélo ≈ 3 USD/jour/pers. (autorisé).',opt:'L12',p:[[13.3548,103.8548],[13.3900,103.8600],[13.4125,103.8667]]},
  {a:1,b:2,m:'tuk',nm:'Tuk-tuk',dur:'10 min',c:[0,U]},{a:2,b:3,m:'tuk',nm:'Tuk-tuk',dur:'5 min',c:[0,U]},{a:3,b:4,m:'tuk',nm:'Tuk-tuk',dur:'10 min',c:[0,U]}],
 alerts:[],tips:['Revenir se reposer à midi : chaleur forte.','Vélo : jour 1 en tuk-tuk (route de nuit), jours suivants au choix (Petit Circuit ≈ 17-26 km).','Épaules et genoux couverts. Frontale pour le lever du soleil.'],
 book:['Eau, crème solaire, frontale']},

{n:19,d:'2027-01-21',t:'Angkor · jour 2 (Grand Circuit)',cc:'KH',sun:'6:20 / 17:45',sleep:SR,food:[28,U],
 pts:[
  {nm:'Siem Reap (hôtel)',ll:[13.3548,103.8548],k:'s',t:'7:00'},
  {nm:'Preah Khan',ll:[13.4620,103.8716],k:'v',t:'7:30',d:'Temple-labyrinthe, calme tôt le matin.'},
  {nm:'Neak Pean',ll:[13.4631,103.8944],k:'v',t:'9:15'},
  {nm:'Ta Som',ll:[13.4645,103.9128],k:'v',t:'10:00'},
  {nm:'East Mebon',ll:[13.4466,103.9202],k:'v',t:'10:45'},
  {nm:'Pre Rup · coucher de soleil',ll:[13.4355,103.9205],k:'v',t:'16:45',d:'Retour midi-15h pour se reposer, puis coucher de soleil.'}],
 legs:[{a:0,b:1,m:'tuk',nm:'Tuk-tuk',dur:'30 min',c:[25,U],opt:'L12'},{a:1,b:2,m:'tuk',nm:'Tuk-tuk',dur:'10 min',c:[0,U]},{a:2,b:3,m:'tuk',nm:'Tuk-tuk',dur:'10 min',c:[0,U]},{a:3,b:4,m:'tuk',nm:'Tuk-tuk',dur:'10 min',c:[0,U]},{a:4,b:5,m:'tuk',nm:'Tuk-tuk',dur:'5 min',c:[0,U]}],
 alerts:[],tips:['Le Grand Circuit est plus calme que le Petit.','Vélo électrique possible ≈ 10-15 USD/jour, mais ≈ 40-45 km aller-retour depuis la ville : tuk-tuk recommandé.'],
 book:[]},

{n:20,d:'2027-01-22',t:'Angkor · jour 3 (sites éloignés)',cc:'KH',sun:'6:20 / 17:45',sleep:SR,food:[28,U],
 pts:[
  {nm:'Siem Reap (hôtel)',ll:[13.3548,103.8548],k:'s',t:'7:00'},
  {nm:'Banteay Srei',ll:[13.5989,103.9629],k:'v',t:'7:30',d:'Grès rose, ouverture 7h30. Environ 35 km.'},
  {nm:'Kbal Spean (montée ≈ 45 min)',ll:[13.6874,104.0151],k:'n',t:'9:15',d:'Rivière aux mille lingas. Dernière entrée ≈ 15h. Inclus dans le pass.'},
  {nm:'Beng Mealea',ll:[13.4764,104.2383],k:'v',t:'12:30',d:'Temple envahi par la jungle. Inclus dans le Pass Angkor (sinon 10 USD/pers. à l’unité).'}],
 legs:[{a:0,b:1,m:'tuk',nm:'Tuk-tuk à la journée',dur:'≈ 1 h',c:[38,U],w:'Négocier la veille : départ 7h.',p:[[13.3548,103.8548],[13.4900,103.9300],[13.5989,103.9629]]},
  {a:1,b:2,m:'tuk',nm:'Tuk-tuk',dur:'30 min',c:[0,U]},{a:2,b:3,m:'tuk',nm:'Tuk-tuk',dur:'1 h',c:[0,U],p:[[13.6874,104.0151],[13.6000,104.1500],[13.4764,104.2383]]}],
 alerts:['Drones interdits.'],tips:['Sites éloignés : ne pas tenter à vélo.'],book:['Préparer le bus de demain vers Battambang']},

{n:21,d:'2027-01-23',t:'Siem Reap → Battambang',cc:'KH',sun:'6:20 / 17:45',sleep:{nm:'Battambang',ll:[13.0957,103.2022],c:[30,U]},food:[24,U],
 pts:[
  {nm:'Siem Reap (matinée libre)',ll:[13.3548,103.8548],k:'s',t:'matin'},
  {nm:'Battambang (arrivée)',ll:[13.0957,103.2022],k:'s',t:'≈ 15:00',d:'Hôtel. Beaucoup de touristes arrivent par cette route.'},
  {nm:'Psar Nath et quartier colonial',ll:[13.0944,103.2014],k:'v',t:'16:30',d:'Marché, architecture coloniale, café.'},
  {nm:'Phare Ponleu Selpak (spectacle)',ll:[13.1119,103.1856],k:'v',t:'soir',d:'Vérifier les soirs de représentation. ≈ 14 USD/pers.',c:[28,U]}],
 legs:[{a:0,b:1,m:'bus',nm:'Bus Siem Reap → Battambang',dur:'3-4 h',c:[14,U],w:'Billet via hôtel/agrégateur. ≈ 6-10 USD/pers.',opt:'L13',p:[[13.3548,103.8548],[13.4300,103.6000],[13.1500,103.3300],[13.0957,103.2022]]},
  {a:1,b:2,m:'tuk',nm:'Tuk-tuk',dur:'10 min',c:[3,U]},{a:2,b:3,m:'tuk',nm:'Tuk-tuk',dur:'15 min',c:[5,U]}],
 alerts:[],tips:['Bus du 25 vers Koh Kong : peu de départs, à réserver aujourd’hui.','Vélo : location ≈ 2 USD/jour pour le centre-ville de Battambang.'],
 book:['Bus Battambang → Koh Kong du 25 janv. (peu de départs)']},

{n:22,d:'2027-01-24',t:'Battambang et alentours',cc:'KH',sun:'6:20 / 17:45',sleep:{nm:'Battambang',ll:[13.0957,103.2022],c:[30,U]},food:[24,U],
 pts:[
  {nm:'Battambang (hôtel)',ll:[13.0957,103.2022],k:'s',t:'7:30'},
  {nm:'Wat Banan (358 marches)',ll:[12.9511,103.1398],k:'v',t:'8:00',d:'Temple sur colline, 2 USD/pers. Tôt pour éviter la chaleur.'},
  {nm:'Norry (démonstration courte)',ll:[13.0630,103.1950],k:'v',t:'11:00',d:'Le vrai train de bambou a disparu : attendre une courte démonstration. 5 USD/pers.',ap:1,c:[10,U]},
  {nm:'Phnom Sampeau (grottes + chauves-souris)',ll:[13.0234,103.1006],k:'v',t:'16:00',d:'Envol des chauves-souris vers 17h30. Rester sur les chemins (mines). 3 USD/pers.'}],
 legs:[{a:0,b:1,m:'tuk',nm:'Tuk-tuk à la journée',dur:'30 min',c:[25,U],w:'≈ 20-25 USD la journée.',p:[[13.0957,103.2022],[13.0200,103.1700],[12.9511,103.1398]]},
  {a:1,b:2,m:'tuk',nm:'Tuk-tuk',dur:'30 min',c:[0,U]},{a:2,b:3,m:'tuk',nm:'Tuk-tuk',dur:'30 min',c:[0,U]}],
 alerts:['Mines : rester sur les chemins balisés à Phnom Sampeau et dans la campagne.'],tips:['Prévenir Chi Phat de l’heure d’arrivée.'],book:['Lodge, guide et trek réservés auprès de Chi Phat CBET']},

{n:23,d:'2027-01-25',t:'Battambang → Chi Phat',cc:'KH',sun:'6:20 / 17:45',sleep:{nm:'Chi Phat · éco-lodge',ll:[11.3171,103.5084],c:[80,U],note:'Lodge CBET + repas'},food:[10,U],
 pts:[
  {nm:'Battambang (gare routière)',ll:[13.0957,103.2022],k:'x',t:'matin',d:'Bus du matin ≈ 6 h annoncé jusqu’à la zone de Koh Kong (durée à confirmer sur place : souvent plus long).'},
  {nm:'Andoung Teuk (descendre au pont)',ll:[11.1837,103.4635],k:'x',t:'≈ 14:00',d:'Demander au chauffeur de s’arrêter à Andoung Teuk. Restaurant aux piliers bleus.',ap:1},
  {nm:'Chi Phat · éco-lodge CBET',ll:[11.3171,103.5084],k:'s',t:'fin d’après-midi',d:'Bateau ≈ 10 USD/pers. (≥ 3 pax) ou moto ≈ 7 USD/pers. (≈ 45 min, piste).',ap:1}],
 legs:[{a:0,b:1,m:'bus',nm:'Bus Battambang → Koh Kong (descente Andoung Teuk)',dur:'≈ 6 h+',c:[34,U],w:'≈ 17 USD/pers. Plan B : passer par Phnom Penh, ou chauffeur privé ≈ 220-310 USD le véhicule.',opt:'L14',p:[[13.0957,103.2022],[12.5000,103.9000],[11.9000,103.8000],[11.1837,103.4635]]},
  {a:1,b:2,m:'boat',nm:'Bateau ou moto vers Chi Phat',dur:'45 min - 2 h',c:[20,U],w:'Payer au centre CBET, pas au chauffeur.',p:[[11.1837,103.4635],[11.4500,103.3200],[11.3171,103.5084]]}],
 alerts:['Pas de bus direct vers Chi Phat. Plan B : passer par Phnom Penh. Trajet long, prévoir de la marge.'],tips:['55 L : laisser à la consigne à Chi Phat si le lodge l’accepte.','Frontale + batterie externe.'],book:['Lodge, guide et trek (Chi Phat CBET)']},

{n:24,d:'2027-01-26',t:'Cardamomes · trek / kayak',cc:'KH',sun:'6:20 / 17:45',sleep:{nm:'Chi Phat · éco-lodge',ll:[11.3171,103.5084],c:[80,U]},food:[10,U],
 pts:[
  {nm:'Chi Phat · départ du trek',ll:[11.3171,103.5084],k:'s',t:'6:30',ap:1},
  {nm:'Forêt et rivière des Cardamomes',ll:[11.3700,103.4200],k:'n',t:'journée',d:'Trek ou kayak, baignade en rivière. Guide obligatoire. Chaussettes hautes, eau, frontale.',c:[70,U],ap:1}],
 legs:[{a:0,b:1,m:'walk',nm:'À pied avec guide (ou kayak / VTT avec guide)',dur:'journée',c:[0,U],p:[[11.3171,103.5084],[11.3900,103.3900],[11.3700,103.4200]]}],
 alerts:['Guide obligatoire pour les treks.'],tips:['Vélo : VTT avec guide possible à Chi Phat (autorisé).'],book:['Bateau de 7h demain : réserver le billet de retour']},

{n:25,d:'2027-01-27',t:'Chi Phat → Kampot',cc:'KH',sun:'6:20 / 17:45',sleep:{nm:'Kampot',ll:[10.6104,104.1814],c:[35,U]},food:[24,U],
 pts:[
  {nm:'Chi Phat',ll:[11.3171,103.5084],k:'s',t:'7:00',d:'Bateau officiel 7h. Récupérer les 55 L.',ap:1},
  {nm:'Andoung Teuk / Koh Kong',ll:[11.1837,103.4635],k:'x',t:'≈ 9:00',ap:1},
  {nm:'Kampot',ll:[10.6104,104.1814],k:'s',t:'≈ 14:00',d:'Coucher de soleil sur la rivière.'},
  {nm:'Quai / promenade de la rivière Kampot',ll:[10.6120,104.1830],k:'f',t:'17:30',c:[22,U]}],
 legs:[{a:0,b:1,m:'boat',nm:'Bateau Chi Phat → Andoung Teuk',dur:'≈ 2 h',c:[20,U]},
  {a:1,b:2,m:'van',nm:'Minivan Koh Kong → Kampot',dur:'4-5 h',c:[24,U],w:'BookMeBus ou 12Go. ≈ 10-12 USD/pers.',opt:'L15',p:[[11.1837,103.4635],[11.1000,103.7000],[10.7000,104.0000],[10.6104,104.1814]]},
  {a:2,b:3,m:'walk',nm:'À pied',dur:'10 min',c:[0,U]}],
 alerts:[],tips:['Les 55 L sont récupérés au lodge au départ.'],book:['Minivan réservé (BookMeBus ou 12Go)']},

{n:26,d:'2027-01-28',t:'Kampot et Kep',cc:'KH',sun:'6:20 / 17:45',sleep:{nm:'Kampot',ll:[10.6104,104.1814],c:[35,U]},food:[26,U],
 pts:[
  {nm:'Kampot (hôtel)',ll:[10.6104,104.1814],k:'s',t:'8:00'},
  {nm:'La Plantation (poivre)',ll:[10.6190,104.2720],k:'v',t:'9:00',d:'Visite gratuite, dégustation. Poivre de Kampot à emporter (déclarer à l’arrivée en Australie).',ap:1},
  {nm:'Phnom Chhngok (grotte-temple)',ll:[10.6422,104.2696],k:'v',t:'10:30',d:'Grotte avec petit temple khmer.'},
  {nm:'Marais salants',ll:[10.5800,104.3000],k:'n',t:'12:00',ap:1},
  {nm:'Marché aux crabes de Kep',ll:[10.4780,104.3203],k:'f',t:'13:00',d:'Crabe au poivre vert.',c:[24,U],ap:1}],
 legs:[{a:0,b:1,m:'bike',nm:'Vélo (Kampot ↔ plantation ≈ 15 km) ou tuk-tuk',dur:'45 min',c:[6,U],w:'Vélo ≈ 2-3 USD/jour/pers. (autorisé).',opt:'L16',p:[[10.6104,104.1814],[10.6150,104.2300],[10.6190,104.2720]]},
  {a:1,b:2,m:'tuk',nm:'Tuk-tuk privé (journée ≈ 25-30 USD)',dur:'15 min',c:[28,U]},{a:2,b:3,m:'tuk',nm:'Tuk-tuk',dur:'30 min',c:[0,U]},{a:3,b:4,m:'tuk',nm:'Tuk-tuk',dur:'20 min',c:[0,U]}],
 alerts:[],tips:['Option : Bokor à l’aube (≈ 40 km de route).','Vélo recommandé pour le côté Kampot ; tuk-tuk pour Kep.'],book:['Bus du 29 vers Phnom Penh']},

{n:27,d:'2027-01-29',t:'Kampot → Phnom Penh',cc:'KH',sun:'6:20 / 17:45',sleep:{nm:'Phnom Penh',ll:[11.5564,104.9282],c:[45,U]},food:[26,U],
 pts:[
  {nm:'Kampot (gare routière)',ll:[10.6100,104.1800],k:'x',t:'8:30'},
  {nm:'Phnom Penh · arrivée',ll:[11.5700,104.9209],k:'x',t:'≈ 12:00'},
  {nm:'Palais royal',ll:[11.5636,104.9312],k:'v',t:'14:00',d:'Ouvert ≈ 8h-11h et 14h-17h (vérifier). 10 USD/pers. Tenue couvrante.',c:[20,U]},
  {nm:'Quais Sisowath (promenade)',ll:[11.5655,104.9360],k:'f',t:'17:30',c:[24,U]}],
 legs:[{a:0,b:1,m:'bus',nm:'Bus Kampot → Phnom Penh',dur:'3-3,5 h',c:[18,U],w:'≈ 7-12 USD/pers.',opt:'L17',p:[[10.6100,104.1800],[10.9000,104.5000],[11.2000,104.8000],[11.5700,104.9209]]},
  {a:1,b:2,m:'tuk',nm:'Tuk-tuk / PassApp',dur:'10 min',c:[4,U]},{a:2,b:3,m:'walk',nm:'À pied',dur:'10 min',c:[0,U]}],
 alerts:[],tips:['Applis de taxi : Grab, Bolt, PassApp.'],book:['Bus de dimanche vers Kratie']},

{n:28,d:'2027-01-30',t:'Phnom Penh · mémoire',cc:'KH',sun:'6:20 / 17:45',sleep:{nm:'Phnom Penh',ll:[11.5564,104.9282],c:[45,U]},food:[28,U],
 pts:[
  {nm:'Tuol Sleng (S-21)',ll:[11.5494,104.9178],k:'v',t:'8:00',d:'Ouvert 8h-17h. 5 USD/pers. (audioguide + 5 USD).',c:[10,U]},
  {nm:'Choeung Ek (Killing Fields)',ll:[11.4844,104.9020],k:'v',t:'10:30',d:'Ouvert 8h-17h30. 6 USD/pers., audioguide inclus. Journée dense émotionnellement : prévoir un déjeuner calme.',c:[12,U]},
  {nm:'Musée national du Cambodge',ll:[11.5658,104.9290],k:'v',t:'14:00',d:'8h-17h, 10 USD/pers.',c:[20,U]},
  {nm:'Marché russe (Toul Tom Poung)',ll:[11.5439,104.9138],k:'v',t:'16:30',d:'7h-17h, souvenirs.'}],
 legs:[{a:0,b:1,m:'tuk',nm:'Tuk-tuk à la journée / Grab',dur:'35 min',c:[18,U],w:'≈ 18-25 USD la journée.',p:[[11.5494,104.9178],[11.5000,104.9100],[11.4844,104.9020]]},
  {a:1,b:2,m:'tuk',nm:'Tuk-tuk',dur:'40 min',c:[0,U]},{a:2,b:3,m:'tuk',nm:'Tuk-tuk',dur:'15 min',c:[0,U]}],
 alerts:[],tips:['Audioguides sur place.'],book:['Bus du 31 vers Kratie réservé']},

{n:29,d:'2027-01-31',t:'Phnom Penh → Kratie',cc:'KH',sun:'6:10 / 17:40',sleep:{nm:'Kratie',ll:[12.4880,106.0188],c:[28,U]},food:[24,U],
 pts:[
  {nm:'Phnom Penh (gare routière)',ll:[11.5700,104.9209],k:'x',t:'8:00'},
  {nm:'Kratie (arrivée)',ll:[12.4880,106.0188],k:'x',t:'≈ 14:00'},
  {nm:'Koh Trong (île)',ll:[12.4960,106.0280],k:'v',t:'15:30',d:'Ferry depuis le quai ≈ 5 min. Tour de l’île à vélo (location ≈ 2-3 USD) ou en remorque-moto avec chauffeur. Coucher du soleil sur le Mékong.',c:[8,U],ap:1}],
 legs:[{a:0,b:1,m:'bus',nm:'Bus Phnom Penh → Kratie',dur:'5-6 h',c:[24,U],w:'10-16 USD/pers. (moy. ≈ 13). Le trajet Siem Reap → Kratie est évité : environ 8 h.',opt:'L18',p:[[11.5700,104.9209],[12.0000,105.4500],[12.2500,105.9000],[12.4880,106.0188]]},
  {a:1,b:2,m:'ferry',nm:'Ferry vers Koh Trong',dur:'10 min',c:[2,U]}],
 alerts:[],tips:['Idéal à vélo sur Koh Trong : île plate, route non goudronnée.'],book:['Bus de lundi vers Sen Monorom']},

{n:30,d:'2027-02-01',t:'Kratie → Sen Monorom',cc:'KH',sun:'6:10 / 17:40',sleep:{nm:'Sen Monorom',ll:[12.4552,107.1880],c:[30,U]},food:[24,U],
 pts:[
  {nm:'Kratie (quai)',ll:[12.4880,106.0188],k:'p',t:'6:15'},
  {nm:'Kampi · dauphins de l’Irrawaddy',ll:[12.6180,106.0300],k:'n',t:'6:30',d:'Bateau avec guide à l’aube, retour ≈ 9h. 10 USD/pers. (1-2 adultes), 8 USD à partir de 3 ; source de 2022.',c:[20,U],ap:1},
  {nm:'Kratie (retour, minivan)',ll:[12.4880,106.0188],k:'x',t:'10:00'},
  {nm:'Sen Monorom (arrivée)',ll:[12.4552,107.1880],k:'s',t:'≈ 14:30',d:'Café, belvédère. Frais le soir dans les montagnes.'}],
 legs:[{a:0,b:1,m:'boat',nm:'Bateau Kampi',dur:'2 h 30 A/R',c:[0,U],p:[[12.4880,106.0188],[12.6180,106.0300]]},{a:1,b:2,m:'tuk',nm:'Tuk-tuk / même chauffeur',dur:'30 min',c:[4,U]},
  {a:2,b:3,m:'van',nm:'Minivan Kratie → Sen Monorom',dur:'≈ 4 h',c:[20,U],w:'≈ 8-12 USD/pers.',opt:'L19',p:[[12.4880,106.0188],[12.4900,106.5000],[12.4600,106.9000],[12.4552,107.1880]]}],
 alerts:[],tips:['Polaire + chaussures de marche pour demain.'],book:['EVP confirmé pour demain']},

{n:31,d:'2027-02-02',t:'Elephant Valley Project',cc:'KH',sun:'6:10 / 17:40',sleep:{nm:'Sen Monorom',ll:[12.4552,107.1880],c:[30,U]},food:[22,U],
 pts:[
  {nm:'Sen Monorom (prise en charge)',ll:[12.4552,107.1880],k:'s',t:'≈ 8:00'},
  {nm:'Elephant Valley Project',ll:[12.4380,107.1750],k:'v',t:'8:30-17:30',d:'Journée complète avec les éléphants (marche 5-8 km, déjeuner). Aucun contact avec les animaux. ≈ 100 USD/pers. Fermé le samedi.',c:[200,U],ap:1}],
 legs:[{a:0,b:1,m:'van',nm:'Pick-up du sanctuaire',dur:'30 min',c:[0,U]}],
 alerts:[],tips:['Eau, répulsif, bonnes chaussures.'],book:['Minivan de demain vers Phnom Penh']},

{n:32,d:'2027-02-03',t:'Sen Monorom → Phnom Penh',cc:'KH',sun:'6:10 / 17:40',sleep:{nm:'Phnom Penh',ll:[11.5564,104.9282],c:[45,U]},food:[28,U],
 pts:[
  {nm:'Sen Monorom',ll:[12.4552,107.1880],k:'x',t:'8:00',d:'Option : cascade de Bou Sraa à l’ouverture (taxi ≈ 30-40 USD), minivan avant 10h.'},
  {nm:'Phnom Penh (arrivée)',ll:[11.5700,104.9209],k:'x',t:'≈ 14:00'},
  {nm:'Marché central + dîner d’adieu',ll:[11.5700,104.9209],k:'f',t:'18:00',c:[30,U]}],
 legs:[{a:0,b:1,m:'van',nm:'Minivan Sen Monorom → Phnom Penh',dur:'5-7 h',c:[26,U],w:'≈ 12-14 USD/pers.',opt:'L20',p:[[12.4552,107.1880],[12.4600,106.5000],[12.2500,105.9000],[11.5700,104.9209]]},
  {a:1,b:2,m:'walk',nm:'À pied',dur:'5 min',c:[0,U]}],
 alerts:['Nuit tampon indispensable : ne pas rater le vol de demain.'],tips:['Sacs prêts. Horaire et terminal du vol connus. Poivre de Kampot scellé : à déclarer.'],book:['Horaire et terminal du vol de demain']},

{n:33,d:'2027-02-04',t:'Vol → Perth',cc:'KH',sun:'6:10 / 17:40',sleep:{nm:'—',ll:[11.5564,104.9282],c:[0,U]},food:[10,U],
 pts:[
  {nm:'Phnom Penh · hôtel',ll:[11.5564,104.9282],k:'s',t:'≥ 3 h avant le vol'},
  {nm:'Aéroport Techo (KTI)',ll:[11.36292,104.91661],k:'a',t:'selon vol',d:'Vol via KL ou Singapour jusqu’à Perth. Arriver 3 h avant.'},
  {nm:'Perth (PER)',ll:[-31.9403,115.9669],k:'a',nofit:1,t:'—',d:'Biosécurité : semelles propres, aucun produit brut non déclaré. Poivre de Kampot scellé : à déclarer. Carte d’arrivée australienne.'}],
 legs:[{a:0,b:1,m:'grab',nm:'Grab / taxi',dur:'≈ 45 min',c:[18,U]},{a:1,b:2,m:'fl',nm:'Vol via KL ou Singapour',dur:'≈ 8-10 h',c:[0,U],p:[[11.3100,104.8400],[-31.9403,115.9669]]}],
 alerts:['Nouvel An chinois le 6 février : aéroports chargés.'],tips:['Carte d’arrivée australienne.'],book:['Vol Phnom Penh → Perth']}
);
