import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE=path.dirname(fileURLToPath(import.meta.url));
const SRC=path.resolve(HERE,'..','source');
/* Données extraites de la liste GetYourGuide fournie le 31 déc. 2026 (2 adultes, 3–28 janv. 2027). */
const R=[
['Cameron Highlands','Cameron Highlands : demi-journée en Land Rover dans la forêt de Mossy Forest',4,23,4.6,319,true,'',10,'option'],
['Cameron Highlands','Hauts plateaux de Cameron : forêt de mousse, plantation de thé et excursion en 4x4',4,23,4.6,74,true,'',11,'option'],
['Cameron Highlands','De Ipoh aux Cameron Highlands : visite privée d’une journée dans la région des plantations de thé',11,160,0,0,true,'Nouvelle activité',9,'option'],
['Cameron Highlands','Visite d’une journée des hauts plateaux de Cameron',8,40,4.4,19,true,'',8,'option'],
['Cameron Highlands','Hauts plateaux de Cameron : journée d’exploration en Land Rover',7,39,4.2,56,true,'',7,'option'],
['Penang','Visite culinaire Penang Plates avec plus de 15 dégustations',4,86,4.9,1209,false,'Petit groupe',14,'à réserver'],
['Penang','Visite culinaire de Good Morning Penang avec plus de 15 dégustations',4,86,5,258,false,'Petit groupe',14,'à réserver'],
['Penang','George Town, Penang : cyclisme dans la campagne malaise',4.5,51,4.8,465,false,'',12,'à réserver'],
['Penang','Penang : vues depuis les hauteurs, Kek Lok Si et dégustation de laksa local',6,122,4.9,368,true,'',11,'option'],
['Penang','Excursion privée de 4 heures avec billet pour le funiculaire de Penang Hill',4,77,4.1,47,true,'Groupe privé',7,'option'],
['Penang','Depuis Penang : visite de l’île Orang Utan avec sortie en bateau',2,108,4.7,35,true,'',8,'option'],
['Kuala Lumpur','Kuala Lumpur : billet d’entrée pour la Sky Xperience des tours jumelles Petronas',2,22,4.6,420,false,'',12,'option'],
['Kuala Lumpur','Kuala Lumpur : visite culinaire street food au sambal avec plus de 15 dégustations',4,78,4.9,2289,false,'Petit groupe',13,'à réserver'],
['Kuala Lumpur','Kuala Lumpur : grande visite guidée d’une journée avec 25 attractions',10,37,4.7,1492,false,'',9,'option'],
['Kuala Lumpur','Kuala Lumpur : grottes de Batu, grottes de Ramayana et chutes de Kanching',5,37,4.5,1395,true,'',10,'option'],
['Kuala Lumpur','Kuala Lumpur : lucioles, larmes bleues, aigles et fruits de mer',6,62,4.3,957,true,'',7,'option'],
['Kuala Lumpur','Genting Highlands : billet de téléphérique aller-retour',3,18,0,0,false,'Nouvelle activité',7,'option'],
['Kuala Lumpur','Depuis Kuala Lumpur : visite historique de Malacca avec option déjeuner',10,57,4.4,4326,true,'',7,'option'],
['Kuala Lumpur','Depuis Kuala Lumpur : visite d’une journée au parc national de Taman Negara',12,289,4.2,364,true,'Groupe privé',4,'D'],
['Krabi','Krabi : séance de bain pour les éléphants à l’abri des éléphants de Krabi',1.5,68,4.9,2939,true,'',12,'à réserver'],
['Krabi','Depuis Krabi : excursion premium sur 4 îles en bateau à longue queue avec repas',6,56,4.5,7307,true,'',14,'à réserver'],
['Krabi','Krabi : excursion en hors-bord dans les îles Hong avec déjeuner',7,63,4.6,5459,true,'Risque d’afficher complet',15,'à réserver'],
['Krabi','Krabi : visite guidée d’un sanctuaire d’éléphants en liberté',2,100,4.9,330,true,'',12,'option'],
['Krabi','Krabi : visite d’une demi-journée au sanctuaire des éléphants d’Ao Nang',3,114,4.8,2383,true,'',11,'option'],
['Krabi','Au départ de Krabi : Phi Phi Early Bird & 4 îles en hors-bord',9,121,4.9,4120,true,'',15,'à réserver'],
['Krabi','Krabi/Ao Nang : aller d’île en île en bateau à longue queue privé',5,177,4.7,1708,true,'Groupe privé',11,'option',true],
['Krabi','Ao Nang : sortie en bateau à longue queue dans les îles de Koh Hong et snorkeling',7,49,0,0,true,'Nouvelle activité',13,'à réserver'],
['Krabi','Krabi : aventure en quad au point de vue Nature',1.5,59,4.9,29,true,'',7,'option'],
['Krabi','Krabi : aventure d’une demi-journée en kayak à Ao Thalane',4.5,54,4.6,1305,true,'Petit groupe',12,'à réserver'],
['Krabi','Krabi : visite du temple de la grotte du tigre, de la piscine d’émeraude et des sources d’eau chaude',9.25,79,4.8,4706,true,'Risque d’afficher complet',13,'option'],
['Krabi','Krabi : sanctuaire des éléphants (près d’Ao Nang) visite',0.5,33,4.9,1312,true,'',9,'option'],
['Krabi','Krabi : cours de cuisine thaïlandaise traditionnelle avec un chef local',4,66,4.9,912,true,'',13,'à réserver'],
['Krabi','Krabi : visite de l’île Hong en bateau à longue queue avec repas',7,58,4.4,360,true,'',10,'option'],
['Krabi','Krabi : Aventure en kayak dans la forêt de mangroves d’Ao Thalane',4.5,54,4.6,2561,true,'',12,'à réserver'],
['Krabi','Krabi : demi-journée d’initiation à l’escalade à Railay Beach',4,71,4.8,197,true,'',13,'à réserver'],
['Krabi','Krabi : baignade nocturne avec du plancton bioluminescent',4.5,36,4.3,202,true,'',8,'option'],
['Krabi','Krabi : sources chaudes, Emerald Pool et Blue Pool',6,53,4.2,151,true,'',8,'option'],
['Krabi','Excursion dans la jungle de Krabi : source chaude, Emerald Pool et Tiger Cave Temple',8,68,4.7,814,true,'',11,'option'],
['Krabi','Depuis Krabi : Khao Sok, lac Cheow Lan, grotte et kayak (tout compris)',12,168,4.7,244,true,'Coupe-file',10,'option'],
['Krabi','Krabi : cours de cuisine à l’école Thai Charm avec repas',4,72,4.9,465,true,'Petit groupe',12,'option'],
['Phuket','Phuket : Maya, Phi Phi et Bamboo Island avec déjeuner buffet',8,86,4.6,23598,true,'Certifiée GetYourGuide',15,'à réserver'],
['Phuket','Phuket : Le Sanctuaire de la jungle des éléphants : expérience de nourrissage éthique',3,41,4.8,6287,false,'Certifiée GetYourGuide',13,'à réserver'],
['Phuket','Phuket : visite d’une demi-journée du sanctuaire de la jungle des éléphants avec repas',3,127,4.9,2676,true,'Certifiée GetYourGuide',12,'option'],
['Phuket','Phuket : Excursion d’une journée à la plage de Banana Beach Koh Hey en hors-bord',6,100,4.5,113,true,'',8,'option'],
['Phuket','Phuket : Circuit des îles Similan en catamaran à grande vitesse',8,142,4.7,219,true,'Certifiée GetYourGuide',11,'option'],
['Phuket','Phuket : excursion en hors-bord à Racha et aux îles de corail avec déjeuner',7.5,93,4.6,140,true,'',10,'option'],
['Phuket','Phuket : billet d’entrée au Patong Boxing Stadium Muay Thai',2,68,4.7,3191,false,'',10,'option'],
['Phuket','Phuket : croisière en yacht à Phi Phi et aux îles Maiton avec soirée DJ',8,236,4.7,12,true,'',6,'option'],
['Khao Sok','Khao Sok : lac Cheow Lan Lake, radeau en bambou, randonnée, Coral Cave, kayak',9,99,4.8,65,true,'',14,'doublon'],
['Khao Sok','Khao Sok : visite privée en bateau à longue queue au lac Cheow Lan',5,254,4.6,1047,true,'Groupe privé',10,'doublon',true],
['Khao Sok','Khao Sok : excursion d’une journée au barrage de Ratchaprapha, excursion en bateau et déjeuner',8,95,4.4,457,true,'',11,'doublon'],
['Khao Sok','Khao Sok : safari nocturne guidé de 2 h dans la jungle avec prise en charge',2,52,4.2,23,true,'Petit groupe',6,'doublon'],
['Khao Sok','Khao Sok : aventure safari nocturne privée avec transfert à l’hôtel',2.5,68,4.6,385,true,'Option privée',9,'doublon'],
['Khao Sok','Khao Sok : randonnée privée d’une demi-journée pour découvrir les cascades et la faune',4,68,4.6,534,true,'',10,'option'],
['Bangkok','Bangkok : billets pour la boxe muay-thaï au stade Rajadamnern',3.5,45,4.9,18393,false,'Certifiée GetYourGuide',14,'à réserver'],
['Bangkok','Bangkok : expérience du marché flottant et du marché du train',8.5,45,4.9,15613,true,'Petit groupe',13,'option'],
['Bangkok','Bangkok : croisière 5 étoiles de luxe sur le Chao Phraya',2,70,4.8,6327,false,'',11,'option'],
['Bangkok','Depuis Bangkok : visite guidée des temples d’Ayutthaya avec déjeuner',7,68,4.7,13155,true,'Certifiée GetYourGuide',14,'option'],
['Bangkok','Maison-musée Jim Thompson : billet et visite',0.75,11,4.8,176,false,'',9,'option'],
['Bangkok','Bangkok : billet d’entrée officiel pour le musée Dib Bangkok',2,25,4.8,24,false,'Coupe-file',7,'option'],
['Siem Reap','Siem Reap : Angkor Wat : visite en petit groupe au lever ou au coucher du soleil',8.5,23,5,13912,true,'',15,'à réserver'],
['Siem Reap','Siem Reap : visite guidée d’Angkor Wat au lever ou au coucher du soleil',9,21,4.9,3063,true,'',14,'option'],
['Siem Reap','Siem Reap : billets pour le spectacle du cirque cambodgien du Phare',1.5,28,4.8,2455,false,'',14,'à réserver'],
['Siem Reap','Siem Reap : village flottant de Kampong Phluk avec bateau et guide',5,28,5,4900,true,'',14,'option'],
['Siem Reap','Siem Reap : sortie en bateau dans une ferme de soie de lotus et artisanat en option',3.5,28,4.9,1176,false,'',11,'option'],
['Siem Reap','Siem Reap : excursion à la montagne Kulen, à Beng Mealea et au Tonlé Sap',10,83,5,2151,true,'',13,'option'],
['Siem Reap','Banteay Srei, Beng Mealea et massif Phnom Kulen avec pique-nique',10,74,5,279,true,'',13,'option'],
['Siem Reap','Siem Reap : cours de cuisine khmère chez un habitant',3,45,5,1559,true,'Petit groupe',13,'à réserver'],
['Siem Reap','Siem Reap : spectacle de danse Apsara et dîner avec prise en charge à l’hôtel',2,34,4.7,894,true,'',11,'option'],
['Siem Reap','Angkor, une montgolfière étonnante',0.6,270,4.7,149,true,'Coupe-file',4,'D'],
['Phnom Penh','Phnom Penh : les champs de la mort et le musée du génocide de Tuol Sleng',4,30,4.9,4642,true,'',14,'option'],
['Phnom Penh','Phnom Penh : Palais Royal, S21, Killing Fields & More Tour',8,54,4.9,549,true,'Petit groupe',12,'option'],
['Phnom Penh','Phnom Penh : croisière au coucher du soleil avec bières, sodas à volonté et buffet barbecue',1.5,13,4.5,1515,true,'',11,'option'],
['Kampot','Kampot et Kep : visite d’une journée de plus de 10 attractions incontournables',8,36,4.9,371,true,'Petit groupe',14,'à réserver'],
['Kampot','Ferme de poivre de Kampot, La Plantation, marais salants, lac et plus encore',4,25,4.8,445,true,'Petit groupe',13,'à réserver'],
['Kampot','Parc national de Bokor : visite en tuk-tuk avec chauffeur local (5 h)',5,36,5,1,true,'Groupe privé',8,'option'],
['Kampot','Mont Bokor : visite classique ou au coucher du soleil, histoire et nature',5,43,4.7,270,true,'',12,'option'],
['Kampot','Les trésors cachés de Kampot avec Paul : grotte, marais salants et plantation de poivre',6,22,4.8,19,true,'Petit groupe',11,'option'],
['Kampot','Kampot et Kep : visite premium d’une journée de 9 sites incontournables',8,35,4.9,159,true,'Coupe-file',12,'option'],
['Kampot','Visites de découverte de Kep (tuk-tuk privé, demi-journée)',4,77,5,0,true,'Groupe privé',8,'option',true],
['Kuala Lumpur','Kuala Lumpur : Kuala Gandah et Batu Caves (excursion privée)',7,94,4.6,190,true,'Groupe privé',9,'option'],
['Kuala Lumpur','Kuala Lumpur : spectacle gastronomique culturel immersif Xuyan',1.5,130,4.5,20,false,'',7,'option'],
['Kuala Lumpur','Excursions de croisière : visite citadine de Kuala Lumpur lors d’une escale',6,102,4.5,137,true,'',6,'option'],
['Kuala Lumpur','Kuala Selangor : lucioles et larmes bleues',5,87,4.3,340,true,'',7,'option'],
['Krabi','Krabi : visite d’une journée aux îles Hong en bateau à longue queue Premium',7.5,50,4.3,319,true,'',9,'option'],
['Krabi','Krabi : sortie en bateau à longue queue à Hong Island avec point de vue sur le lagon',8,58,4.5,17,true,'',10,'option'],
['Krabi','Krabi : sortie matinale à l’île Hong en bateau à longue queue',7,82,4.6,37,true,'Coupe-file',10,'option'],
['Krabi','Depuis Krabi : îles Hong et Paradise en hors-bord avec repas',7,63,4.6,621,true,'Certifiée GetYourGuide',12,'option'],
['Krabi','Krabi : excursion matinale aux îles Hong',7,113,4.7,80,true,'',11,'option'],
['Krabi','Krabi : visite de l’île de Hong et de Ko Pak Bia avec dîner au coucher du soleil',6.5,86,4.5,704,true,'',11,'option'],
['Krabi','Depuis Krabi : visite matinale de la baie de Maya, de Phi Phi et des 4 îles en hors-bord',9,114,4.7,1080,true,'Certifiée GetYourGuide',13,'option'],
['Krabi','Krabi : visite en hors-bord des îles Phi Phi, Maya et Bamboo',7,72,4.4,4048,true,'Certifiée GetYourGuide',12,'option'],
['Krabi','Krabi : excursion en bateau rapide dans les îles Phi Phi avec déjeuner buffet',7.5,72,4.6,1226,true,'Risque d’afficher complet',12,'option'],
['Krabi','Ao Nang : îles Phi Phi, Maya Bay et Bamboo Island en hors-bord',7,71,4.7,187,true,'Risque d’afficher complet',12,'option'],
['Krabi','Ao Nang : lagon des îles Hong et vue à 360° avec repas',6,53,4.5,43,true,'',10,'option'],
['Krabi','Krabi : excursion privée de luxe sur l’île de Hong',6,291,4.7,90,true,'Groupe privé',9,'option',true],
['Krabi','Krabi : aventure en tyrolienne et expérience de descente en rappel',4,79,5,9,true,'Petit groupe',10,'option'],
['Krabi','Krabi : aventure en enduro tout-terrain pour tous les niveaux',6,173,5,13,true,'Groupe privé',9,'option'],
['Krabi','Krabi : L’aventure en VTT et l’extrême',8,50,4.8,221,true,'',9,'option'],
['Krabi','Krabi : expérience d’équitation relaxante au bord de la mer',1.5,122,4.9,21,true,'Petit groupe',8,'option'],
['Phuket','Phuket : excursion aux îles Phi Phi en catamaran rapide',8.5,191,4.8,994,true,'Originals by GetYourGuide',13,'option'],
['Phuket','Phuket : Phi Phi Sunrise Boat Tour à Bamboo et Khai Island',9,177,4.9,1785,true,'Certifiée GetYourGuide',15,'à réserver'],
['Phuket','Phuket : île de James Bond, pirogue et plancton phosphorescent',8,172,4.9,2026,true,'Originals by GetYourGuide',14,'à réserver'],
['Phuket','Phuket : les 7 merveilles de la baie de Phang Nga, excursion à 6 îles',8,112,4.8,3161,true,'Coupe-file',13,'option'],
['Phuket','Phuket : excursion en yacht premium sur l’île de James Bond et dans la baie de Phang Nga',6.5,152,4.6,1922,true,'Certifiée GetYourGuide',11,'option'],
['Phuket','Phuket : excursion en hors-bord à Coral Island (matinée ou journée de détente)',5.5,58,4.2,67,true,'',7,'option'],
['Phuket','Phuket : tyrolienne Erawan Patong avec vue sur la mer, jusqu’à 700 m',1.5,71,4.7,70,true,'Petit groupe',10,'option'],
['Phuket','Phuket : Paradise Trip ATV Jungle Adventure',2,34,4.8,4188,true,'',10,'option'],
['Phuket','Phuket : Aventure en tyrolienne dans le monde de Hanuman',2,68,4.4,222,true,'Coupe-file',8,'option'],
['Phuket','Phuket : billet d’entrée pour le spectacle Siam Niramit',2,69,4.7,319,false,'',9,'option'],
['Phuket','Phuket : cours de cuisine thaï authentique et visite d’un marché (demi-journée)',4,104,5,142,true,'',11,'option'],
['Phuket','Phuket : plongée sous-marine pour débutants (plongée depuis le rivage à Kata Beach)',2.5,114,4.9,42,false,'Petit groupe',10,'option'],
['Phuket','Phuket : Découvrez la plongée sous-marine sur l’île de Racha Yai',8,213,4.9,261,true,'Prise en charge disponible',11,'option'],
['Phuket','Phuket : Phi Phi en bateau à longue queue privé avec transfert à l’hôtel',7,218,4.6,151,true,'Groupe privé',10,'option',true],
['Phuket','Phuket Elephant Nature Reserve : aventure de 90 minutes avec les éléphants',1.5,54,4.9,964,false,'',12,'option'],
['Bangkok','Billet pour le musée d’Erawan et la ville antique de Bangkok (non-Thaïlandais)',4,18,4.6,219,false,'Coupe-file',8,'option'],
['Siem Reap','Siem Reap : visite d’Angkor Wat avec un guide francophone',8,69,4.9,380,true,'Coupe-file',14,'option'],
['Siem Reap','Siem Reap : Visite privée en tuk-tuk d’Angkor Wat',8.5,32,4.9,3220,true,'Groupe privé',13,'option',true],
['Siem Reap','Siem Reap : Visite de 2 jours à Angkor Wat avec lever et coucher de soleil',16,53,4.9,5562,true,'',13,'option'],
['Siem Reap','Siem Reap : visite d’Angkor Vat journée avec coucher de soleil',9,25,4.9,4167,true,'',13,'option'],
['Siem Reap','Siem Reap : visite d’un village khmer de campagne en quad',1.5,50,4.9,238,true,'',9,'option'],
['Siem Reap','Depuis Siem Reap : cascade de Kulen avec guide, frais d’entrée et déjeuner',9,75,4.9,163,true,'',12,'option'],
['Kampot','Kampot : La Plantation, ferme de poivre, marais salant, lac et grotte',4.5,26,4.8,578,true,'',12,'option']
];
const stop=new Set(['de','du','des','la','le','les','un','une','et','à','au','aux','en','avec','pour','par','sur','dans','visite','excursion','journée','demi-journée','heure','heures','depuis','kuala','lumpur','krabi','phuket','bangkok','siem','reap','penang','cameron','highlands','kampot','penh','siam','thai','thaïlandaise','privé','privée','partagé','groupe','petit']);
function tokens(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').split(/[^a-z0-9]+/).filter(x=>x.length>2&&!stop.has(x))}
let id=0;
const out=R.map(r=>{
 const [city,title,d,p,rte,rw,pick,badge,wow,statut,perGroup]=r; id++;
 const price2=perGroup?p:p*2;
 const bay=rw>0?((rte*rw+4.2*50)/(rw+50)):4.2;
 const quality=Math.max(0,Math.min(15,(bay/5)*15));
 const value=price2<=30?20:price2<=50?18:price2<=80?16:price2<=120?13:price2<=160?10:price2<=220?6:3;
 const fit=Math.max(0,Math.min(25,(statut==='doublon'?15:23)+(pick?2:0)));
 const logistics=(pick?9:7)+(d<=8?1:0);
 const ethics=(/éléphant/i.test(title)?( /bain|sanctuaire|nourrissage|refuge/i.test(title)?9:5):9);
 const pace=d<=4?5:d<=8?4:d<=12?2.5:1;
 const raw=fit+value+quality+wow+logistics+ethics+pace;
 let score=Math.round(Math.max(0,Math.min(100,raw)));
 if(statut==='doublon')score=Math.min(score,61);
 if(statut==='D')score=Math.min(score,48);
 let tier=score>=92?'S':score>=84?'A':score>=74?'B':score>=62?'C':'D';
 return {id:'ggy-'+String(id).padStart(3,'0'),titre:title,ville:city,pays:'',duree_h:d,prix_aud:p,prix_pour_2_aud:price2,par_groupe:!!perGroup,note:rte>0?rte:null,avis:rw,prise_en_charge:pick,badge:badge||'',statut,tier,score,detail:{itineraire:fit,valeur:Math.round(value),qualite:Math.round(quality),wow,logistique:logistics,ethique:ethics,rythme:pace},pourquoi:''};
});
out.forEach(o=>{o.pourquoi=o.statut==='doublon'?'Déjà prévu dans l’itinéraire ou recoupe une réservation existante.':o.tier==='D'?'Rapport valeur/temps faible : à éviter.':o.tier==='S'?'Expérience signature à fort impact, à réserver en priorité.':o.tier==='A'?'Très forte valeur, à réserver si le créneau est libre.':o.tier==='B'?'Bonne option, selon l’envie et le temps disponible.':'Correct mais redondant ou faible valeur.'});
const summary={total:out.length,tiers:{S:0,A:0,B:0,C:0,D:0},statuts:{},villes:{}};out.forEach(o=>{summary.tiers[o.tier]++;summary.statuts[o.statut]=(summary.statuts[o.statut]||0)+1;summary.villes[o.ville]=(summary.villes[o.ville]||0)+1});
fs.writeFileSync(path.join(HERE,'ggy.json'),JSON.stringify({genere:'2026-12-31',source:'Liste GetYourGuide fournie (résultats Asie du Sud-Est, 2 adultes, 3–28 janv. 2027)',activites:out,summary},null,1));
fs.writeFileSync(path.join(HERE,'benchmark.json'),JSON.stringify({summary,par_tier:Object.fromEntries(['S','A','B','C','D'].map(t=>[t,out.filter(o=>o.tier===t).map(o=>({titre:o.titre,ville:o.ville,score:o.score,prix_pour_2_aud:o.prix_pour_2_aud,statut:o.statut}))])),D:out.filter(o=>o.tier==='D')},null,1));
const actDays=[
 {day:18,id:'ggy-062',t:'05:00',role:'Option guidée',slotNote:'À la place du circuit autonome du matin, lever du soleil inclus. 21 A$/pers, 9 h.'},
 {day:20,id:'ggy-064',t:'15:00',role:'Choix',slotNote:'À la place du retour hôtel et du dîner libre : village flottant en bateau, fin vers 20:00. 28 A$/pers, 5 h.'},
 {day:22,id:'ggy-071',t:'08:15',role:'Option guidée',slotNote:'Même créneau que Tuol Sleng + Choeung Ek en autonomie : visite guidée 4 h, 30 A$/pers.'},
 {day:22,id:'ggy-073',t:'17:00',role:'Option soirée',slotNote:'Après le marché central, avant le dîner libre : croisière coucher du soleil 1 h 30, 13 A$/pers.'},
 {day:25,id:'ggy-074',t:'08:00',role:'Choix journée',slotNote:'Alternative journée complète guidée Kampot/Kep (8 h, 36 A$/pers) : remplace le programme J25.'},
 {day:25,id:'ggy-075',t:'08:30',role:'Choix matinée',slotNote:'Ferme de poivre, marais salants, lac et grotte (4 h, 25 A$/pers) : empiète sur Kep 11:30, à choisir.'}
];
fs.writeFileSync(path.join(SRC,'d_activites.js'),'/* Généré par projet/activites/build-activities.mjs */\nwindow.ACTIVITES='+JSON.stringify(out)+';\nwindow.ACTIVITES_SUMMARY='+JSON.stringify(summary)+';\nwindow.ACT_DAY='+JSON.stringify(actDays)+';\n');
console.log(summary);
