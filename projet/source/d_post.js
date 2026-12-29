/* AJOUTS (17 déc. 2026) : hébergements Malaisie réservés, marges de correspondance, photos Wikipédia, écriture locale, santé et pratique par pays. Exécuté après d_final.js. */
(function(){
var A='AUD';
/* ---- 1. Hébergements réservés (Booking, carnet de l'utilisateur, 18 déc. 2026) ----
   Montants : « $ » interprétés comme AUD (À CONFIRMER). Positions approximatives (ap) sauf Bricks Cameron. */
var H={
 kl:{nm:'Upstairs Downstairs Coliving (Kampung Pandan)',addr:'37 Jalan Kampung Pandan, 55100 Kuala Lumpur',ll:[3.1285,101.7300],ap:1,tot:48.41,n:2,ci:'à partir de 14:00-15:00 (pages tierces)',co:'avant 12:00',note:'Pas d’info sur la consigne à bagages : demander par message Booking. Vous arrivez vers 12:30 le 3 janv.'},
 cam:{nm:'Bricks Cameron Hostel',addr:'67B Persiaran Camelia 3, 39000 Tanah Rata (des pages tierces écrivent « 65 » : suivre l’e-mail Booking)',ll:[4.47026,101.37539],tot:55.74,n:2,ci:'à partir de 14:00 (jusqu’à 22:00)',co:'avant 12:00',note:'Une page tierce affiche une fermeture jusqu’au 29 déc. 2026 : confirmer par message Booking que l’établissement est bien ouvert en janvier.'},
 ipo:{nm:'The Great Hotel (Ipoh)',addr:'163A Jalan Kuala Kangsar, Ipoh Grove, 30010 Ipoh',ll:[4.6085,101.0885],ap:1,tot:24.08,n:1,ci:'à partir de 15:00',co:'11:30-12:00',note:'Consigne à bagages indiquée par une page tierce : vous arrivez vers 11:45, avant l’heure d’enregistrement.'},
 pen:{nm:'Lé S Inn (nom d’après vos notes manuscrites)',addr:'19 Lorong Soo Hong, 10300 George Town, Penang',ll:[5.4172,100.3342],ap:1,tot:52,n:2,note:'Aucune page trouvée pour ce nom : vérifier l’orthographe et les horaires sur votre confirmation Booking.'},
 phu:{nm:'Hébergement de Phuket (nom non noté)',addr:'64/4 Moo 4, Rassada Road, Tambol Talad Nuea, 83000 Phuket (orthographe d’après vos notes)',ll:[7.8915,98.3990],ap:1,tot:47.19,n:1,note:'Rassada Road est au nord-est de la vieille ville : ≈ 10 min en Grab ou tuk-tuk pour dîner dans la vieille ville.'},
 kra:{nm:'Jalan Hotel (nom d’après vos notes)',addr:'16-18-20 Soi Maharat 6, Krabi 81000 (Krabi Town, pas Ao Nang)',ll:[8.0850,98.9100],ap:1,tot:50.27,n:2,note:'Vous dormez à Krabi Town : Ao Nang et Railay se font en songthaew ou taxi (≈ 20-30 min).'},
 kho:{nm:'Farmer Family (Khao Sok)',addr:'84250 Khao Sok',ll:null,ap:1,tot:75.51,n:2,note:'Adresse exacte non notée : voir la confirmation Booking.'},
 sam:{nm:'Samsen Sam Place',addr:'48 Soi Samsen 3, Samsen Road, Banglamphu, Phra Nakhon, 10200 Bangkok',ll:[13.7620,100.4980],ap:1,tot:56.07,n:2,note:'Prix lu « 56,04 » dans le carnet ; 56,07 d’après le total Thaïlande (307,36 $).'},
 dia:{nm:'Diamond Bangkok Apartment',addr:'11/1 Soi Phetchaburi 10, Phetchaburi Road, Ratchathewi, 10400 Bangkok',ll:[13.7525,100.5335],ap:1,tot:78.32,n:2,note:'Changement d’hébergement le 17 janv. : check-out Samsen Sam Place le matin.'},
 sie:{nm:'Angkor Pisech Homestay',addr:'#0091 (lecture incertaine), Traing village, Slor Kram commune, Siem Reap city',ll:[13.3800,103.8750],ap:1,tot:89.11,n:4},
 pp1:{nm:'Best Central Point Hotel',addr:'35 St 172, Sangkat Chey Chumneas, Khan Daun Penh, Phnom Penh',ll:[11.5675,104.9235],ap:1,tot:94.34,n:3},
 kam:{nm:'The Magic Sponge',addr:'St 730, Kampot',ll:[10.6130,104.1820],ap:1,tot:87.12,n:2},
 pp2:{nm:'Hébergement de Phnom Penh (nom non noté)',addr:'#3, St 3A (Concrete Road), More village, Sangkat Dangkao, Khan Dangkao, Phnom Penh',ll:[11.4950,104.8750],ap:1,tot:40.23,n:1,note:'Quartier de Dangkao, au sud de la ville, plus proche de l’aéroport Techo que le centre : le trajet de 4:15 devrait être plus court (à vérifier). Prix corrigé 40,23 (39,25 barré).'}};
H.kho.ll=DAYS[10].pts[1].ll;
function stay(k){var h=H[k],s={nm:h.nm,ll:h.ll,c:[Math.round(h.tot/h.n*100)/100,A],paid:1,addr:h.addr,tot:h.tot,n:h.n,ci:h.ci,co:h.co,note:h.note,key:k};if(h.ap)s.ap=1;return s}
var plan=['kl','kl','cam','cam','ipo','pen','pen','phu','kra','kra','kho','kho','sam','sam','dia','dia','sie','sie','sie','sie','pp1','pp1','pp1','kam','kam','pp2'];
/* Khao Sok : plus de nuit en raft house (Farmer Family réservé 13-15 janv.) ; journée au lac, retour à l’hôtel */
DAYS[10].pts[1].d='Hébergement réservé (Farmer Family).';
DAYS[11]={n:12,d:'2027-01-14',t:'Lac Cheow Lan · excursion à la journée',cc:'TH',sun:'6:50 / 18:20',sleep:{nm:'Khao Sok'},food:[900,'THB'],
 pts:[{nm:'Hôtel · Khao Sok',ll:H.kho.ll,k:'s',t:'≈ 7:30',d:'Excursion organisée par l’hôtel ou une agence du village.'},
  {nm:'Quai du barrage (Ratchaprapha)',ll:[8.97714,98.82038],k:'p',t:'≈ 9:00',d:'Départ des longtails vers le lac (≈ 1 h de minivan depuis le village).'},
  {nm:'Lac Cheow Lan (longtail, kayak, grotte)',ll:[8.9500,98.7500],k:'n',t:'≈ 10:00',d:'Falaises karstiques, grotte, baignade ; déjeuner inclus selon l’agence. Position approximative.',ap:1},
  {nm:'Hôtel · Khao Sok',ll:H.kho.ll,k:'s',t:'≈ 17:00',d:'Retour au village.'}],
 legs:[{a:0,b:1,m:'van',nm:'Minivan jusqu’au quai',dur:'≈ 1 h',c:[0,'THB'],w:'Compris dans l’excursion (estimation).'},{a:1,b:2,m:'boat',nm:'Longtail',dur:'≈ 45 min',c:[3000,'THB'],w:'Excursion à la journée ≈ 1 500 THB/pers. : estimation non sourcée, à confirmer avec l’hôtel.',p:[[8.97714,98.82038],[8.9500,98.7500]]},{a:2,b:3,m:'van',nm:'Retour minivan + longtail',dur:'≈ 2 h',c:[0,'THB']}],
 alerts:['Plus de nuit sur le lac : le raft house est remplacé par une excursion à la journée, car Farmer Family est réservé du 13 au 15 janv.'],tips:['Prendre le sac de jour seulement ; les gros sacs restent à l’hôtel.'],book:['Excursion à la journée au lac Cheow Lan du 14 janv. (hôtel / agence, la veille)']};
DAYS[12].pts=[{nm:'Hôtel · Khao Sok',ll:H.kho.ll,k:'s',t:'≈ 10:30',d:'Matinée libre au village. Transfert vers l’aéroport de Surat Thani (à demander à l’hôtel la veille).'},
 {nm:'Aéroport de Surat Thani (URT)',ll:DAYS[12].pts[2].ll,k:'a',t:'≈ 13:30',d:'Vol 15:55 (réservé). Bagage limité à 15 kg sur ce vol.'},
 {nm:'Aéroport de Bangkok Don Mueang (DMK)',ll:DAYS[12].pts[3].ll,k:'a',t:'17:10',d:'Vol 1 h 15. Grab/taxi officiel ≈ 400 THB DMK → centre.'},
 {nm:'Hôtel · Bangkok',ll:[13.7620,100.4980],k:'s',t:'≈ 19:00'}];
DAYS[12].legs=[{a:0,b:1,m:'van',nm:'Minivan / taxi Khao Sok → aéroport de Surat Thani',dur:'≈ 2 h',c:[700,'THB'],w:'Estimation non sourcée ; durée tirée de l’ancien plan.'},{a:1,b:2,m:'fl',nm:'Vol Surat Thani → Bangkok DMK (15:55 → 17:10)',dur:'1 h 15',c:[0,'THB'],w:'Réservé · payé 208,80 $ · bagage limité à 15 kg.',p:[DAYS[12].pts[1].ll,DAYS[12].pts[2].ll]},{a:2,b:3,m:'grab',nm:'Grab / taxi DMK → Banglamphu',dur:'40-60 min',c:[400,'THB']}];
DAYS[12].t='Khao Sok → Bangkok (vol 15:55)';DAYS[12].alerts=['Vol de 15:55 : départ de l’hôtel vers 10:30 (voir « Marges »).'];DAYS[12].tips=['Pas de vol plus tard le même jour.','Bagage limité à 15 kg sur ce vol.'];DAYS[12].book=['Transfert Khao Sok → aéroport de Surat Thani (hôtel, la veille)'];
/* Phuket : hébergement Rassada Road ; Krabi Town */
DAYS[7].pts[4].d='Hébergement réservé.';
DAYS[7].legs.forEach(function(l){if(l.a===4&&l.b===5){l.m='grab';l.nm='Grab / tuk-tuk';l.dur='10 min';l.c=[100,'THB']}});
DAYS[7].book=DAYS[7].book.filter(function(x){return !/Hôtel à Phuket/.test(x)});
DAYS[8].t='Phuket Town → Krabi Town';DAYS[8].pts[4].nm='Hôtel · Krabi Town';DAYS[8].pts[4].d='Dépôt des sacs, dîner en ville.';
DAYS[8].legs.forEach(function(l){if(l.m==='van'){l.nm='Minivan / bus Phuket → Krabi Town';l.dur='≈ 3 h'}});
DAYS[8].pts.push({nm:'Wat Kaew Korawaram (Krabi Town)',ll:[8.0780,98.9150],k:'v',t:'≈ 17:00',d:'Temple de la ville (dans vos notes) ; promenade en fin de journée. Position approximative.',ap:1});
DAYS[8].legs.push({a:4,b:5,m:'walk',nm:'À pied / songthaew',dur:'15 min',c:[0,'THB']});
DAYS[9].tips=(DAYS[9].tips||[]).concat(['Vous dormez à Krabi Town : retour de Railay / Ao Nang en songthaew ou taxi (≈ 20-30 min, estimation).','Emerald Pool (dans vos notes) : ≈ 1 h de taxi de Krabi Town, à ajouter si vous retirez Railay (non vérifié).']);
DAYS[10].pts[0].nm='Hôtel · Krabi Town';
Object.keys(plan).forEach(function(i){DAYS[i].sleep=stay(plan[i])});
function hotelPt(d,k,key){var p=DAYS[d].pts[k],h=H[key];p.nm='Hôtel · '+h.nm;p.ll=h.ll;if(h.ap)p.ap=1;else delete p.ap;p.rv=1}
[[0,1,'kl'],[1,0,'kl'],[1,6,'kl'],[2,0,'kl'],[2,2,'cam'],[4,2,'ipo'],[5,0,'ipo'],[5,8,'pen'],[6,0,'pen'],[7,0,'pen'],[7,4,'phu'],[8,0,'phu'],[8,4,'kra'],[9,0,'kra'],[10,0,'kra'],[10,1,'kho'],[11,0,'kho'],[11,3,'kho'],[12,0,'kho'],[12,3,'sam'],[15,5,'dia'],[16,0,'dia'],[16,3,'sie'],[17,0,'sie'],[18,0,'sie'],[19,0,'sie'],[20,0,'sie'],[20,3,'pp1'],[21,0,'pp1'],[22,0,'pp1'],[23,0,'pp1'],[23,3,'kam'],[24,0,'kam'],[25,0,'kam'],[25,5,'pp2'],[26,0,'pp2']].forEach(function(a){hotelPt(a[0],a[1],a[2])});
DAYS[1].pts[6].nm='Retour à l’hôtel (Kampung Pandan)';DAYS[15].pts[5].nm='Retour à l’hôtel (Bangkok)';
DAYS[2].pts[2].d=(DAYS[2].pts[2].d||'')+' Check-in de l’auberge à partir de 14:00.';
DAYS[3].pts[0].d=(DAYS[3].pts[0].d||'')+' Hébergement : Bricks Cameron Hostel (réservé).';
DAYS[14].alerts=(DAYS[14].alerts||[]).concat(['Changement d’hébergement : check-out de Samsen Sam Place, puis check-in au Diamond Bangkok Apartment (17-19 janv.).']);
DAYS[25].pts[5].d='Coucher tôt : taxi pour l’aéroport vers 4:15. L’hébergement de Dangkao est plus proche de Techo : trajet probablement plus court (à vérifier).';
/* Réservations */
BOOK.forEach(function(b){var m={f1:'Payé 1 174 $ · bagage 20 kg',f2:'Payé 171,40 $ · bagage 20 kg',f3:'Payé 208,80 $ · bagage limité à 15 kg',f4:'Payé 460 $ · bagage 20 kg',f5:'Payé 2 000 $ (les deux vols) · bagage 20 kg'};if(m[b.id||b[0]])b[3]=m[b[0]]});
BOOK.unshift(
 ['h1','🛏 RÉSERVÉ · KL · Upstairs Downstairs Coliving, 37 Jalan Kampung Pandan (3 → 5 janv., 2 nuits)','FAIT','Booking · payé 48,41 $ (devise à confirmer)',null,1],
 ['h2','🛏 RÉSERVÉ · Tanah Rata · Bricks Cameron Hostel, 67B Persiaran Camelia 3 (5 → 7 janv., 2 nuits)','FAIT','Booking · payé 55,74 $',null,3],
 ['h3','🛏 RÉSERVÉ · Ipoh · The Great Hotel, 163A Jalan Kuala Kangsar (7 → 8 janv., 1 nuit)','FAIT','Booking · payé 24,08 $',null,5],
 ['h4','🛏 RÉSERVÉ · Penang · Lé S Inn, 19 Lorong Soo Hong (8 → 10 janv., 2 nuits)','FAIT','Booking · payé 52 $ · total Malaisie 180,23 $',null,6],
 ['h5','🛏 RÉSERVÉ · Phuket · 64/4 Moo 4 Rassada Road (10 → 11 janv., 1 nuit)','FAIT','Booking · payé 47,19 $',null,8],
 ['h6','🛏 RÉSERVÉ · Krabi Town · Jalan Hotel, Soi Maharat 6 (11 → 13 janv., 2 nuits)','FAIT','Booking · payé 50,27 $',null,9],
 ['h7','🛏 RÉSERVÉ · Khao Sok · Farmer Family (13 → 15 janv., 2 nuits)','FAIT','Booking · payé 75,51 $',null,11],
 ['h8','🛏 RÉSERVÉ · Bangkok · Samsen Sam Place, 48 Soi Samsen 3 (15 → 17 janv., 2 nuits)','FAIT','Booking · payé 56,07 $ (lu 56,04)',null,13],
 ['h9','🛏 RÉSERVÉ · Bangkok · Diamond Bangkok Apartment, 11/1 Soi Phetchaburi 10 (17 → 19 janv., 2 nuits)','FAIT','Booking · payé 78,32 $ · total Thaïlande 307,36 $',null,15],
 ['h10','🛏 RÉSERVÉ · Siem Reap · Angkor Pisech Homestay (19 → 23 janv., 4 nuits)','FAIT','Booking · payé 89,11 $',null,17],
 ['h11','🛏 RÉSERVÉ · Phnom Penh · Best Central Point Hotel, 35 St 172 (23 → 26 janv., 3 nuits)','FAIT','Booking · payé 94,34 $',null,21],
 ['h12','🛏 RÉSERVÉ · Kampot · The Magic Sponge, St 730 (26 → 28 janv., 2 nuits)','FAIT','Booking · payé 87,12 $',null,24],
 ['h13','🛏 RÉSERVÉ · Phnom Penh · #3 St 3A, Dangkao (28 → 29 janv., 1 nuit)','FAIT','Booking · payé 40,23 $ · total Cambodge 310,80 $ · total 27 jours 798,39 $',null,26],
 ['pk','🅿 RÉSERVÉ · Parking Perth (3 → 30 janv.)','FAIT','Payé 109 $',null,1]);
/* ---- 2. Marges de correspondance ---- */
DAYS[5].marg=[{lab:'Ipoh → Kuala Kangsar → Butterworth → ferry',buf:180,rows:[
 ['Dernier ferry Butterworth → George Town','23:00 (source Penang Port)'],
 ['Arrivée à George Town prévue','≈ 15:35, coucher de soleil à 19:20'],
 ['Trains Ipoh → Kuala Kangsar → Butterworth','horaires NON TROUVÉS : à lire dans l’appli KTMB'],
 ['Plan B si un train est raté','Grab Ipoh → Kuala Kangsar ≈ RM 90, puis bus/Grab jusqu’à Penang']],
 note:'Retard cumulé toléré pour arriver à George Town avant 18:30 : environ 3 h (estimation).'}];
DAYS[7].marg=[{lab:'Vol Penang → Phuket 14:45',buf:45,rows:[
 ['Vol','14:45, terminal 1 (réservé)'],
 ['Arrivée recommandée à l’aéroport','11:45 (3 h avant)'],
 ['Trajet hôtel → aéroport','35-45 min en Grab (estimation)'],
 ['Départ hôtel recommandé','11:00'],
 ['Départ hôtel au plus tard','11:45 (arrivée ≈ 12:30, 2 h 15 avant)']],
 note:'Heure limite d’enregistrement non vérifiée : se renseigner auprès de la compagnie ; ne pas dépasser 11:45.'}];
DAYS[7].alerts[0]='Vol 14:45 : départ de l’hôtel à 11:00 recommandé, 11:45 au plus tard (voir « Marges »).';
DAYS[12].marg=[{lab:'Vol Surat Thani → Bangkok DMK 15:55',buf:60,rows:[
 ['Vol','15:55 (réservé), arrivée DMK 17:10, bagage 15 kg'],
 ['Départ de l’hôtel (Khao Sok)','10:30'],
 ['Arrivée à l’aéroport visée','13:30 (2 h 25 avant)'],
 ['Dernier départ de l’hôtel acceptable','11:30 (arrivée ≈ 13:30-14:00, ≈ 2 h avant)'],
 ['Pas de vol plus tard le même jour','aucune solution de repli aérienne ce jour-là']],
 note:'Durée du trajet Khao Sok → aéroport (≈ 2 h) non vérifiée dans une source : se fier à la marge.'}];
DAYS[25].marg=[{lab:'Kampot → Phnom Penh → vol du 29 à 7:20',buf:90,rows:[
 ['Bus Kampot → Phnom Penh','14:45 (à reconfirmer), arrivée ≈ 18:30'],
 ['Autres départs signalés','8:30 et 19:00 (le bus de 19:00 arrive vers 23:00 : à éviter)'],
 ['Dernier bus acceptable','≈ 16:00 (arrivée ≈ 20:00)'],
 ['Taxi pour Techo','4:15 le 29 (≈ 45 min), vol 7:20']],
 note:'Un bus raté coûte la nuit à Phnom Penh et peut faire manquer le vol retour : ne pas prendre le bus de 19:00.'}];
DAYS[26].marg=[{lab:'Phnom Penh → KL → Perth (escale 3 h 50)',buf:45,rows:[
 ['Taxi hôtel → Techo','4:15 (≈ 45 min), arrivée ≈ 5:00'],
 ['Vol 7:20','arrivée KLIA2 10:20'],
 ['Escale KLIA2','10:20 → 14:10 = 3 h 50 si bagages enregistrés jusqu’à Perth ; si billets séparés : immigration + réenregistrement (estimation 2 h)'],
 ['Perth','arrivée 19:55']],
 note:'Vérifier sur votre réservation si les bagages sont enregistrés jusqu’à Perth.'}];
/* ---- 3. Photos Wikipédia : titre d'article selon le nom de l'étape (non vérifiés en ligne depuis l'atelier) ---- */
window.WK=[[/Petronas/i,'Petronas_Towers'],[/Batu Caves/i,'Batu_Caves'],[/Perak Tong/i,'Perak_Tong'],[/Sam Poh Tong/i,'Sam_Poh_Tong'],[/Ubudiah/i,'Ubudiah_Mosque'],[/Penang Hill|Bukit Bendera/i,'Penang_Hill'],[/Kek Lok Si/i,'Kek_Lok_Si'],[/Khoo Kongsi/i,'Khoo_Kongsi'],[/Peranakan Mansion/i,'Pinang_Peranakan_Mansion'],[/Clan Jetties/i,'Clan_Jetties_of_Penang'],[/Thai Hua/i,'Phuket_Thai_Hua_Museum'],[/Tiger Cave|Wat Tham Suea/i,'Tiger_Cave_Temple'],[/Railay/i,'Railay_Beach'],[/Khao Sok/i,'Khao_Sok_National_Park'],[/Cheow|Chiao Lan|Chiew Larn/i,'Cheow_Lan_Lake'],[/Grand Palace|Grand Palais/i,'Grand_Palace'],[/Wat Pho/i,'Wat_Pho'],[/Wat Arun/i,'Wat_Arun'],[/Yaowarat/i,'Yaowarat_Road'],[/Maeklong/i,'Maeklong_Railway_Market'],[/Amphawa/i,'Amphawa_Floating_Market'],[/Wat Mahathat/i,'Wat_Mahathat_(Ayutthaya)'],[/Ratchaburana/i,'Wat_Ratchaburana,_Ayutthaya'],[/Chaiwatthanaram/i,'Wat_Chaiwatthanaram'],[/Angkor Wat/i,'Angkor_Wat'],[/Bayon/i,'Bayon'],[/Ta Prohm/i,'Ta_Prohm'],[/Banteay Srei/i,'Banteay_Srei'],[/Phnom Bakheng/i,'Phnom_Bakheng'],[/Pre Rup/i,'Pre_Rup'],[/Beng Mealea/i,'Beng_Mealea'],[/Preah Khan/i,'Preah_Khan'],[/Phnom Sampeau/i,'Phnom_Sampeau'],[/Palais royal|Royal Palace/i,'Royal_Palace_of_Cambodia'],[/Tuol Sleng|S-21/i,'Tuol_Sleng_Genocide_Museum'],[/Choeung Ek/i,'Choeung_Ek'],[/Mus[ée]e national/i,'National_Museum_of_Cambodia']];
/* ---- 4. Noms en écriture locale (lus sur Wikipédia/Wikiwand par l'agent de recherche, à montrer à un chauffeur) ---- */
window.LOCN=[[/Grand Palace|Grand Palais/i,'พระบรมมหาราชวัง','th'],[/Wat Pho/i,'วัดโพธิ์','th'],[/Wat Arun/i,'วัดอรุณราชวราราม ราชวรมหาวิหาร','th'],[/Yaowarat/i,'ถนนเยาวราช','th'],[/Maeklong/i,'ตลาดร่มหุบ','th'],[/Amphawa/i,'ตลาดน้ำอัมพวา','th'],[/Wat Mahathat/i,'วัดมหาธาตุ พระนครศรีอยุธยา','th'],[/Ratchaburana/i,'วัดราชบูรณะ','th'],[/Chaiwatthanaram/i,'วัดไชยวัฒนาราม','th'],[/Don Mueang|DMK/i,'ท่าอากาศยานดอนเมือง','th'],[/Surat Thani/i,'ท่าอากาศยานสุราษฎร์ธานี','th'],[/Ao Nang/i,'อ่าวนาง','th'],[/Railay/i,'ไร่เลย์','th'],[/Tiger Cave|Wat Tham Suea/i,'วัดถ้ำเสือ','th'],[/Khao Sok/i,'เขาสก','th'],[/Cheow|Chiao Lan/i,'เชี่ยวหลาน','th'],[/Thai Hua/i,'พิพิธภัณฑ์ภูเก็ตไทยหัว','th'],
 [/Angkor Wat/i,'អង្គរវត្ត','km'],[/Bayon/i,'ប្រាសាទបាយ័ន','km'],[/Ta Prohm/i,'ប្រាសាទតាព្រហ្ម','km'],[/Banteay Srei/i,'បន្ទាយស្រី','km'],[/Phnom Bakheng/i,'ភ្នំបាខែង','km'],[/Techo/i,'អាកាសយានដ្ឋានអន្តរជាតិតេជោ','km'],[/Palais royal|Royal Palace/i,'ព្រះបរមរាជវាំង','km'],[/Tuol Sleng|S-21/i,'សារមន្ទីរឧក្រិដ្ឋកម្មប្រល័យពូជសាសន៍ទួលស្លែង','km'],[/Choeung Ek/i,'ជើងឯក','km'],[/Mus[ée]e national/i,'សារមន្ទីរជាតិ','km'],[/Battambang/i,'បាត់ដំបង','km'],[/Kampot/i,'ក្រុងកំពត','km'],
 [/Sam Poh Tong/i,'三寶洞','zh'],[/Kek Lok Si/i,'極樂寺','zh'],[/Khoo Kongsi/i,'龍山堂邱公司','zh']];
/* ---- 5. Santé par ville (agent de recherche, pages lues le 17 déc. 2026) ---- */
window.HOSP=[
 {re:/Kuala Lumpur|Kampung Pandan/i,city:'Kuala Lumpur',h:'Pantai Hospital Kuala Lumpur',a:'8 Jalan Bukit Pantai, 59100 Kuala Lumpur',t:'+603 2296 0999',h24:1,ph:'Guardian ou Watsons (Suria KLCC, ≈ 8:00-22:30)',s:'https://www.pantai.com.my/kuala-lumpur/accident-emergency',cf:'élevée'},
 {re:/Tanah Rata|Cameron/i,city:'Tanah Rata',h:'Hospital Sultanah Hajjah Kalsom (hôpital de district)',a:'bout de Persiaran Dayang Endah, Tanah Rata',t:null,ph:'Klinik Kesihatan Tanah Rata, Jalan Besar, 05 491 1257 (horaires non trouvés)',s:'https://penang-traveltips.com/malaysia/pahang/cameron-highlands/hospital-cameron-highlands.htm',cf:'faible (blog)'},
 {re:/Ipoh/i,city:'Ipoh',h:'Pantai Hospital Ipoh',a:'126 Jalan Tambun, 31400 Ipoh',t:'+605 549 9911',h24:1,ph:'aucune pharmacie trouvée',s:'https://pantai.com.my/ipoh/accident-emergency',cf:'élevée'},
 {re:/George Town|Penang/i,city:'George Town',h:'Gleneagles Hospital Penang',a:'1 Jalan Pangkor, 10050 Penang',t:'+604 222 9199',h24:1,ph:'Guardian (Gurney Plaza, Komtar ; ≈ 8:00-23:00)',s:'https://gleneagles.com.my/penang/accident-emergency',cf:'élevée'},
 {re:/Phuket/i,city:'Phuket',h:'Bangkok Hospital Phuket (centre de traumatologie)',a:'adresse non lue',t:'+66 7625 4425 poste 1060-62',h24:1,ph:'Boots (Central Festival) ; pharmacie d’urgence 24 h à l’hôpital (source : blog)',s:'https://www.bangkokhospital.com/en/phuket/center-clinic/trauma/trauma-center-bpk',cf:'moyenne'},
 {re:/Ao Nang|Krabi/i,city:'Ao Nang (Krabi)',h:'Wattanapat Hospital Ao Nang',a:'555 Moo 5, Ao Nang, Krabi 81180',t:'+66 7581 5555',ph:'Watsons, 328/2 Ao Nang, +66 65 510 7571, 9:00-23:00',s:'https://www.gov.uk/guidance/healthcare-and-medical-services-in-thailand',cf:'moyenne'},
 {re:/Bangkok/i,city:'Bangkok',h:'Bumrungrad International Hospital',a:'33 Sukhumvit 3, Wattana, Bangkok 10110',t:'+66 2066 8888 · urgences 1378 (appel local)',h24:1,ph:'Boots ou Watsons (chaînes thaïes)',s:'https://www.bumrungrad.com/en/centers/emergency-center-bangkok-thailand',cf:'élevée'},
 {re:/Siem Reap/i,city:'Siem Reap',h:'Angkor Japan Friendship International Hospital',a:'Bun Rany Hun Sen St, Chanlong Village, Siem Reap',t:'855766777879 (tel que listé, à vérifier)',h24:1,ph:'UCare Pharmacy, Old Market, Street 08, +855 95 888 562, 8:00-minuit',s:'https://www.myhospitalnow.com/hospitals/angkor-japan-friendship-international-hospital',cf:'moyenne'},
 {re:/Battambang/i,city:'Battambang',h:'Handa Medical Centre',a:'614 National Road 5, Battambang',t:'+855 95520 654',ph:'aucune pharmacie trouvée',s:'https://www.gov.uk/government/publications/cambodia-list-of-medical-and-dental-services--2/medical-and-dental-services-and-psychiatric-care-in-cambodia',cf:'faible'},
 {re:/Phnom Penh/i,city:'Phnom Penh',h:'Royal Phnom Penh Hospital',a:'888 Russian Confederation Blvd, Sen Sok',t:'+855 23 991 000 · urgences +855 23 991 222 / +855 99 991 222',h24:1,ph:'Guardian Pharmacy, 154 CD Sihanouk Blvd, 081 222 899, 8:30-21:00',s:'https://ips-cambodia.com/phnom-penh-expat-friendly-hospitals',cf:'élevée'},
 {re:/Kampot/i,city:'Kampot',h:'Sonja Kill Memorial Hospital',a:'National Road 3, 6 km à l’ouest de Kampot',t:'+855 77 666 752 / +855 10 853 680 (les numéros diffèrent selon les sources)',ph:'Marany Pharmacy, Street 701, 016 886 060',s:'https://movetocambodia.com/city-guides/kampot/medical-care/',cf:'moyenne'}];
/* ---- 6. Pratique par pays (agent de recherche ; confiance indiquée) ---- */
window.PRA2=[
 {cc:'🇲🇾 Malaisie',rows:[
  ['Prises','Type G, 240 V / 50 Hz (blog de compagnie aérienne, confiance moyenne).','https://www.airasia.com/blog/malaysia/malaysia-travel-plug-adapter-guide/'],
  ['Pourboire','Non attendu mais bienvenu ; 10 % de service souvent déjà facturés au restaurant ; arrondir pour un taxi (confiance moyenne).','https://www.allied.com/my/news-and-articles/should-you-tip-in-malaysia-and-other-common-questions'],
  ['Mosquée (non-musulmans)','Tenue modeste (manches et pantalons longs), demander avant de photographier, ne pas entrer dans la zone de prière sans permission. Source peu fiable (blog) : règles officielles non trouvées.','https://hello1010.my/blogs/malaysia/malaysia-sacred-sites-visitor-guide'],
  ['Risques signalés (gov.uk, élevée)','Vols à l’arraché par motards dans les grandes villes ; boissons droguées ; fraude à la carte/au DAB ; méthanol dans l’alcool ; ne jamais transporter de colis pour des inconnus. Taxis : coupon à prix fixe à l’aéroport, ailleurs compteur.','https://gov.uk/foreign-travel-advice/malaysia/safety-and-security'],
  ['Applis de VTC','Grab (site officiel) ; Bolt annoncé à Kuala Lumpur uniquement (presse, nov. 2024).','https://www.grab.com/my/taxi/'],
  ['Eau potable','Aucune source trouvée : à vérifier (boire de l’eau en bouteille par prudence).',null],
  ['Santé (gov.uk, élevée)','Dengue, paludisme, rage (dont Penang) ; pollution de l’air en ville.','https://gov.uk/foreign-travel-advice/malaysia/health'],
  ['SIM à KLIA2','CelcomDigi, boutique S2-2-1C03A, niveau 2, hall des arrivées, ouverte 24 h/24. Passes touristes illimités : 7 j RM 25, 14 j RM 35, 30 j RM 60 + RM 5 d’activation (site de l’opérateur).','https://www.celcomdigi.com/roaming/tourist-sim']]},
 {cc:'🇹🇭 Thaïlande',rows:[
  ['Prises','Types A, B, C et O (C et O les plus courants), 220-230 V / 50 Hz (blog, moyenne).','https://www.airasia.com/blog/thailand/thailand-travel-plug-adapter-guide/'],
  ['Pourboire','Restaurant ≈ 10 % si le service n’est pas inclus ; stands de rue : en général non ; taxi : arrondir ; hôtel 20 THB par bagage ou chambre (Culture Trip, moyenne).','https://theculturetrip.com/asia/thailand/articles/etiquette-101-when-and-how-much-to-tip-in-thailand'],
  ['Grand Palace (officiel)','Interdits : sans-manches, hauts courts ou transparents, shorts, pantalons déchirés ou moulants, mini-jupes. Billets 8:30-15:30 ; étrangers 500 THB (avec Wat Phra Kaew et musée des textiles).','https://royalgrandpalace.th/en/visit/practical-information'],
  ['Temples (officiel)','Tenue correcte, épaules et genoux couverts, chaussures retirées avant les bâtiments, pas de selfie avec un Bouddha.','https://thailand.go.th/event-detail/009_138'],
  ['Arnaques (gouvernement néo-zélandais, élevée)','« Grand Palace fermé » dit par un inconnu ; tuk-tuk vers une bijouterie contre commission ; faux taxis « officiels » à l’aéroport ; jeu de cartes ; monnaie rendue en moins ; faux officiels qui orientent vers un bus.','https://mfat.govt.nz/en/countries-and-regions/asia/thailand/new-zealand-embassy/living-in-thailand/scams-in-thailand'],
  ['Applis de VTC','Grab, Bolt, inDrive (liste d’un site tiers, moyenne). Taxi à compteur : prise en charge 35 THB ; surtaxe aéroport 50 THB.','https://www.thailandstarterkit.com/transportation/grab-bolt-taxis-bangkok/'],
  ['Eau potable (CDC, élevée)','Ne pas boire l’eau du robinet, éviter les glaçons, boissons en contenants scellés.','https://cdc.gov/yellow-book/hcp/asia/thailand.html'],
  ['Santé (CDC)','Dengue répandue (pic en saison des pluies) ; rage : laver 20 min à l’eau et au savon, consulter ; éviter les singes.','https://cdc.gov/yellow-book/hcp/asia/thailand.html'],
  ['SIM','AIS et True à Don Mueang ; à Phuket seulement AIS (liste d’un site tiers). Exemples : AIS 8 j / 15 Go 299 THB ; True 8 j illimité (usage raisonnable) 449 THB.','https://thethaiger.com/guides/best-of/best-sim-card-thailand']]},
 {cc:'🇰🇭 Cambodge',rows:[
  ['Prises','Types A et B (« américaines »), souvent aussi C, F, G ; 230 V / 50 Hz (moyenne).','https://www.worldstandards.eu/electricity/plug-voltage-by-country/cambodia/'],
  ['Pourboire','≈ 10 % au restaurant est considéré correct ; stands de rue, hôtels, tuk-tuk : non attendu ; guide : à votre discrétion (moyenne).','https://theculturetrip.com/asia/cambodia/articles/etiquette-101-when-and-how-much-to-tip-in-cambodia'],
  ['Angkor : conduite (site officiel)','Pas d’épaules nues ni de shorts/jupes au-dessus du genou dans les lieux sacrés ; demander avant de photographier un moine, les femmes ne touchent pas les moines ; ne pas toucher les sculptures ni grimper sur les structures ; ne pas donner de bonbons ou d’argent aux enfants.','https://www.angkorenterprise.gov.kh/en/visitor-code-of-conduct'],
  ['Risques signalés (gov.uk, élevée)','Vols à l’arraché par motards (quais de Phnom Penh, BKK) ; agressions de femmes seules à Pub Street ; faux billets en dollars rendus comme monnaie ; frais « non officiels » aux frontières ; invitations amicales trop rapides ; boissons droguées ou au méthanol ; moto-taxis jugés dangereux.','https://www.gov.uk/foreign-travel-advice/cambodia/safety-and-security'],
  ['Applis de VTC','Grab (depuis 2018), PassApp (la plus utilisée), inDrive, WeGo, Tada (presse locale, moyenne).','https://www.cambodianess.com/index.php/article/revolution-on-the-road-the-rise-of-ride-hailing-apps-in-cambodia'],
  ['Eau potable (UKHSA, élevée)','Boire de l’eau bouillie, filtrée ou en bouteille.','https://travelhealthpro.org.uk/countries/cambodia'],
  ['Santé','Hépatite A, typhoïde, dengue, rage ; paludisme faible, absent à Phnom Penh. Ambulance : 119.','https://www.gov.uk/foreign-travel-advice/cambodia/health'],
  ['SIM','Stand Smart aux aéroports de Phnom Penh et Siem Reap : SIM gratuite 100 Mo/3 jours, ou SIM Basic 30 Go/7 jours (prix non indiqué). Sites tiers : Cellcard 7 j ≈ 10 $ (100 Go) à Phnom Penh ; Metfone ≈ 5 $ (40 Go, 7 j) à Siem Reap : chiffres peu cohérents.','https://www.smart.com.kh/get-smart/plans/traveller-sim/']]}];
/* Phrases avec écriture (omniglot.com, moyenne ; à faire relire par un locuteur). Khmer « merci » : orthographe normalisée. */
window.PHR=[['Bonjour','sà-wàt-dee','สวัสดี','th'],['Merci','kòp kun','ขอบคุณ','th'],['Combien ça coûte ?','raa-kaa tâo rài?','ราคาเท่าไหร่','th'],['Où sont les toilettes ?','hông náam yòo năi','ห้องน้ำอยู่ไหน','th'],
 ['Bonjour (formel)','chôm rab suôr','ជំរាបសួរ','km'],['Merci','’âu kŭn','អរគុណ','km'],['Combien ça coûte ?','néh thley bôméan?','នេះថ្លៃប៉ុន្មាន?','km'],['Où sont les toilettes ?','bâng-kôn nŏuv aina?','បង្គន់នៅឯណា?','km'],['Stop !','—','ឈប់!','km'],
 ['Merci (malais)','terima kasih',null,'ms'],['Combien ça coûte ?','berapa harganya ini?',null,'ms'],['Où sont les toilettes ?','di mana tandas?',null,'ms'],['Stop !','berhenti!',null,'ms']];

/* ---- 8. Optimisation de l'affluence et des horaires (recherche du 21 déc. 2026 ; chaque ligne porte sa source ou sa réserve) ---- */
function P(d,nm){for(var i=0;i<DAYS[d].pts.length;i++)if(DAYS[d].pts[i].nm.indexOf(nm)>=0)return DAYS[d].pts[i];return null}
function ptx(nm,ll,k,t,d,o){var x={nm:nm,ll:ll,k:k,t:t,d:d};if(o)for(var q in o)x[q]=o[q];return x}
/* Phuket (lun. 11 janv.) : musée Thai Hua fermé le lundi */
DAYS[8].pts=[DAYS[8].pts[0],ptx('Vieille ville · cafés et ruelles',[7.884,98.386],'v','9:00','Fresques, cafés, boutiques de Thalang Road et Soi Romanee. Le musée Thai Hua est fermé le lundi (retiré du programme).'),DAYS[8].pts[3],DAYS[8].pts[4],DAYS[8].pts[5]];
DAYS[8].pts[0].t='8:30';DAYS[8].pts[2].t='≈ 11:30';
DAYS[8].legs=[{a:0,b:1,m:'grab',nm:'Grab / tuk-tuk',dur:'10 min',c:[100,'THB']},{a:1,b:2,m:'tuk',nm:'Tuk-tuk / à pied',dur:'10 min',c:[100,'THB']},{a:2,b:3,m:'van',nm:'Minivan / bus Phuket → Krabi Town',dur:'≈ 3 h',c:[700,'THB'],w:'≈ 8 USD/pers. d’après un agrégateur : estimation.',opt:'LP1',
 p:[[7.8856,98.3890],[8.0300,98.3300],[8.1900,98.2950],[8.2330,98.3250],[8.3300,98.3700],[8.4509,98.5298],[8.4240,98.6750],[8.3836,98.7595],[8.0863,98.9063],[8.0850,98.9100]]},{a:3,b:4,m:'walk',nm:'À pied / songthaew',dur:'15 min',c:[0,'THB']}];
/* Krabi (mar. 12 janv.) : Railay tôt (moins de monde avant 10:00), Tiger Cave en fin d’après-midi (escaliers à l’ombre) */
(function(){var tc=DAYS[9].pts[1],ra=DAYS[9].pts[3],pier=DAYS[9].pts[2];
 tc.t='15:30';tc.d='≈ 1 237 marches, plus calme en fin d’après-midi et à l’ombre ; entrée libre. Commencer à monter vers 15:30 et redescendre avant la nuit (coucher ≈ 18:20).';
 pier.nm='Ao Nang · embarcadère longtail';pier.t='7:45';ra.t='8:15';
 DAYS[9].pts=[DAYS[9].pts[0],pier,ra,ptx('Ao Nang · retour en longtail',[8.031,98.818],'p','12:45','Dernier longtail de retour avant 18:00 ; ne pas attendre le soir.'),tc,ptx('Hôtel · Krabi Town',H.kra.ll,'s','18:30','',{ap:1,rv:1})];
 DAYS[9].pts[0].t='7:00';
 DAYS[9].legs=[{a:0,b:1,m:'van',nm:'Songthaew / taxi Krabi Town → Ao Nang',dur:'30 min',c:[200,'THB'],w:'Estimation non sourcée.',p:[[8.085,98.91],[8.0700,98.8700],[8.0450,98.8300],[8.0306,98.8190]]},
  {a:1,b:2,m:'boat',nm:'Longtail Ao Nang → Railay',dur:'15 min',c:[400,'THB'],w:'100 THB/pers. l’aller, bateaux de 8:00 à 18:00 sans réservation (A/R pour 2 compté ici).',p:[[8.031,98.818],[8.02,98.825],[8.0106,98.8394]]},
  {a:2,b:3,m:'boat',nm:'Longtail Railay → Ao Nang',dur:'15 min',c:[0,'THB'],p:[[8.0106,98.8394],[8.02,98.825],[8.031,98.818]]},
  {a:3,b:4,m:'tuk',nm:'Taxi Ao Nang → Tiger Cave',dur:'≈ 40 min',c:[450,'THB'],w:'Estimation non sourcée.',p:[[8.0306,98.8190],[8.0450,98.8300],[8.0700,98.8700],[8.0863,98.9063],[8.1000,98.9150],[8.1155,98.9266]]},
  {a:4,b:5,m:'tuk',nm:'Taxi Tiger Cave → Krabi Town',dur:'20 min',c:[250,'THB'],w:'Estimation non sourcée.',p:[[8.1155,98.9266],[8.1000,98.9150],[8.085,98.91]]}];
 DAYS[9].alerts=['Gilets de sauvetage obligatoires sur les bateaux.','Marées de Railay : non vérifiées, un retour à marée haute peut mouiller jusqu’aux genoux (témoignage).'];
 DAYS[9].t='Krabi · Railay le matin, Tiger Cave en fin d’après-midi'})();
/* Khao Sok (13-14 janv.) */
DAYS[10].legs.forEach(function(l){if(l.m==='van'){l.p=[[8.085,98.91],[8.36,98.9],[8.64,98.87],[8.863,98.807],[8.91,98.65],[8.912,98.534]]}});
DAYS[11].pts[0].t='≈ 8:45';DAYS[11].pts[1].t='≈ 10:00';DAYS[11].pts[1].d='Prise en charge à 10:00 au quai selon l’opérateur (retour ≈ 16:00).';DAYS[11].pts[2].t='≈ 10:15';DAYS[11].pts[3].t='≈ 17:00';
/* Bangkok (sam. 16 janv.) : Wat Arun en fin de journée */
P(13,'Wat Arun').t='16:15';P(13,'Wat Pho').d='Bouddha couché, 300 THB/pers.';P(13,'Yaowarat').t='19:00';
/* Amphawa après le pic de 13:00-16:00 */
P(14,'Amphawa').t='16:30';P(14,'Amphawa').d='Vendredi-dimanche seulement. Dîner, balade en barque aux lucioles possible en soirée.';
/* Angkor jour 1 : Ta Prohm juste après le lever du soleil, Bayon vers midi */
(function(){var d=DAYS[17],ta=d.pts[5],ba=d.pts[3],at=d.pts[4];
 ta.t='8:30';ta.d='Racines de fromagers. Arriver après la foule du lever du soleil.';at.t='10:00';ba.t='12:00';ba.d='Visages de pierre ; entre 12:00 et 14:00 le temple est le plus calme (deux guides), mais il fait chaud : repos ensuite.';
 d.pts=[d.pts[0],d.pts[1],d.pts[2],ta,at,ba];d.legs[3].dur='10 min';d.legs[4].dur='5 min';d.tips[0]='Après le Bayon (≈ 13:00) : repos à l’hôtel, chaleur forte.'})();
/* Phnom Penh jour 3 : marché russe tôt, musée, Wat Phnom en fin de journée */
(function(){var d=DAYS[22],rm=d.pts[3],mu=d.pts[1],wp=d.pts[2],dn=d.pts[4],hl=d.pts[0];
 hl.t='7:30';rm.t='7:45';mu.t='9:45';wp.t='16:30';wp.d='Colline et temple au cœur de la ville, ouvert jusqu’à ≈ 18:00 ; entrée ≈ 1 USD/pers. (à vérifier).';dn.t='18:30';
 var h2=ptx('Hôtel · Best Central Point Hotel (pause)',H.pp1.ll,'s','13:30','Pause à l’heure la plus chaude.',{ap:1,rv:1}),lu=ptx('Déjeuner près du musée',[11.5640,104.9293],'f','12:15','',{c:[14,'USD'],ap:1});
 d.pts=[hl,rm,mu,lu,h2,wp,dn];
 d.legs=[{a:0,b:1,m:'tuk',nm:'Tuk-tuk',dur:'20 min',c:[4,'USD']},{a:1,b:2,m:'tuk',nm:'Tuk-tuk',dur:'20 min',c:[4,'USD']},{a:2,b:3,m:'walk',nm:'À pied',dur:'5 min',c:[0,'USD']},{a:3,b:4,m:'tuk',nm:'Tuk-tuk',dur:'10 min',c:[3,'USD']},{a:4,b:5,m:'tuk',nm:'Tuk-tuk',dur:'10 min',c:[3,'USD']},{a:5,b:6,m:'tuk',nm:'Tuk-tuk',dur:'10 min',c:[3,'USD']}];
 d.t='Phnom Penh · marché russe, musée national, Wat Phnom'})();
/* Étiquettes de lieu : horaires et affluence (sources dans la fiche) */
var U1='https://www.roughguides.com/articles/angkor-wat-without-the-crowds/';
var CW=[
[/Petronas/i,'Skybridge mar.-dim. 9:00-21:00 (article de 2014) ; parc KLCC 10:00-22:00 (site tiers).','Billets du skybridge vendus le jour même, premier arrivé premier servi (source ancienne) : arriver tôt.','https://www.timeout.com/kuala-lumpur/things-to-do/twin-towers-skybridge'],
[/Batu Caves/i,'6:00-21:00 tous les jours (site tiers).','Plus calme le matin ou le soir ; foule et chaleur montent dans la journée : 7:30 est bien choisi.','https://traveltriangle.com/malaysia-tourism/kuala-lumpur/places-to-visit/batu-caves/timings'],
[/Masjid Jamek/i,'Visites 10:00-12:30 et 14:30-16:30 (site officiel du tourisme).','Berges de la rivière : plus belles de nuit.','https://malaysia.travel/explore/masjid-jamek'],
[/Mahamariamman/i,'Lun.-jeu. 6:00-20:30 (Time Out).',null,'https://timeout.com/kuala-lumpur/attractions/sri-maha-mariamman-temple'],
[/Mossy Forest/i,'8:00-17:00 tous les jours (service des forêts).','Tôt le matin conseillé (site officiel du tourisme) : viser l’ouverture.','https://www.forestry.gov.my/en/pahang/taman-eko-rimba-mossy'],
[/Boh Sungai Palas/i,'Mar.-dim. 8:30-16:30, fermé le lundi (site officiel).','Navettes en période d’affluence ; mercredi : ouvert.','https://bohtea.com/visit-our-tea-gardens/'],
[/Ferme à papillons/i,'8:00-18:00 tous les jours (page 2022).',null,'https://visitpahang.my/listing/cameron-highland-butterfly-farm'],
[/Sam Poh Tong/i,'9:00-18:00, entrée libre.',null,'https://visitperak.com.my/?p=370'],
[/Kek Lok Tong/i,'7:00-19:00 tous les jours (site tiers).',null,'https://malaysia-traveller.com/kek-lok-tong.html'],
[/Perak Tong/i,'8:00-17:00 tous les jours (site tiers).','Un jour de semaine est plus calme (impression d’un blogueur) : jeudi, c’est bien.','https://www.malaysia-traveller.com/perak-tong.html'],
[/Ubudiah/i,null,'Vendredi : prière du vendredi, heures de fermeture non trouvées. Visiter le matin, finir avant midi, vérifier sur place.',null],
[/Clan Jetties/i,'Pas d’horaire fixe ; 9:00-21:00 conseillé (blog).','Chew Jetty bondé en journée ; matin ou juste avant le coucher du soleil : 17:30 convient.','https://chrisandwrensworld.com/?p=18423'],
[/Penang Hill/i,'Funiculaire 6:30-23:00, billetterie 6:15-21:45 (officiel, page incohérente).','Réserver en ligne au moins 24 h avant et prendre Fast Lane / JustQ pour éviter les files (FAQ officielle).','https://penanghill.gov.my/index.php/en/faq'],
[/Kek Lok Si/i,'9:00-18:00 tous les jours (site tiers).','Le matin est plus calme et plus frais.','https://traveltriangle.com/malaysia-tourism/penang/places-to-visit/kek-lok-si/timings'],
[/Khoo Kongsi/i,'9:00-17:00 (Time Out).',null,'https://www.timeout.com/penang/attractions/khoo-kongsi'],
[/Peranakan Mansion/i,'9:30-17:00 tous les jours, jours fériés compris (tourisme officiel).','Visite guidée gratuite à partir de 10 personnes, sur appel préalable.','https://malaysia.travel/explore/pinang-peranakan-mansion'],
[/Thalang Road, Soi Romanee/i,'Marché du dimanche ≈ 16:00-21:00.','Très fréquenté dès le début de soirée : plus on arrive tôt, plus on a de place.','https://www.phuket101.net/phuket-sunday-walking-street-market/'],
[/Tiger Cave/i,'Escalier toujours accessible.','Plus calme tôt le matin ou en fin d’après-midi ; les bus de groupes arrivent en milieu de journée.','https://www.besttime2travel.com/tiger-cave-temple'],
[/Railay/i,'Longtails Ao Nang → Railay de 8:00 à 18:00, sans réservation (site tiers).','Beaucoup moins de monde avant 10:00.','https://www.cktravels.com/krabi-ao-nang-to-railay-beach-longtail-boat/'],
[/Parc national de Khao Sok/i,'Centre des visiteurs 8:00-16:30 tous les jours.','Sentier de Ton Kloi extrêmement fréquenté ; sentier des orchidées plus calme.','https://www.thainationalparks.com/khao-sok-national-park'],
[/Lac Cheow Lan/i,'Excursion : prise en charge 10:00 au quai, retour ≈ 16:00.','Bateaux limités en haute saison : réserver à l’avance. Entrée du lac 300 THB/adulte, à part.','https://www.thainationalparks.com/khao-sok-national-park/guided-tours/1-day-tour-cheow-lan-lake'],
[/Grand Palais/i,'8:30-15:30, billets jusqu’à 15:30 (la page officielle affiche aussi 16:30).','Arriver à l’ouverture : moins de monde et plus frais.','https://www.royalgrandpalace.th/en/visit/practical-information'],
[/Wat Pho/i,'8:00-19:30 (site officiel).',null,'https://watpho.com/en/contact/plan'],
[/Wat Arun/i,'8:00-18:00 (site tiers).','Foule le plus tôt le matin ; fin d’après-midi : lumière dorée, puis coucher de soleil vu depuis le quai de Tha Tien.','https://www.travelmyth.com/blog/wat-arun-bangkok'],
[/Maeklong/i,'Marché 7:00-16:00 ; arrivées du train 8:30, 11:10, 14:30, 17:40 (horaire non daté : à confirmer).','Assez fréquenté par les touristes ; viser le train de 11:10.','https://train36.com/bangkok-train-market.html'],
[/Amphawa/i,'Vendredi-dimanche 10:00-20:30.','Pic de monde ≈ 13:00-16:00 ; après 16:00 la foule diminue.','https://www.thaiholidayguide.com/attraction/amphawa-floating-market/'],
[/Wat Mahathat|Wat Ratchaburana|Wat Chaiwatthanaram/i,'80 THB par temple pour les étrangers (300 THB pour 7 sites).','Éclairage du soir 18:00-21:00 relevé en 2024 : non confirmé pour 2027.','https://ayutthaya-history.com/ce_admissionfee.html'],
[/Phare, The Cambodian Circus/i,'Spectacle à 20:00 tous les soirs ; matinée 17:00 seulement mer., ven., dim.','Arriver vers 19:30 ; réserver en ligne.','https://pharecircus.org/schedule-rates/'],
[/Angkor Wat/i,'5:00-18:00 (site tiers).','Porte ouest bondée au lever du soleil ; la porte est est suggérée.',U1],
[/Ta Prohm/i,'7:30-17:30 (autorité Apsara).','Sources divergentes : midi calme ou crépuscule ; ici juste après la foule du lever du soleil.','https://apsaraauthority.gov.kh/?p=6941'],
[/Terrasses des Éléphants|Angkor Thom/i,'Terrasse des Éléphants 7:30-17:30.','Première heure après l’ouverture ou dernière avant la fermeture ; les groupes arrivent à midi.','https://www.traveldojo.com/terrace-of-the-elephants'],
[/^Bayon/i,'5:30-18:00 (site tiers).','Entre 12:00 et 14:00 les visages sont presque sans foule (deux sources).',U1],
[/Pre Rup/i,'5:00-19:00 selon un site, 18:00 selon un autre.','Coucher de soleil plus paisible qu’à Phnom Bakheng.','https://www.onthegotours.com/uk/Cambodia/Guides/Visiting-the-Temples-of-Angkor'],
[/Banteay Srei/i,'7:30-17:30 (site officiel Angkor Enterprise ; d’autres sources 17:00).','Arrivée à l’ouverture, avant les groupes (logique des guides, non chiffré).','https://angkorenterprise.gov.kh/temple/87/banteay-srei-temple'],
[/Kbal Spean/i,'7:00-17:00 selon un site, 15:00 selon d’autres : partir tôt.','Tôt le matin = le moins de monde.','https://traveltriangle.com/blog/kbal-spean/'],
[/Beng Mealea/i,'7:00-17:30 ou 18:30 selon les sources.',null,'https://traveltriangle.com/cambodia-tourism/siem-reap/places-to-visit/beng-mealea/timings'],
[/Palais royal/i,'8:00-11:00 et 14:00-17:00 ; fermé les jours fériés. 10 USD.','Votre créneau de 15:00 est dans la plage ouverte.','https://www.renown-travel.com/cambodia/phnompenh/royalpalace.html'],
[/Tuol Sleng/i,'8:00-17:00 tous les jours ; billets à l’entrée, espèces seulement.','Arrivée à l’ouverture.','https://tuolsleng.gov.kh/en/?p=18'],
[/Choeung Ek/i,'7:30-17:30 (site tiers). 6 USD, audioguide compris.',null,'https://traveltriangle.com/blog/choeung-ek-genocidal-center/'],
[/Musée national/i,'8:00-17:00, dernier billet 16:30. 10 USD.',null,'https://www.tourismcambodia.com/attractions/phnompenh/national-museum.htm'],
[/Wat Phnom/i,'≈ 6:00-18:00 ; entrée ≈ 1-2 USD.',null,'https://audiala.com/en/cambodia/phnom-penh/wat-phnom'],
[/Marché central/i,'7:00-18:00.',null,'https://asocialnomad.com/cambodia/markets-in-phnom-penh/'],
[/Marché russe/i,'6:00-16:30.','Très chaud dès le début d’après-midi : y aller tôt.','https://asocialnomad.com/cambodia/markets-in-phnom-penh/'],
[/Kep · marché aux crabes/i,'5:00-17:30.','Week-ends bondés (mercredi : bien) ; produits frais tôt le matin ou vers 16:00-17:00.','https://www.realjourneytravels.com/places/kep-crab-market/'],
[/La Plantation/i,'9:00-18:00, dernière visite 16:00, ouvert tous les jours.','De novembre à mars : réserver son créneau en ligne.','https://laplantation.com/en/contact-visit']];
DAYS.forEach(function(d){d.pts.forEach(function(p){for(var i=0;i<CW.length;i++)if(CW[i][0].test(p.nm)){p.hr=CW[i][1];p.cw=CW[i][2];p.src=CW[i][3];break}})});
DAYS[6].book=(DAYS[6].book||[]).concat(['Billets du funiculaire de Penang Hill en ligne, au moins 24 h avant (Fast Lane)']);
DAYS[24].book=(DAYS[24].book||[]).concat(['Créneau de visite La Plantation (réservation en ligne conseillée de novembre à mars)']);
DAYS[16].book=(DAYS[16].book||[]).concat(['Billets du Phare Circus (spectacle de 20:00, arriver 19:30)']);
DAYS[7].pts[2].nm='Aéroport de Penang (PEN) · DÉPART';DAYS[7].pts[3].nm='Aéroport de Phuket (HKT) · ARRIVÉE';
DAYS[7].legs[2].nm='Vol Penang (PEN) → Phuket (HKT), départ 14:45, arrivée 14:55 heure thaïe';
/* ---- 7. Vol Perth → KL dans le programme, drapeaux « Réservé » ---- */
(function(){var PE=[-31.9403,115.9669],d=DAYS[0];
 d.pts.unshift({nm:'Parking de l’aéroport de Perth (réservé)',ll:[-31.9445,115.9670],k:'x',t:'≈ 1:15',nofit:1,rv:1,d:'Parking réservé : 109 $, du 3 au 30 janv.'},{nm:'Aéroport de Perth (PER) · T1',ll:PE,k:'a',t:'≈ 1:40',nofit:1,rv:1,d:'Vol 4:40 (réservé). Arrivée ≈ 3 h avant pour un vol international (à vérifier avec la compagnie). Bagage 20 kg.'});
 d.legs.forEach(function(l){if(typeof l.a==='number')l.a+=2;if(typeof l.b==='number')l.b+=2});
 d.legs.unshift({a:0,b:1,m:'walk',nm:'Navette / à pied',dur:'10 min',c:[0,'USD']},{a:1,b:2,m:'fl',nm:'Vol Perth → Kuala Lumpur (4:40 → 10:20)',dur:'5 h 40',c:[0,'USD'],w:'Réservé · payé 1 174 $ · bagage 20 kg.',p:[PE,[2.7395,101.687]]});
 d.t='Perth → Kuala Lumpur (vol 4:40) · arrivée';
 DAYS[26].pts[3].d=(DAYS[26].pts[3].d||'')+' Parking réservé jusqu’au 30 janv.';
 DAYS.forEach(function(d){d.legs.forEach(function(l){if(l.m==='fl'){l.rv=1;[l.a,l.b].forEach(function(i){if(typeof i==='number'&&d.pts[i])d.pts[i].rv=1})}})});
 DAYS.forEach(function(d){if(d.sleep&&d.sleep.paid)d.pts.forEach(function(p){if(p.k==='s'&&/^Hôtel · /.test(p.nm))p.rv=1})});
})();
})();

/* ---- 9. Compléments fournis par l'utilisateur (21 déc.), sans source en ligne : à confirmer sur place ---- */
(function(){
 var u=DAYS[5].pts[2];u.hr='Fermée aux non-musulmans pour la prière du vendredi, ≈ 12:00-14:30 (info fournie par vous, non sourcée).';u.cw='Visite avant 11:30, idéalement dès le matin ; 8 janv. est un vendredi. Le train de 13:00 reste compatible.';u.src=null;
 var k=DAYS[6];k.pts[2].t='9:30';k.pts[3].t='13:00';k.pts[4].t='14:30';
 k.pts[2].hr='Ouvre vers 8:30 (info fournie par vous). Funiculaire du haut (Kuan Yin) : vérifier l’ouverture le matin même.';k.pts[2].cw='Y aller vers 8:30-9:30 évite la chaleur et les bus touristiques ; à 11:00, plein soleil dans les cours.';k.pts[2].src=null;
 k.pts[1].d=(k.pts[1].d||'')+' Descendre vers 9:00 pour Kek Lok Si ; pause chaleur à l’heure du déjeuner.';
 var ay='Temples du parc généralement éclairés à la tombée de la nuit (≈ 18:30-21:00/22:00) et visibles de l’extérieur après la fermeture des guichets (info fournie par vous). Horaires variables : confirmer auprès du TAT local ou à l’entrée.';
 DAYS[15].pts.forEach(function(p){if(/Wat Mahathat|Wat Ratchaburana|Wat Chaiwatthanaram/.test(p.nm)){p.cw=ay;p.src=null}});
})();

/* ---- 10. Billets de transport réservés (carnet du 29 déc.) + mosquée Ubudiah retirée ---- */
(function(){
 var A='AUD';function ptx(nm,ll,k,t,d,o){var x={nm:nm,ll:ll,k:k,t:t,d:d};if(o)for(var q in o)x[q]=o[q];return x}
 function rvLeg(d,i,o){var l=DAYS[d].legs[i];for(var k in o)l[k]=o[k];l.rv=1}
 var PEN="Lil's Inn Hotel";
 /* J3 (5 janv.) : bus TBS → Tanah Rata 8:15, 37,38 $ */
 DAYS[2].pts[0].t='7:00';DAYS[2].pts[1].nm='Terminal TBS · bus 8:15';DAYS[2].pts[1].t='7:40';DAYS[2].pts[1].d='Bus réservé à 8:15. Arriver 30 min avant ; billet sur le téléphone.';DAYS[2].pts[1].rv=1;
 rvLeg(2,1,{nm:'Bus TBS → Tanah Rata (8:15)',c:[37.38,A],w:'Payé 37,38 $ (carnet du 29 déc.).'});
 /* J5 (7 janv.) : bus Tanah Rata → Ipoh Amanjaya 8:30, 18,42 $ */
 DAYS[4].pts[0].nm='Tanah Rata (gare routière) · bus 8:30';DAYS[4].pts[0].t='8:15';DAYS[4].pts[0].rv=1;
 rvLeg(4,0,{nm:'Bus Tanah Rata → Ipoh Amanjaya (8:30)',c:[18.42,A],w:'Payé 18,42 $.'});
 /* J6 (8 janv.) : mosquée sautée ; bus Ipoh Amanjaya → Butterworth 9:15, 21,54 $ */
 (function(){var d=DAYS[5],hotel=d.pts[0],bw=d.pts[4],fer=d.pts[5],cj=d.pts[6],ar=d.pts[7],hf=d.pts[8];
  hotel.t='7:45';
  var am=ptx('Terminal Amanjaya (Meru Raya) · bus 9:15',[4.67028,101.07194],'x','8:30','Bus réservé à 9:15 vers Butterworth, loin du centre d’Ipoh : Grab dès 7:45 (≈ 25 min).',{rv:1});
  bw.nm='Butterworth (Penang Sentral) · arrivée du bus';bw.t='≈ 11:45';bw.d='Durée du trajet non confirmée (≈ 2 h 30) : voir votre billet. Terminal du ferry à 300 m, passerelle couverte.';
  fer.t='≈ 12:15';
  var lu=ptx('Déjeuner à George Town · street food',[5.4165,100.3395],'f','13:00','Chulia Street / Lebuh Kimberley. Adresse à choisir sur place.',{c:[40,'MYR'],ap:1});
  var ho=ptx('Hôtel · '+PEN+' (dépôt des bagages / repos)',[5.4172,100.3342],'s','14:00','Check-in selon l’hôtel : sinon, dépôt des bagages. Pause aux heures chaudes.',{ap:1,rv:1});
  cj.t='17:30';
  d.pts=[hotel,am,bw,fer,lu,ho,cj,ar,hf];
  d.legs=[{a:0,b:1,m:'grab',nm:'Grab hôtel → terminal Amanjaya',dur:'≈ 25 min',c:[25,'MYR']},
   {a:1,b:2,m:'bus',nm:'Bus Ipoh Amanjaya → Butterworth (9:15)',dur:'≈ 2 h 30',c:[21.54,A],rv:1,w:'Payé 21,54 $.',p:[[4.67028,101.07194],[4.78,100.93],[4.85,100.74],[5.0,100.55],[5.15,100.49],[5.3,100.46],[5.3993,100.3637]]},
   {a:2,b:3,m:'walk',nm:'À pied (passerelle vers le ferry)',dur:'10 min',c:[0,'MYR']},
   {a:3,b:4,m:'ferry',nm:'Ferry Butterworth → George Town',dur:'20 min',c:[4,'MYR'],p:[[5.4128,100.3449],[5.4090,100.3480],[5.4000,100.3600]].reverse()},
   {a:4,b:5,m:'walk',nm:'À pied',dur:'15 min',c:[0,'MYR']},
   {a:5,b:6,m:'walk',nm:'À pied / CAT gratuit',dur:'20 min',c:[0,'MYR']},
   {a:6,b:7,m:'walk',nm:'À pied',dur:'10 min',c:[0,'MYR']},
   {a:7,b:8,m:'walk',nm:'À pied',dur:'5 min',c:[0,'MYR']}];
  d.t='Ipoh → Penang (bus 9:15) · George Town';
  d.alerts=['Mosquée Ubudiah retirée du programme (vous la sautez) : plus de train, un seul bus direct.','Vous ne repassez pas par Ipoh : tous les bagages voyagent avec vous.'];
  d.book=['Billet de bus Ipoh → Butterworth 9:15 (réservé)'];
  d.marg=[{lab:'Bus Ipoh → Butterworth → ferry',buf:120,rows:[['Bus réservé','9:15 depuis le terminal Amanjaya (Meru Raya)'],['Départ hôtel recommandé','7:45 (Grab ≈ 25 min), arrivée 8:30'],['Dernier ferry Butterworth → George Town','23:00 (source Penang Port)'],['Arrivée à George Town prévue','≈ 12:45 (durée du bus non confirmée)']],note:'Avec 6 h de marge avant le dîner, un retard du bus ne remet rien en cause.'}];
 })();
 /* J8 (10 janv.) : navette Lil's Inn → aéroport 11:00, 24,18 $ */
 rvLeg(7,1,{nm:'Navette / taxi '+PEN+' → aéroport de Penang (départ 11:00)',c:[24.18,A],w:'Payé 24,18 $.'});
 /* J9 (11 janv.) : bus gare routière 2 de Phuket → gare routière de Krabi 11:30, 33,48 $ */
 (function(){var d=DAYS[8],hot=d.pts[3],wat=d.pts[4];
  var t2=ptx('Phuket · gare routière 2 · bus 11:30',[7.9296,98.3778],'x','11:00','Bus réservé à 11:30 (gare routière 2, celle des longues distances). Position approximative.',{ap:1,rv:1});
  var kb=ptx('Krabi · gare routière',[8.1005,98.9295],'x','≈ 15:15','Arrivée ≈ 3 h 45 plus tard (durée à confirmer sur le billet). Position approximative.',{ap:1,rv:1});
  hot.t='≈ 15:45';wat.t='≈ 17:00';
  d.pts=[d.pts[0],d.pts[1],t2,kb,hot,wat];
  d.legs=[{a:0,b:1,m:'grab',nm:'Grab / tuk-tuk',dur:'10 min',c:[100,'THB']},
   {a:1,b:2,m:'grab',nm:'Grab vieille ville → gare routière 2',dur:'20 min',c:[150,'THB'],w:'Estimation non sourcée.'},
   {a:2,b:3,m:'bus',nm:'Bus Phuket → Krabi (11:30)',dur:'≈ 3 h 45',c:[33.48,A],rv:1,w:'Payé 33,48 $.',opt:'LP1',p:[[7.9296,98.3778],[8.0300,98.3300],[8.1900,98.2950],[8.2330,98.3250],[8.3300,98.3700],[8.4509,98.5298],[8.4240,98.6750],[8.3836,98.7595],[8.2300,98.8600],[8.1005,98.9295]]},
   {a:3,b:4,m:'grab',nm:'Grab / taxi gare routière → hôtel',dur:'15 min',c:[150,'THB'],w:'Estimation non sourcée.'},
   {a:4,b:5,m:'walk',nm:'À pied / songthaew',dur:'15 min',c:[0,'THB']}];
  d.tips=['Départ du bus à 11:30 : être à la gare routière à 11:00.'];
  d.book=['Billet de bus Phuket → Krabi 11:30 (réservé)'];
  d.alerts=(d.alerts||[]).concat(['Le musée Thai Hua (fermé le lundi) est retiré ; la matinée reste dans la vieille ville.']);
 })();
 /* J11 (13 janv.) : van Krabi → Khao Sok 10:30, 30,05 $ (transfert hôtel inclus) */
 (function(){var d=DAYS[10],h0=d.pts[0],kh=d.pts[1],pk=d.pts[2];
  h0.t='9:45';
  var st=ptx('Krabi · station de vans · départ 10:30',[8.0900,98.9070],'x','10:15','Van réservé à 10:30 avec transfert jusqu’à l’hôtel (station de vans de Khao Sok → hôtel). Position approximative.',{ap:1,rv:1});
  kh.t='≈ 13:30';pk.t='15:00';
  d.pts=[h0,st,kh,pk,d.pts[3]];
  d.legs=[{a:0,b:1,m:'grab',nm:'Grab / tuk-tuk hôtel → station de vans',dur:'10 min',c:[100,'THB'],w:'Estimation non sourcée.'},
   {a:1,b:2,m:'van',nm:'Van Krabi → Khao Sok + transfert hôtel (10:30)',dur:'2 h 30-3 h',c:[30.05,A],rv:1,w:'Payé 30,05 $.',p:[[8.09,98.907],[8.36,98.9],[8.64,98.87],[8.863,98.807],[8.91,98.65],[8.912,98.534]]}];
  d.alerts=['Van réservé à 10:30, hôtel de Khao Sok desservi directement.'];
  d.tips=['Le village et le quai du lac sont distants d’environ une heure.'];
 })();
 /* J17 (19 janv.) : navette Diamond Bangkok → aéroport 12:00, 27,67 $ */
 DAYS[16].pts[0].t='12:00';DAYS[16].pts[1].t='≈ 12:50';
 rvLeg(16,0,{nm:'Navette hôtel → DMK (12:00)',c:[27.67,A],w:'Payé 27,67 $.'});
 /* J21 (23 janv.) : Giant Ibis Siem Reap → Phnom Penh 8:45, 52,43 $ */
 (function(){var d=DAYS[20];d.pts[0].t='7:45';d.pts[1].nm='Siem Reap · Giant Ibis · départ 8:45';d.pts[1].t='8:30';d.pts[1].rv=1;d.pts[2].t='≈ 14:45';d.pts[3].t='≈ 15:15';d.pts[4].t='15:45';
  rvLeg(20,1,{nm:'Bus Giant Ibis Siem Reap → Phnom Penh (8:45)',c:[52.43,A],w:'Payé 52,43 $.'})})();
 /* J24 (26 janv.) / J26 (28 janv.) : Giant Ibis PP → Kampot 8:00 / retour 13:30, 75,48 $ A/R */
 DAYS[23].pts[1].nm='Phnom Penh · Giant Ibis · départ 8:00';DAYS[23].pts[1].rv=1;
 rvLeg(23,1,{nm:'Bus Giant Ibis Phnom Penh → Kampot (8:00)',c:[37.74,A],w:'75,48 $ payés pour l’aller-retour (moitié ici).'});
 (function(){var d=DAYS[25];d.pts[0].t='8:30';d.pts[1].t='9:30';d.pts[2].nm='Kampot · Giant Ibis · départ 13:30';d.pts[2].t='13:15';d.pts[2].rv=1;d.pts[3].t='≈ 17:15';d.pts[4].t='18:30';d.pts[5].t='20:00';
  rvLeg(25,2,{nm:'Bus Giant Ibis Kampot → Phnom Penh (13:30)',c:[37.74,A],w:'75,48 $ payés pour l’aller-retour (moitié ici).'});
  d.marg[0].rows[0]=['Bus Kampot → Phnom Penh','13:30 (réservé), arrivée ≈ 17:15'];d.marg[0].rows[1]=['Autres départs','non nécessaires : billet déjà pris'];d.marg[0].rows[2]=['Dernier bus acceptable','≈ 16:00 si le billet était à refaire'];
  d.marg[0].note='Le billet de 13:30 vous laisse la soirée à Phnom Penh avant le vol de 7:20 du 29.'})();
 DAYS[23].book=['Billets Giant Ibis aller-retour Phnom Penh ↔ Kampot (réservés)'];DAYS[25].book=['Taxi hôtel → aéroport Techo (réservé, voir J27)'];
 /* J27 (29 janv.) : taxi Lift Stay Sweet → aéroport, 23,01 $ */
 (function(){var d=DAYS[26];d.pts[0].nm='Hôtel · Lift Stay Sweet';d.pts[0].d='Taxi réservé : écrire sur WhatsApp au +855 12 292 221 pour confirmer 2 jours avant (le 27 janv.).';
  rvLeg(26,0,{nm:'Taxi hôtel → Techo (réservé, 4:15)',c:[23.01,A],w:'Payé 23,01 $ (lu « 29,01 » sur le carnet : le total 343,64 $ confirme 23,01). WhatsApp +855 12 292 221.'});
  d.alerts=(d.alerts||[]).concat(['Confirmer le taxi sur WhatsApp (+855 12 292 221) le 27 janv.'])})();
 /* BOOK : billets de transport */
 function setB(id,t,st,w,day){for(var i=0;i<BOOK.length;i++)if(BOOK[i][0]===id){BOOK[i]=[id,t,st,w,null,day];return}BOOK.push([id,t,st,w,null,day])}
 setB('b6','🚌 RÉSERVÉ · Bus TBS → Tanah Rata (5 janv., 8:15)','FAIT','Payé 37,38 $',3);
 setB('b5a','🚌 RÉSERVÉ · Bus Tanah Rata → Ipoh Amanjaya (7 janv., 8:30)','FAIT','Payé 18,42 $',5);
 setB('b5','🚌 RÉSERVÉ · Bus Ipoh Amanjaya → Butterworth (8 janv., 9:15)','FAIT','Payé 21,54 $',6);
 setB('n1',"🚕 RÉSERVÉ · Navette "+PEN+" → aéroport de Penang (10 janv., 11:00)",'FAIT','Payé 24,18 $',8);
 setB('b7b','🚌 RÉSERVÉ · Bus gare routière 2 de Phuket → gare routière de Krabi (11 janv., 11:30)','FAIT','Payé 33,48 $',9);
 setB('b16','🚐 RÉSERVÉ · Van Krabi → Khao Sok avec transfert hôtel (13 janv., 10:30)','FAIT','Payé 30,05 $',11);
 setB('n2','🚐 Navette hôtel Khao Sok → aéroport de Surat Thani (15 janv.), via l’hôtel','À VÉRIFIER','Prix non noté : confirmer avec l’hôtel',13);
 setB('n3','🚕 RÉSERVÉ · Navette Diamond Bangkok → aéroport DMK (19 janv., 12:00)','FAIT','Payé 27,67 $',17);
 setB('b20','🚌 RÉSERVÉ · Giant Ibis Siem Reap → Phnom Penh (23 janv., 8:45)','FAIT','Payé 52,43 $',21);
 setB('b21','🚌 RÉSERVÉ · Giant Ibis Phnom Penh → Kampot (26 janv., 8:00) et retour (28 janv., 13:30)','FAIT','Payé 75,48 $ aller-retour',24);
 setB('b23','🚕 RÉSERVÉ · Taxi Lift Stay Sweet → aéroport Techo (29 janv., 4:15)','FAIT','Payé 23,01 $ · WhatsApp +855 12 292 221 · confirmer le 27 janv. · total transports 343,64 $',26);
 for(var i=BOOK.length-1;i>=0;i--)if(BOOK[i][0]==='b22')BOOK.splice(i,1);
 /* nom de l'hôtel de Penang d'après le nouveau carnet, et dernier hôtel de Phnom Penh */
 function walk(o){if(!o||typeof o!=='object')return;for(var k in o){var v=o[k];if(typeof v==='string'){o[k]=v.replace(/Lé S Inn \(nom d’après vos notes manuscrites\)/g,PEN).replace(/Lé S Inn/g,PEN).replace(/Hébergement de Phnom Penh \(nom non noté\)/g,'Lift Stay Sweet')}else walk(v)}}
 walk(DAYS);walk(BOOK);
})();
