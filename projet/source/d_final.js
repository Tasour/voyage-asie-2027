/* PLAN FINAL (16 déc. 2026) : 27 jours, 3 → 29 janvier 2027. Vols réservés. Construit à partir des journées d'origine (O[i] = ancien jour i+1). */
(function(){
var U='USD',T='THB',M='MYR',O=DAYS.slice(),N=[];
var SR=O[16].sleep,PPH=[11.5564,104.9282],PPB=[11.5700,104.9209],KP=[10.6104,104.1814],GT=[5.4160,100.3380];
function clone(x){return JSON.parse(JSON.stringify(x))}
function ins(day,idx,pt,legBefore){day.pts.splice(idx,0,pt);day.legs.forEach(function(l){if(l.a>=idx)l.a++;if(l.b>=idx)l.b++});if(legBefore)day.legs.unshift(legBefore)}
/* J1-J4 : arrivée 10:20 à KLIA2 */
var d1=clone(O[0]);d1.pts[0].nm='Aéroport KLIA2 (T2)';d1.pts[0].ll=[2.7395,101.6870];d1.pts[0].ap=1;d1.pts[0].t='10:20';d1.pts[0].d='Vol Perth → KL (4:40 → 10:20, 5 h 40, réservé). Immigration, retrait de ringgit, eSIM/SIM. MDAC faite ? Ouvrir l’appli Grab.';d1.pts[1].t='≈ 12:30';d1.pts[1].n='Dépôt des sacs si la chambre n’est pas prête (arrivée matinale après un vol de nuit : sieste). Zone centrale, métro/monorail et nourriture à pied.';
N.push(d1,O[1],O[2],O[3]);
/* J5 (7 janv.) : Cameron → Ipoh + grottes */
N.push({n:5,d:'2027-01-07',t:'Tanah Rata → Ipoh · grottes',cc:'MY',sun:'7:20 / 19:20',
 sleep:{nm:'Ipoh · Vieille ville',ll:[4.5960,101.0800],c:[150,M]},food:[90,M],
 pts:[
  {nm:'Tanah Rata (gare routière)',ll:[4.4686,101.3763],k:'x',t:'≈ 8:30',d:'Bus Perak Transit Tanah Rata → Ipoh : premier départ ≈ 8:30, dernier ≈ 18:00 (agrégateur, à reconfirmer). Il n’y a pas de train jusqu’à Tanah Rata : le trajet se fait en bus.'},
  {nm:'Terminal bus d’Ipoh (Meru Raya, ex-Amanjaya)',ll:[4.67028,101.07194],k:'x',t:'≈ 11:00',n:'Éloigné du centre : Grab jusqu’à l’hôtel (≈ RM 25).'},
  {nm:'Hôtel · Vieille ville d’Ipoh',ll:[4.5960,101.0800],k:'s',t:'11:45',d:'Dépôt des sacs.'},
  {nm:'Concubine Lane · café blanc · déjeuner',ll:[4.5958,101.0775],k:'f',t:'12:15',d:'Vieux café blanc, street art. Dim sum / poulet aux germes.',c:[55,M]},
  {nm:'Sam Poh Tong',ll:[4.5637,101.1154],k:'v',t:'14:00',d:'Temple dans la grotte, jardin de tortues. Don libre.'},
  {nm:'Kek Lok Tong (grotte-temple)',ll:[4.5700,101.1190],k:'v',t:'15:00',d:'Grotte avec jardin intérieur. Une source indique 9:00-16:30 : arriver avant 16:00. Voisine de Sam Poh Tong.',ap:1},
  {nm:'Perak Tong',ll:[4.6442,101.0992],k:'v',t:'16:00',d:'Grotte bouddhiste, ≈ 400-450 marches vers la vue. Ouvert ≈ 8:00-17:00, don.'},
  {nm:'Dîner de rue · Ipoh',ll:[4.5960,101.0800],k:'f',t:'19:00',d:'Hawkers de Lorong Ipoh Garden / Sin Yoon Loong : nasi ganja, tauge ayam.',c:[60,M]}],
 legs:[{a:0,b:1,m:'bus',nm:'Bus Tanah Rata → Ipoh',dur:'≈ 2 h 30',c:[43,M],w:'Dès RM 21,30/pers. (agrégateur). Guichet / appli le jour même ou la veille.',opt:'L03',p:[[4.4686,101.3763],[4.3570,101.3500],[4.1990,101.2610],[4.4780,101.1680],[4.6600,101.1250]]},
  {a:1,b:2,m:'grab',nm:'Grab',dur:'20-30 min',c:[25,M]},{a:2,b:3,m:'walk',nm:'À pied',dur:'5 min',c:[0,M]},
  {a:3,b:4,m:'grab',nm:'Grab',dur:'15 min',c:[18,M]},{a:4,b:5,m:'walk',nm:'À pied / vélo',dur:'15 min',c:[0,M]},
  {a:5,b:6,m:'grab',nm:'Grab',dur:'20 min',c:[18,M]},{a:6,b:7,m:'grab',nm:'Grab',dur:'20 min',c:[20,M]}],
 alerts:['Horaires d’ouverture des grottes non confirmés officiellement : Perak Tong ≈ 8h-17h ; Kek Lok Tong possiblement fermée à 16h30.'],
 tips:['Trois grottes dont deux voisines (Sam Poh Tong et Kek Lok Tong) : retirez Perak Tong (marches) si l’énergie baisse.','Ipoh = capitale du café blanc.'],
 book:['Bus Tanah Rata → Ipoh du 7 janv. (la veille au guichet)','Trains du 8 janv. (appli KTMB)']});
/* J6 (8 janv.) : Ipoh → Kuala Kangsar (mosquée) → Butterworth → Penang */
N.push({n:6,d:'2027-01-08',t:'Ipoh → mosquée Ubudiah → Penang',cc:'MY',sun:'7:20 / 19:20',
 sleep:{nm:'George Town',ll:GT,c:[200,M]},food:[100,M],
 pts:[
  {nm:'Hôtel · Ipoh',ll:[4.5960,101.0800],k:'s',t:'8:00',d:'Départ avec tous les bagages.'},
  {nm:'Gare d’Ipoh',ll:[4.5977,101.0905],k:'x',t:'≈ 9:00',d:'Train vers Kuala Kangsar. Vérifier sur l’appli KTMB quels trains (ETS, intercity, Komuter) s’y arrêtent : horaires non trouvés.',ap:1},
  {nm:'Mosquée Ubudiah · Kuala Kangsar',ll:[4.76417,100.95083],k:'v',t:'≈ 10:30',d:'Mosquée dorée, ville royale du Perak. Visite surtout de l’extérieur, tenue couvrante ; règles et horaires non vérifiés. Musée royal à proximité.',c:[0,M]},
  {nm:'Gare de Kuala Kangsar',ll:[4.7746,100.9333],k:'x',t:'≈ 13:00',d:'Train vers Butterworth (≈ 1 h 30, à vérifier). Consigne de bagages non vérifiée : prévoir de garder les sacs.',ap:1},
  {nm:'Gare de Butterworth (Penang Sentral)',ll:[5.3993,100.3637],k:'x',t:'≈ 14:45',d:'Terminal ferry à 300 m, passerelle couverte.'},
  {nm:'Ferry Butterworth → George Town',ll:[5.4128,100.3449],k:'p',t:'≈ 15:15',d:'Passagers à pied RM 2 (site de Penang Port), ferry toutes les 20-30 min, 6:30-23:00 dans ce sens.'},
  {nm:'Clan Jetties (Chew)',ll:[5.4118,100.3435],k:'v',t:'17:30',d:'Village sur pilotis, entrée libre. Coucher de soleil depuis le ponton.'},
  {nm:'Armenian Street · dîner',ll:[5.4147,100.3366],k:'f',t:'19:00',d:'Fresques, boutiques, dîner de rue.',c:[70,M]},
  {nm:'Hôtel · George Town',ll:GT,k:'s',t:'—'}],
 legs:[{a:0,b:1,m:'grab',nm:'Grab',dur:'15 min',c:[15,M]},
  {a:1,b:2,m:'tr',nm:'Train Ipoh → Kuala Kangsar',dur:'≈ 30-45 min',c:[40,M],w:'Guichet / appli KTMB. Tarif non trouvé (estimation).',p:[[4.5977,101.0905],[4.7000,101.0000],[4.76417,100.95083]]},
  {a:2,b:3,m:'walk',nm:'Grab / tuk-tuk',dur:'10 min',c:[10,M]},
  {a:3,b:4,m:'tr',nm:'Train Kuala Kangsar → Butterworth',dur:'≈ 1 h 30',c:[60,M],w:'Appli KTMB. Tarif et horaire non trouvés (estimation). Les ETS Ipoh–Butterworth coûtent RM 33-42/pers. (Gold/Platinum).',opt:'L04',p:[[4.7746,100.9333],[5.0500,100.6500],[5.3200,100.4800],[5.3993,100.3637]]},
  {a:4,b:5,m:'ferry',nm:'Ferry vers George Town',dur:'20 min',c:[4,M],p:[[5.3993,100.3637],[5.4060,100.3560],[5.4128,100.3449]]},
  {a:5,b:6,m:'walk',nm:'À pied / Rapid Penang CAT (gratuit)',dur:'15 min',c:[0,M]},{a:6,b:7,m:'walk',nm:'À pied',dur:'10 min',c:[0,M]},{a:7,b:8,m:'walk',nm:'À pied',dur:'5 min',c:[0,M]}],
 alerts:['Chaîne ferroviaire à vérifier avant d’acheter : trains Ipoh → Kuala Kangsar et Kuala Kangsar → Butterworth à des heures compatibles (non trouvés). Plan B : Grab Ipoh → Kuala Kangsar ≈ RM 90, puis bus/Grab jusqu’à Penang.','Vous ne repassez pas par Ipoh : tous les bagages voyagent avec vous.'],
 tips:['Vélo de location possible à George Town (≈ RM 15-25/jour) : centre plat, circulation dense.','Penang : bus CAT gratuit dans le centre historique.'],
 book:['Trains du 8 janv. (appli KTMB)']});
/* J7 (9 janv.) : Penang, journée complète */
var d7=clone(O[7]);d7.n=7;d7.d='2027-01-09';d7.t='Penang · colline, temples, George Town';
ins(d7,4,{nm:'Pinang Peranakan Mansion',ll:[5.4202,100.3358],k:'v',t:'15:30',d:'Visite ≈ 1 h. Tarif non trouvé (≈ RM 25/pers. : estimation). Horaire non vérifié.',c:[50,M]});
d7.legs=[d7.legs[0],d7.legs[1],d7.legs[2],{a:3,b:4,m:'walk',nm:'À pied',dur:'10 min',c:[0,M]},{a:4,b:5,m:'walk',nm:'À pied',dur:'10 min',c:[0,M]}];
d7.alerts=['Demain : vol à 14:45. Ce soir : sacs, passeports, 500-1 000 THB en espèces, TDAC (dans les 3 jours avant le 10 janv.).'];d7.tips=['Reposer les jambes : demain, vol et soirée à Phuket.'];d7.book=['TDAC Thaïlande (7-10 janv.)'];N.push(d7);
/* J8 (10 janv.) : Penang → Phuket (vol 14:45), nuit à Phuket Town */
N.push({n:8,d:'2027-01-10',t:'Penang → Phuket (vol) · Phuket Town',cc:'MY>TH',sun:'7:20 / 19:20 (MY) · 6:50 / 18:20 (TH)',
 sleep:{nm:'Phuket Town · vieille ville',ll:[7.8840,98.3860],c:[1600,T],ap:1},food:[900,T],
 pts:[
  {nm:'Hôtel · George Town',ll:GT,k:'s',t:'8:00'},
  {nm:'Armenian Street · petit-déjeuner',ll:[5.4147,100.3366],k:'f',t:'8:30',d:'Dernière balade dans les fresques, kopitiam (café, œufs, toast).',c:[30,M]},
  {nm:'Aéroport de Penang (PEN)',ll:[5.2971,100.2768],k:'a',t:'≈ 11:45',d:'Vol 14:45 (terminal 1, réservé) : arriver ≥ 2 h 30 avant (vol international). Bagage 20 kg.',ap:1},
  {nm:'Aéroport de Phuket (HKT)',ll:[8.1132,98.3169],k:'a',t:'14:55 (heure thaïe)',d:'Vol 1 h 10 (décalage −1 h). TDAC faite ? Immigration ≈ 30-60 min. Retirer des THB.'},
  {nm:'Hôtel · Phuket Town',ll:[7.8840,98.3860],k:'s',t:'≈ 18:00',d:'Hébergement dans la vieille ville : à choisir et réserver.',ap:1},
  {nm:'Vieille ville · Thalang Road, Soi Romanee',ll:[7.8840,98.3862],k:'v',t:'18:30',d:'Maisons sino-portugaises colorées. Dimanche : marché de rue sur Thalang Road, tous les dimanches ≈ 16:00-21:00 (source dernière mise à jour le 1er déc. 2026).',ap:1},
  {nm:'Dîner · cuisine de Phuket',ll:[7.8845,98.3870],k:'f',t:'20:00',d:'Mee hokkien, moo hong, dim sum : à goûter au marché ou dans les restaurants de la vieille ville.',c:[900,T],ap:1}],
 legs:[{a:0,b:1,m:'walk',nm:'À pied',dur:'10 min',c:[0,M]},
  {a:1,b:2,m:'grab',nm:'Grab',dur:'35-45 min',c:[45,M],w:'Prix estimé (≈ RM 45), non sourcé.'},
  {a:2,b:3,m:'fl',nm:'Vol Penang → Phuket',dur:'1 h 10',c:[0,U],w:'Réservé (prix déjà payé, non compté dans le budget).',p:[[5.2971,100.2768],[8.1132,98.3169]]},
  {a:3,b:4,m:'bus',nm:'Bus aéroport → Phuket Town',dur:'≈ 1 h 30',c:[200,T],w:'Bus de l’aéroport vers le vieux terminal de Phuket Town : 100 THB/pers., payés à bord ; départs toutes les heures de 8:30 à 20:30 (page de 2020, mise à jour 2025). Tuk-tuk court jusqu’à l’hôtel.',opt:'LP0',p:[[8.1132,98.3169],[8.0000,98.3500],[7.8856,98.3890]]},
  {a:4,b:5,m:'walk',nm:'À pied',dur:'10-15 min',c:[0,T]},{a:5,b:6,m:'walk',nm:'À pied',dur:'5 min',c:[0,T]}],
 alerts:['Vol 14:45 : départ de l’hôtel vers 10:45, ne pas prendre de marge plus faible.','Arrivée à Phuket vers 15:00, bus de l’aéroport vers 16:30-17:00 : vous profitez du marché du dimanche.'],
 tips:['Le TDAC doit être rempli avant le vol (dans les 3 jours).','Un taxi de l’aéroport coûte plus cher que le bus (prix non trouvé).'],book:['Hôtel à Phuket Town (nuit du 10 janv.)','TDAC avant le vol']});
/* J9 (11 janv.) : Phuket Town → Krabi (Ao Nang) */
N.push({n:9,d:'2027-01-11',t:'Phuket Town → Krabi (Ao Nang)',cc:'TH',sun:'6:50 / 18:20',sleep:O[9].sleep,food:[800,T],
 pts:[
  {nm:'Hôtel · Phuket Town',ll:[7.8840,98.3860],k:'s',t:'8:00',ap:1},
  {nm:'Phuket Thai Hua Museum',ll:[7.8855,98.3868],k:'v',t:'9:00',d:'Musée de la communauté sino-thaïe, dans un ancien bâtiment d’école. Horaire et tarif non vérifiés.',ap:1},
  {nm:'Vieille ville · cafés et ruelles',ll:[7.8840,98.3860],k:'v',t:'10:00',d:'Fresques, cafés, boutiques de Thalang Road et Soi Romanee dans la lumière du matin.',ap:1},
  {nm:'Vieux terminal de bus de Phuket',ll:[7.8856,98.3890],k:'x',t:'≈ 11:30',d:'Minivans et bus pour Krabi (départs horaires selon un agrégateur). Retour au centre d’Ao Nang vers 15:30.',ap:1},
  {nm:'Ao Nang (hôtel)',ll:O[9].sleep.ll,k:'s',t:'≈ 15:30',d:'Dépôt des sacs, plage, dîner.'}],
 legs:[{a:0,b:1,m:'walk',nm:'À pied',dur:'10 min',c:[0,T]},{a:1,b:2,m:'walk',nm:'À pied',dur:'5 min',c:[0,T]},{a:2,b:3,m:'tuk',nm:'Tuk-tuk / à pied',dur:'10 min',c:[100,T]},
  {a:3,b:4,m:'van',nm:'Minivan / bus Phuket → Krabi → Ao Nang',dur:'≈ 3 h 30-4 h',c:[700,T],w:'≈ 8 USD/pers. jusqu’à Krabi (agrégateur) ; Ao Nang : ≈ +30-40 min (tarif complet non trouvé, estimation 350 THB/pers.).',opt:'LP1',p:[[7.8856,98.3890],[8.0600,98.5500],[8.0863,98.9063],[8.0306,98.8190]]}],
 alerts:['Pas de frontière terrestre ni de couloir de Hat Yai : le vol Penang → Phuket remplace le trajet par la voie ferrée Padang Besar.'],
 tips:['Réserver le minivan la veille au soir (hôtel ou agence) pour la tranche 11:30-12:00.'],book:['Minivan Phuket → Ao Nang (la veille)']});
/* J10-J16 inchangés (Krabi, Khao Sok, Bangkok) */
for(var i=9;i<=15;i++){var d=O[i];if(i===12){d=clone(d);
  d.pts[2].t='vol 15:55 (à l’aéroport ≈ 13:30)';d.pts[2].d='Vol de 15:55 réservé.';
  d.pts[3].nm='Aéroport de Bangkok Don Mueang (DMK)';d.pts[3].t='17:10';d.pts[3].d='Vol 1 h 15. Grab/taxi officiel ≈ 400 THB DMK → centre.';
  d.legs.forEach(function(l){if(l.m==='fl'){l.nm='Vol Surat Thani → Bangkok DMK (15:55 → 17:10)';l.dur='1 h 15';l.w='Réservé (prix déjà payé, non compté).';l.c=[0,T];delete l.opt}});
  d.alerts=['Départ du lac vers 11:30 pour être à l’aéroport vers 13:30 (vol 15:55) : marge d’environ 2 h.'];d.tips=['Pas de vol plus tard le même jour : ne pas traîner au lac.'];d.book=[]}
 if(i===15){d=clone(d);d.pts.forEach(function(p){if(/Mahathat|Chaiwatthanaram/.test(p.nm)){p.c=[160,T];p.d=p.d.replace('50 THB/pers.','80 THB/pers. par site ; combiné 7 sites 300 THB')}})}
 N.push(d)}
/* J17 (19 janv.) : vol DMK 15:50 → SAI 16:55 */
N.push({n:17,d:'2027-01-19',t:'Bangkok → Siem Reap (vol 15:50)',cc:'TH>KH',sun:'6:20 / 17:45',sleep:SR,food:[28,U],
 pts:[
  {nm:'Hôtel · Bangkok',ll:[13.7430,100.5090],k:'s',t:'matinée',d:'Matinée tranquille, check-out, derniers souvenirs ou marché.'},
  {nm:'Aéroport de Bangkok Don Mueang (DMK)',ll:[13.9126,100.6068],k:'a',t:'≈ 13:00',d:'Vol 15:50 réservé (terminal 1), Thaï AirAsia. Arriver ≥ 2 h 30 avant. Bagage 20 kg.'},
  {nm:'Aéroport de Siem Reap-Angkor (SAI)',ll:[13.37528,104.22083],k:'a',t:'16:55',d:'Vol 1 h 05 (décalage −1 h). e-Visa (≈ 30 USD/pers.) et carte d’arrivée (dans les 7 jours avant). L’aéroport SAI est à ≈ 50 km, ≈ 1 h de la ville : taxi ≈ 35 USD.'},
  {nm:'Siem Reap · hôtel',ll:[13.3548,103.8548],k:'s',t:'≈ 19:00'},
  {nm:'Phare, The Cambodian Circus (option)',ll:[13.3539,103.8390],k:'v',t:'20:00',d:'Optionnel si l’énergie suffit : 38 / 28 / 18 USD/pers., réserver à l’avance. Sinon dîner léger près de l’hôtel.',c:[76,U]}],
 legs:[{a:0,b:1,m:'grab',nm:'Grab / taxi hôtel → DMK',dur:'40-60 min',c:[400,T]},
  {a:1,b:2,m:'fl',nm:'Vol Bangkok DMK → Siem Reap (15:50 → 16:55)',dur:'1 h 05',c:[0,U],w:'Réservé (prix déjà payé, non compté). Seul passage : la frontière terrestre est fermée.'},
  {a:2,b:3,m:'tuk',nm:'Taxi aéroport → ville',dur:'≈ 1 h',c:[35,U],w:'Taxi prépayé ou transfert de l’hôtel.',opt:'L11'},{a:3,b:4,m:'tuk',nm:'Tuk-tuk',dur:'10 min',c:[6,U]}],
 alerts:['Arrivée vers 19:00 : le guichet du Pass Angkor est fermé. Achat demain vers 5:00, avant le lever du soleil (voir jour 18).','Frontière terrestre Thaïlande–Cambodge fermée depuis 2025 : seul l’avion passe.'],
 tips:['Lien avec un chauffeur de tuk-tuk pour 3 jours (≈ 20-25 USD/jour).'],book:['e-Visa Cambodge (site officiel du gouvernement)','Chauffeur de tuk-tuk pour 3 jours']});
/* J18 : ajout de la billetterie du Pass avant le lever du soleil */
var d18=clone(O[17]);ins(d18,1,{nm:'Billetterie du Pass Angkor',ll:[13.3667,103.8738],k:'x',t:'≈ 4:45-5:00',d:'Pass 3 jours 62 USD/pers. (1 jour 37, 7 jours 72). À acheter avant le lever du soleil ; horaire d’ouverture du guichet à confirmer.',c:[124,U],ap:1},{a:0,b:1,m:'tuk',nm:'Tuk-tuk vers la billetterie',dur:'10 min',c:[0,U]});
N.push(d18,O[18],O[19]);
/* J21 (23 janv.) : Siem Reap → Phnom Penh (bus), palais royal. Battambang supprimé : hébergements réservés Siem Reap 19-23, Phnom Penh 23-26. */
N.push({n:21,d:'2027-01-23',t:'Siem Reap → Phnom Penh · palais royal',cc:'KH',sun:'6:20 / 17:45',sleep:{nm:'Phnom Penh',ll:PPH,c:[45,U]},food:[28,U],
 pts:[
  {nm:'Hôtel · Siem Reap',ll:SR.ll,k:'s',t:'7:15',d:'Check-out, départ avec tous les bagages.'},
  {nm:'Siem Reap · départ du bus',ll:[13.3550,103.8600],k:'x',t:'≈ 8:00',d:'Bus de jour vers Phnom Penh (Giant Ibis, Mey Hong et autres), ≈ 6 h avec pause déjeuner. Horaires à reconfirmer.',ap:1},
  {nm:'Phnom Penh · gare routière',ll:PPB,k:'x',t:'≈ 14:00'},
  {nm:'Hôtel · Phnom Penh',ll:PPH,k:'s',t:'14:30',d:'Dépôt des sacs.'},
  {nm:'Palais royal',ll:[11.5636,104.9312],k:'v',t:'15:00',d:'Ouvert ≈ 8h-11h et 14h-17h (vérifier). 10 USD/pers. Tenue couvrante.',c:[20,U]},
  {nm:'Quais Sisowath (promenade)',ll:[11.5655,104.9360],k:'f',t:'17:45',c:[24,U]}],
 legs:[{a:0,b:1,m:'tuk',nm:'Tuk-tuk',dur:'10 min',c:[3,U]},
  {a:1,b:2,m:'bus',nm:'Bus Siem Reap → Phnom Penh',dur:'≈ 5 h 30-6 h',c:[30,U],w:'≈ 15 USD/pers. d’après un agrégateur (sens Phnom Penh → Siem Reap) : estimation.',opt:'LB1',p:[[13.3550,103.8600],[12.9000,104.2000],[12.2000,104.6500],PPB]},
  {a:2,b:3,m:'tuk',nm:'Tuk-tuk / PassApp',dur:'15 min',c:[4,U]},{a:3,b:4,m:'tuk',nm:'Tuk-tuk',dur:'10 min',c:[4,U]},{a:4,b:5,m:'walk',nm:'À pied',dur:'10 min',c:[0,U]}],
 alerts:['Palais royal fermé à 17:00 : si le bus est en retard, il sera visité le 25 janv. (journée plus légère).'],tips:['Applis de taxi : Grab, Bolt, PassApp.','Bus du 23 : réserver quelques jours avant (hôtel ou agrégateur).'],book:['Bus Siem Reap → Phnom Penh du 23 janv.']});
/* J22 (24 janv.) : mémoire */
N.push({n:22,d:'2027-01-24',t:'Phnom Penh · Tuol Sleng, Choeung Ek, marché central',cc:'KH',sun:'6:20 / 17:45',sleep:{nm:'Phnom Penh',ll:PPH,c:[45,U]},food:[26,U],
 pts:[
  {nm:'Hôtel · Phnom Penh',ll:PPH,k:'s',t:'7:45'},
  {nm:O[27].pts[0].nm,ll:O[27].pts[0].ll,k:'v',t:'8:15',d:O[27].pts[0].d},
  {nm:O[27].pts[1].nm,ll:O[27].pts[1].ll,k:'v',t:'10:45',d:O[27].pts[1].d},
  {nm:'Marché central (Psar Thmei)',ll:[11.5688,104.9211],k:'v',t:'14:30',d:'Bâtiment art déco, bijoux, souvenirs. Horaire non vérifié (≈ 7h-17h). Position approximative.',ap:1}],
 legs:[{a:0,b:1,m:'tuk',nm:'Tuk-tuk',dur:'15 min',c:[4,U]},{a:1,b:2,m:'tuk',nm:'Tuk-tuk à la journée / Grab',dur:'35 min',c:[18,U]},{a:2,b:3,m:'tuk',nm:'Tuk-tuk',dur:'40 min',c:[8,U]}],
 alerts:['Journée émotionnellement dense : prévoir une pause et un déjeuner tranquille.'],tips:['Choeung Ek : audioguide inclus ; Tuol Sleng : audioguide en supplément.'],book:[]});
/* J23 (25 janv.) : journée légère */
N.push({n:23,d:'2027-01-25',t:'Phnom Penh · musée national, Wat Phnom, marché russe',cc:'KH',sun:'6:20 / 17:45',sleep:{nm:'Phnom Penh',ll:PPH,c:[45,U]},food:[26,U],
 pts:[
  {nm:'Hôtel · Phnom Penh',ll:PPH,k:'s',t:'8:30'},
  {nm:O[27].pts[2].nm,ll:O[27].pts[2].ll,k:'v',t:'9:00',d:O[27].pts[2].d},
  {nm:'Wat Phnom',ll:[11.5764,104.9234],k:'v',t:'11:30',d:'Petite colline et temple au cœur de la ville. Entrée ≈ 1 USD/pers. (à vérifier).'},
  {nm:O[27].pts[3].nm,ll:O[27].pts[3].ll,k:'v',t:'14:00',d:O[27].pts[3].d},
  {nm:'Quais Sisowath · dîner',ll:[11.5655,104.9360],k:'f',t:'18:30',c:[26,U]}],
 legs:[{a:0,b:1,m:'tuk',nm:'Tuk-tuk',dur:'10 min',c:[3,U]},{a:1,b:2,m:'tuk',nm:'Tuk-tuk',dur:'10 min',c:[3,U]},{a:2,b:3,m:'tuk',nm:'Tuk-tuk',dur:'20 min',c:[4,U]},{a:3,b:4,m:'tuk',nm:'Tuk-tuk',dur:'20 min',c:[4,U]}],
 alerts:[],tips:['Journée tampon : rattrapage du palais royal si le bus du 23 était en retard.','Réservez le bus Phnom Penh → Kampot de demain.'],book:['Bus Phnom Penh → Kampot du 26 janv. (Giant Ibis 8:00 ou 14:45)']});
/* J24 (26 janv.) : Phnom Penh → Kampot */
N.push({n:24,d:'2027-01-26',t:'Phnom Penh → Kampot',cc:'KH',sun:'6:20 / 17:45',sleep:{nm:'Kampot',ll:KP,c:[35,U]},food:[24,U],
 pts:[
  {nm:'Hôtel · Phnom Penh',ll:PPH,k:'s',t:'7:15'},
  {nm:'Phnom Penh · gare routière',ll:PPB,k:'x',t:'8:00',d:'Giant Ibis : départs 8:00 et 14:45 (décembre 2026, à reconfirmer ; tarif non trouvé).'},
  {nm:'Kampot (gare routière)',ll:[10.6100,104.1800],k:'x',t:'≈ 12:00'},
  {nm:'Kampot · hôtel',ll:KP,k:'s',t:'12:30',d:'Dépôt des sacs.'},
  {nm:'Promenade de la rivière · vieille ville',ll:[10.6120,104.1830],k:'f',t:'17:00',d:'Architecture coloniale, rivière, coucher de soleil, dîner.',c:[22,U]}],
 legs:[{a:0,b:1,m:'tuk',nm:'Tuk-tuk',dur:'15 min',c:[4,U]},{a:1,b:2,m:'bus',nm:'Bus Phnom Penh → Kampot',dur:'≈ 3 h 30-4 h',c:[24,U],w:'Estimation ≈ 12 USD/pers. ; réservé via hôtel / agrégateur.',opt:'L17',p:[PPB,[11.2000,104.8000],[10.9000,104.5000],[10.6100,104.1800]]},
  {a:2,b:3,m:'tuk',nm:'Tuk-tuk',dur:'10 min',c:[3,U]},{a:3,b:4,m:'walk',nm:'À pied / vélo',dur:'10 min',c:[0,U]}],
 alerts:[],tips:['Après-midi libre : vélo de location possible à Kampot (autorisé).'],book:['Bus Phnom Penh → Kampot du 26 janv.','Bus Kampot → Phnom Penh du 28 janv. (14:45)']});
/* J25 (27 janv.) : Kampot, poivrière et Kep */
N.push({n:25,d:'2027-01-27',t:'Kampot · poivrière et Kep',cc:'KH',sun:'6:20 / 17:45',sleep:{nm:'Kampot',ll:KP,c:[35,U]},food:[34,U],
 pts:[
  {nm:'Kampot (hôtel)',ll:KP,k:'s',t:'8:00'},
  {nm:'La Plantation (poivre)',ll:[10.6190,104.2720],k:'v',t:'9:00',d:'Visite gratuite, dégustation. Poivre de Kampot à emporter (déclarer à l’arrivée en Australie).',ap:1},
  {nm:'Kep · marché aux crabes',ll:[10.4790,104.3200],k:'f',t:'11:30',d:'Crabe de Kep au poivre de Kampot, déjeuner face à la mer. Position approximative.',c:[25,U],ap:1},
  {nm:'Kep · front de mer et parc national',ll:[10.4850,104.3130],k:'n',t:'13:30',d:'Promenade ou sentier court du parc (≈ 1-2 h, option). Position approximative.',ap:1},
  {nm:'Kampot · rivière au coucher du soleil',ll:[10.6120,104.1830],k:'f',t:'17:30',d:'Retour en tuk-tuk, dîner sur la rivière.',c:[22,U]}],
 legs:[{a:0,b:1,m:'tuk',nm:'Tuk-tuk à la journée Kampot · Kep',dur:'30 min jusqu’à la poivrière',c:[28,U],w:'≈ 25-30 USD la journée (estimation, à négocier).',opt:'L16',p:[KP,[10.6150,104.2300],[10.6190,104.2720]]},
  {a:1,b:2,m:'tuk',nm:'Tuk-tuk',dur:'≈ 40 min',c:[0,U]},{a:2,b:3,m:'tuk',nm:'Tuk-tuk',dur:'10 min',c:[0,U]},{a:3,b:4,m:'tuk',nm:'Tuk-tuk',dur:'≈ 50 min',c:[0,U]}],
 alerts:[],tips:['Bokor Hill (dans vos notes) : demi-journée en taxi, non inclus faute de temps ; à échanger contre Kep si vous préférez.','Kep ≈ 25 km de Kampot : vélo possible mais long ; tuk-tuk conseillé.'],book:['Bus Kampot → Phnom Penh du 28 janv. (14:45)']});
/* J26 (28 janv.) : Kampot visites → retour à Phnom Penh */
N.push({n:26,d:'2027-01-28',t:'Kampot · visites → retour à Phnom Penh',cc:'KH',sun:'6:20 / 17:45',sleep:{nm:'Phnom Penh',ll:PPH,c:[45,U]},food:[26,U],
 pts:[
  {nm:'Kampot (hôtel)',ll:KP,k:'s',t:'7:30'},
  {nm:'Phnom Chhngok (grotte-temple)',ll:[10.6422,104.2696],k:'v',t:'10:00',d:'Grotte avec petit temple khmer.'},
  {nm:'Kampot (gare routière)',ll:[10.6100,104.1800],k:'x',t:'≈ 14:00',d:'Bus 14:45 (Giant Ibis, à reconfirmer ; départs aussi 8:30 et 19:00).'},
  {nm:'Phnom Penh · arrivée',ll:PPB,k:'x',t:'≈ 18:30'},
  {nm:'Quais Sisowath · dîner',ll:[11.5655,104.9360],k:'f',t:'19:30',c:[26,U]},
  {nm:'Hôtel · Phnom Penh',ll:PPH,k:'s',t:'21:00',d:'Coucher tôt : taxi pour l’aéroport vers 4:15.'}],
 legs:[{a:0,b:1,m:'bike',nm:'Vélo (≈ 12 km) ou tuk-tuk',dur:'40 min',c:[8,U],w:'Vélo ≈ 2-3 USD/jour/pers. (autorisé).',p:[KP,[10.6300,104.2300],[10.6422,104.2696]]},
  {a:1,b:2,m:'tuk',nm:'Tuk-tuk / vélo',dur:'30 min',c:[8,U]},
  {a:2,b:3,m:'bus',nm:'Bus Kampot → Phnom Penh',dur:'≈ 3 h 30-4 h',c:[24,U],opt:'L17',p:[[10.6100,104.1800],[10.9000,104.5000],[11.2000,104.8000],PPB]},
  {a:3,b:4,m:'tuk',nm:'Tuk-tuk',dur:'15 min',c:[4,U]},{a:4,b:5,m:'tuk',nm:'Tuk-tuk',dur:'10 min',c:[3,U]}],
 alerts:['Retour le 28 (et non le 29 matin) : le vol Phnom Penh → Kuala Lumpur du 29 part à 7:20.','Kep supprimé : pas de temps dans ce plan.'],
 tips:['Réserver le taxi de l’aéroport pour 4:15 le soir même.'],book:['Taxi hôtel → aéroport Techo (4:15, le 29 janv.)']});
/* J27 (29 janv.) : vols retour */
N.push({n:27,d:'2027-01-29',t:'Phnom Penh → KL → Perth',cc:'KH',sun:'6:20 / 17:45',sleep:{nm:'—',ll:PPH,c:[0,U]},food:[10,U],
 pts:[
  {nm:'Hôtel · Phnom Penh',ll:PPH,k:'s',t:'≈ 4:15',d:'Taxi réservé la veille.'},
  {nm:'Aéroport Techo (KTI)',ll:[11.36292,104.91661],k:'a',t:'≈ 5:00',d:'Vol 7:20 (réservé). Techo est ≈ 25 km au sud de la ville, trajet ≈ 45 min : arriver ≈ 2 h 15 avant. Bagage 20 kg.'},
  {nm:'Aéroport KLIA2 (T2)',ll:[2.7395,101.6870],k:'a',t:'10:20 (heure malaisienne)',d:'Vol 2 h (7:20 → 10:20). Escale de 3 h 50 : suivant la réservation, bagages enregistrés jusqu’à Perth (à vérifier) ; si billets séparés, il faut entrer en Malaisie (MDAC) et réenregistrer. Vol 14:10.',ap:1},
  {nm:'Perth (PER)',ll:[-31.9403,115.9669],k:'a',nofit:1,t:'19:55',d:'Vol 5 h 45 (14:10 → 19:55). Biosécurité : semelles propres, aucun produit brut non déclaré. Poivre de Kampot scellé : à déclarer. Carte d’arrivée australienne.'}],
 legs:[{a:0,b:1,m:'grab',nm:'Taxi hôtel → Techo',dur:'≈ 45 min',c:[25,U],w:'Prix estimé, non sourcé. À réserver la veille.'},
  {a:1,b:2,m:'fl',nm:'Vol Phnom Penh → KL (7:20 → 10:20)',dur:'2 h',c:[0,U],w:'Réservé.',p:[[11.36292,104.91661],[2.7395,101.687]]},
  {a:2,b:3,m:'fl',nm:'Vol KL → Perth (14:10 → 19:55)',dur:'5 h 45',c:[0,U],w:'Réservé.',p:[[2.7395,101.687],[-31.9403,115.9669]]}],
 alerts:['Vol très tôt : valises prêtes la veille, passeports et cartes à portée de main.'],tips:['Carte d’arrivée australienne.'],book:[]});
DAYS.length=0;N.forEach(function(x){DAYS.push(x)});
/* --- Trajets comparés (OPT) : seulement ceux utilisés --- */
OPT.L04={t:'Kuala Kangsar → George Town',d:6,o:[
 {nm:'Train + ferry',c:[64,M],h:3,e:4,r:0,n:'tarif non trouvé (estimation)'},
 {nm:'Grab direct (estimation)',c:[250,M],h:2,e:5,r:0,n:'prix non sourcé'}]};
OPT.LP0={t:'Aéroport de Phuket → Phuket Town',d:8,o:[
 {nm:'Bus de l’aéroport',c:[200,T],h:1.6,e:3,r:0,n:'100 THB/pers., hourly 8:30-20:30'},
 {nm:'Taxi / Grab (estimation)',c:[700,T],h:1,e:5,r:0,n:'prix non sourcé'}]};
OPT.LP1={t:'Phuket → Ao Nang (Krabi)',d:9,o:[
 {nm:'Minivan / bus',c:[700,T],h:4,e:3,r:0,n:'estimation, ≈ 8 USD/pers. jusqu’à Krabi'},
 {nm:'Transfert privé',c:[2700,T],h:2.9,e:5,r:0,n:'≈ 78-95 USD'}]};
OPT.LB1={t:'Siem Reap → Phnom Penh',d:21,o:[
 {nm:'Bus',c:[30,U],h:6,e:4,r:0,n:'≈ 15 USD/pers., estimation'},{nm:'Taxi privé (estimation)',c:[80,U],h:5.3,e:5,r:0,n:'prix non sourcé'}]};
OPT.L17={t:'Phnom Penh ↔ Kampot',d:24,o:[
 {nm:'Bus (Giant Ibis…)',c:[24,U],h:3.8,e:4,r:0},{nm:'Taxi privé',c:[75,U],h:3,e:5,r:0}]};
var used={};DAYS.forEach(function(d){d.legs.forEach(function(l){if(l.opt&&!used[l.opt])used[l.opt]=d.n})});
Object.keys(OPT).forEach(function(k){if(!used[k])delete OPT[k];else OPT[k].d=used[k]});
window.SCEN='B';
if(PRAT.bag)PRAT.bag=PRAT.bag.map(function(s){return s.replace(' et à Chi Phat si possible','').replace(' et à Chi Phat','')});
if(window.SOURCES)window.SOURCES=window.SOURCES.filter(function(s){return !/Chi Phat/.test(s[0])});
if(PRAT.assur)PRAT.assur=PRAT.assur.map(function(s){return s.replace('Simple transit par une zone déconseillée (train Hat Yai – Padang Besar) : exclusion ? Et Songkhla (France oui, Australie non) ?','Zone déconseillée par la France mais pas par l’Australie (Songkhla) : exclusion ? Le plan actuel ne passe plus par Hat Yai.')});

BORDERS.forEach(function(b){if(b.id==='pb'||b.id==='khz'){b.lvl=0;b.lab='NON UTILISÉ (plan changé)';b.resume='Plan du 16 déc. : cette étape n’est plus au programme (vol Penang → Phuket réservé, pas de passage par la voie ferrée Hat Yai – Padang Besar ; plus de Koh Kong ni de Chi Phat). Informations conservées pour mémoire. '+b.resume;b.regle='Rien à faire : à relire seulement si le plan change.'}});
PRAT.form=['Passeports (≥ 6 mois, pages libres)','Visa australien / rentrée le 29 janv.','MDAC Malaisie (31 déc.–2 janv.)','TDAC Thaïlande (7-10 janv., arrivée à Phuket)','e-Visa Cambodge (site officiel du gouvernement uniquement) + formulaire d’arrivée','Assurance voyage (numéro d’urgence 24/7 noté sur papier)','Dossier hors-ligne : scans, billets, e-Visa, polices'];
PRAT.planb=[['Vol Penang → Phuket annulé ou retardé (10 janv.)','Contacter la compagnie pour un réacheminement ; plan B : vol Penang → Bangkok puis Krabi (plus cher). Garder la marge de la nuit à Phuket.'],
['Pluies ou inondations dans le sud thaïlandais','Sauter Krabi et Khao Sok si les routes sont coupées ; garder le vol Surat Thani → Bangkok (15 janv.).'],
['Vol Bangkok → Siem Reap (19 janv.) annulé','Contacter la compagnie ; vol Bangkok → Phnom Penh puis bus vers Siem Reap (frontière terrestre fermée).'],
['Bus Siem Reap → Phnom Penh raté (23 janv.)','Autre départ le même jour ; sinon taxi partagé ou privé (≈ 5 h 20). Palais royal : visite le 25 janv. (journée tampon).'],
['Retard sur Kampot → Phnom Penh (28 janv.)','Le vol du 29 janv. part à 7:20 : prendre un bus de 14:45 au plus tard, jamais celui de 19:00 ; plan B : taxi privé (≈ 70-75 USD, estimation).'],
['Fatigue','Retirer Ayutthaya (18 janv.), la cascade de Bou Sraa, la demi-journée de Railay ou Perak Tong. Aucune réservation à reporter.']];
PRAT.fetes=[['Dim. 10 janv.','Marché du dimanche de Phuket Town (Thalang Road) ≈ 16:00-21:00.'],['Ven. 22 janv.','Thaipusam : Batu Caves très fréquenté (hors itinéraire : vous êtes à Angkor).']];
if(PRAT.incert)PRAT.incert.push('Les prix des trajets Phuket (bus 100 THB source 2020/2025 ; minivan Phuket → Ao Nang et taxi de l’aéroport estimés) et Kuala Kangsar → Butterworth ne sont pas sourcés.');

})();
