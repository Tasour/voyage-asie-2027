/* Scénario B (par défaut) pour les jours 23-27 : Chi Phat via Phnom Penh (aucun bus direct Battambang → Koh Kong confirmé). Scénario A = plan du guide. */
(function(){
var U='USD',CP=[11.3171,103.5084],AT=[11.1837,103.4635],PPb=[11.5700,104.9209],PPh=[11.5564,104.9282],KP=[10.6104,104.1814];
window.DAYS_A={22:DAYS[22],23:DAYS[23],24:DAYS[24],25:DAYS[25],26:DAYS[26]};
window.DAYS_B={
22:{n:23,d:'2027-01-25',t:'Battambang → Phnom Penh',cc:'KH',sun:'6:20 / 17:45',sleep:{nm:'Phnom Penh',ll:PPh,c:[45,U]},food:[24,U],
 pts:[{nm:'Battambang (gare routière)',ll:[13.0957,103.2022],k:'x',t:'matin',d:'Bus pour Phnom Penh (plusieurs départs par jour).'},
  {nm:'Phnom Penh · gare routière',ll:PPb,k:'x',t:'≈ 14:00',d:'Réserver à l’avance le bus du lendemain vers Andoung Teuk (peu de départs, ≈ 12:30 pour le bateau).'},
  {nm:'Hôtel · Phnom Penh',ll:PPh,k:'s',t:'15:00',d:'Soirée libre : quais Sisowath.'}],
 legs:[{a:0,b:1,m:'bus',nm:'Bus Battambang → Phnom Penh',dur:'5-6 h',c:[22,U],w:'≈ 10-12 USD/pers. via hôtel ou agrégateur.',opt:'LB1',p:[[13.0957,103.2022],[12.5000,103.9000],[12.0000,104.4000],[11.5700,104.9209]]},
  {a:1,b:2,m:'tuk',nm:'Tuk-tuk / PassApp',dur:'15 min',c:[4,U]}],
 alerts:['Scénario B : on passe par Phnom Penh car aucun bus direct Battambang → Koh Kong n’a pu être confirmé. Trajet total ≈ 10 h sur 2 jours.'],tips:['Le plan du guide (scénario A, bus direct) reste disponible dans l’onglet Trajets.'],book:['Bus Phnom Penh → Andoung Teuk du 26 janv. (Virak Buntham)']},
23:{n:24,d:'2027-01-26',t:'Phnom Penh → Chi Phat',cc:'KH',sun:'6:20 / 17:45',sleep:{nm:'Chi Phat · éco-lodge CBET',ll:CP,c:[80,U],note:'Lodge CBET + repas'},food:[10,U],
 pts:[{nm:'Phnom Penh · départ du bus',ll:PPb,k:'x',t:'≈ 7:30',d:'Bus Virak Buntham ou équivalent vers Koh Kong ; descendre à Andoung Teuk.'},
  {nm:'Andoung Teuk (pont)',ll:AT,k:'x',t:'≈ 12:30',d:'Descendre au pont. Bateau CBET ≈ 12:30-13:00, calé sur le bus.',ap:1},
  {nm:'Chi Phat · éco-lodge CBET',ll:CP,k:'s',t:'≈ 15:00',d:'Bateau 10 USD/pers. (≥ 3 pax, 30 USD si seul) ≈ 2 h, ou moto 7 USD/pers. ≈ 45 min. Payer au centre CBET.'}],
 legs:[{a:0,b:1,m:'bus',nm:'Bus Phnom Penh → Andoung Teuk',dur:'≈ 5 h',c:[24,U],w:'≈ 10-14 USD/pers. Réserver la veille.',opt:'LB2',p:[[11.5700,104.9209],[11.4500,104.3000],[11.1837,103.4635]]},
  {a:1,b:2,m:'boat',nm:'Bateau ou moto vers Chi Phat',dur:'45 min - 2 h',c:[20,U],w:'Payer au centre CBET.',p:[AT,[11.4000,103.4000],CP]}],
 alerts:['Zone Koh Kong dans les 50 km de la frontière thaïlandaise (Smartraveller, France). Aucun incident trouvé à Chi Phat ; Cham Yeam/Hat Lek fermé. Rester sur les pistes (mines).'],tips:['Frontale + batterie externe. 55 L à la consigne du lodge si possible.'],book:['Lodge, guide et trek (CBET)']},
24:{n:25,d:'2027-01-27',t:'Cardamomes · trek / kayak',cc:'KH',sun:'6:20 / 17:45',sleep:{nm:'Chi Phat · éco-lodge CBET',ll:CP,c:[80,U]},food:[10,U],
 pts:[{nm:'Chi Phat · départ du trek',ll:CP,k:'s',t:'6:30'},{nm:'Forêt et rivière des Cardamomes',ll:[11.2900,103.5500],k:'n',t:'journée',d:'Trek ou kayak avec guide obligatoire. Chaussettes hautes, eau, frontale.',c:[70,U],ap:1}],
 legs:[{a:0,b:1,m:'walk',nm:'À pied avec guide (ou kayak / VTT avec guide)',dur:'journée',c:[0,U],p:[CP,[11.3000,103.5300],[11.2900,103.5500]]}],
 alerts:['Guide obligatoire.'],tips:['VTT avec guide possible (vélo autorisé).'],book:['Bateau de 7h demain : réserver']},
25:{n:26,d:'2027-01-28',t:'Chi Phat → Kampot',cc:'KH',sun:'6:20 / 17:45',sleep:{nm:'Kampot',ll:KP,c:[35,U]},food:[24,U],
 pts:[{nm:'Chi Phat',ll:CP,k:'s',t:'7:00',d:'Bateau 7:00 (ou moto 8:30).'},{nm:'Andoung Teuk',ll:AT,k:'x',t:'≈ 9:00',ap:1,d:'Bus vers Sihanoukville puis Kampot.'},
  {nm:'Sihanoukville · changement',ll:[10.6270,103.5230],k:'x',t:'≈ 12:00',d:'Correspondance ; prévoir de la marge.',ap:1},
  {nm:'Kampot',ll:KP,k:'s',t:'≈ 16:30',d:'Arrivée en fin de journée. Coucher de soleil sur la rivière.'}],
 legs:[{a:0,b:1,m:'boat',nm:'Bateau Chi Phat → Andoung Teuk',dur:'≈ 2 h',c:[20,U]},
  {a:1,b:2,m:'bus',nm:'Bus Andoung Teuk → Sihanoukville',dur:'≈ 3 h',c:[14,U],p:[AT,[11.1000,103.5000],[10.6270,103.5230]]},
  {a:2,b:3,m:'bus',nm:'Bus Sihanoukville → Kampot',dur:'≈ 2-3 h',c:[12,U],w:'Total ≈ 26 USD/pers. de bout en bout ; taxi privé ≈ 100-130 USD, ≈ 6,5 h.',opt:'LB3',p:[[10.6270,103.5230],[10.6100,103.9000],KP]}],
 alerts:['Journée longue (≈ 7-8 h). Ne pas s’attendre à un horaire précis.'],tips:['Taxi privé si le groupe est pressé.'],book:['Bus Sihanoukville → Kampot (sur place)']},
26:{n:27,d:'2027-01-29',t:'Kampot → Phnom Penh',cc:'KH',sun:'6:20 / 17:45',sleep:{nm:'Phnom Penh',ll:PPh,c:[45,U]},food:[26,U],
 pts:[{nm:'Kampot (hôtel)',ll:KP,k:'s',t:'7:30'},{nm:'La Plantation (poivre)',ll:[10.6190,104.2720],k:'v',t:'8:30',d:'Visite gratuite, dégustation. Poivre à déclarer à l’arrivée en Australie.',ap:1},
  {nm:'Kampot (gare routière)',ll:[10.6100,104.1800],k:'x',t:'13:00'},{nm:'Phnom Penh · arrivée',ll:PPb,k:'x',t:'≈ 17:00'},{nm:'Quais Sisowath',ll:[11.5655,104.9360],k:'f',t:'18:30',c:[24,U]}],
 legs:[{a:0,b:1,m:'bike',nm:'Vélo (≈ 15 km) ou tuk-tuk',dur:'45 min',c:[6,U],opt:'L16',p:[KP,[10.6150,104.2300],[10.6190,104.2720]]},
  {a:1,b:2,m:'tuk',nm:'Tuk-tuk',dur:'45 min',c:[10,U]},{a:2,b:3,m:'bus',nm:'Bus Kampot → Phnom Penh',dur:'3-3,5 h',c:[18,U],opt:'L17',p:[[10.6100,104.1800],[10.9000,104.5000],[11.2000,104.8000],PPb]},{a:3,b:4,m:'tuk',nm:'Tuk-tuk',dur:'15 min',c:[4,U]}],
 alerts:['Kep sacrifié dans ce scénario (une nuit de Kampot en moins).'],tips:['Rendre le vélo avant 13h.'],book:['Bus de dimanche vers Kratie']}
};
OPT.LB1={t:'Battambang → Phnom Penh',d:23,s:'B',o:[{nm:'Bus',c:[22,U],h:5.5,e:4,r:0},{nm:'Taxi privé',c:[90,U],h:5,e:5,r:0}]};
OPT.LB2={t:'Phnom Penh → Andoung Teuk',d:24,s:'B',o:[{nm:'Bus',c:[24,U],h:5,e:3,r:0,n:'départ tôt ; bateau CBET ≈ 12:30'},{nm:'Taxi privé',c:[140,U],h:4.5,e:5,r:0}]};
OPT.LB3={t:'Chi Phat → Kampot',d:26,s:'B',o:[{nm:'Bateau + 2 bus',c:[52,U],h:8,e:2,r:0},{nm:'Bateau + taxi privé',c:[140,U],h:6.5,e:4,r:0}]};
['L14','L15'].forEach(function(k){OPT[k].s='A'});
OPT.L15.o=[{nm:'Bateau + minivan',c:[44,U],h:7.5,e:3,r:0}];
var s='B';try{s=JSON.parse(localStorage.getItem('vg27:scen'))||'B'}catch(e){}
window.SCEN=s;
var src=s==='B'?DAYS_B:DAYS_A;
Object.keys(src).forEach(function(i){DAYS[+i]=src[i]});
})();
