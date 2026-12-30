/* Carnet d'envies : liste fournie par Vincent, confrontée aux 27 jours.
   s = ok (déjà au programme), add (à ajouter), choice (alternative/choix), out (hors créneau) */
(function(){
var E=[], C={kl:'Kuala Lumpur',cameron:'Cameron Highlands',ipoh:'Ipoh',penang:'Penang',phuket:'Phuket',krabi:'Krabi',khaosok:'Khao Sok',bangkok:'Bangkok',siemreap:'Siem Reap',phnompenh:'Phnom Penh',kampot:'Kampot · Kep'};
function A(c,d,s,names,x){ [].concat(names).forEach(function(n){E.push({c:c,n:n,d:d,s:s,x:x||'',k:C[c]||c})}) }

/* Kuala Lumpur */
A('kl',1,'ok',['Petronas Towers / Patronas Towers','KLCC Park'],'Coucher de soleil et tours illuminées J1 19h25');
A('kl',1,'add',['Pavilion Mall'],'Intégré à la balade Bukit Bintang J1 17h15–18h00');
A('kl',1,'add',['Saloma Link Bridge'],'Option J1 20h40–21h05 après Petronas, avant retour hôtel');
A('kl',1,'add',['The Zhongshan Building'],'J1 16h30–17h15 ; vérifier ouvert le dimanche (boutiques souvent fermées lundi)');
A('kl',1,'choice',['Kampung Baru'],'Alternative soirée J1 : dîner/balade à la place de Bukit Bintang/Jalan Alor');
A('kl',1,'choice',['Bamboo Hills'],'Dîner alternatif J1/J2');
A('kl',1,'choice',['Da Bao'],'Restaurant, alternative dîner J1/J2');
A('kl',1,'choice',['Din by Din Tai Fung'],'Pavilion KL, alternative dîner J1');
A('kl',1,'choice',['The Linc KL'],'Centre commercial, alternative si vous restez vers KLCC');
A('kl',1,'choice',['Helipad Skybar'],'Nightcap après Petronas ou un autre soir');
A('kl',1,'choice',['House of Wheat Cafe','Cookiecrumbs','Jamboo Concept Store'],'Pauses café/dessert optionnelles J1/J2');
A('kl',1,'out',['Sunway Lagoon parc aquatique','Skyline Luge Kuala Lumpur (Mario Kart)'],'Demi-journée/journée loin du centre : hors créneau');
A('kl',2,'ok',['Petaling Street','Chinatown','Batu Caves','Dataran Merdeka / Place de l’indépendance','Merdeka Square','Bangunan Sultan Abdul Samad','Masjid Jamek','Sri Mahamariamman Temple','Central Market'],'Programme J2');
A('kl',2,'ok',['Jalan Alor Food Street','Bukit Bintang'],'Programme J1 (même liste KL)');
A('kl',2,'add',['Kwai Chai Hong'],'J2 13h45–14h00, quartier Petaling Street');
A('kl',2,'add',['REXKL (librairie)'],'J2 14h00–14h20, à côté de Petaling Street');
A('kl',2,'add',['Guan Di Temple'],'J2 12h20–12h35, Jalan Tun H S Lee');
A('kl',2,'add',['Kasturi Walk'],'J2, collé à Central Market');
A('kl',2,'add',['River of Life'],'J2 11h30–11h50, juste après Masjid Jamek');
A('kl',2,'choice',['Thean Hou Temple'],'Pause active J2 15h15–16h45 — choisir Thean Hou OU Masjid Negara + Perdana Botanical Garden');
A('kl',2,'choice',['Mosquée Nationale Masjid Negara','Perdana Botanical Garden'],'Pause active J2 15h15–16h45 (ou Thean Hou Temple)');
A('kl',2,'choice',['Taman Tugu'],'Alternative matinée à Batu Caves, ou ajout si matin libre');
A('kl',2,'choice',['Masjid Putra (mosquée rose)','Masjid Wilayah','Secret Garden Putrajaya'],'Putrajaya : 30–40 min, demi-journée alternative');
A('kl',2,'choice',['Chin Swee Caves Temple'],'Genting : 1 h, demi-journée alternative');
A('kl',2,'out',['Masjid Putra — sortie Putrajaya (doublon)'],'Doublon de la ligne Masjid Putra ci-dessus');

/* Cameron Highlands */
A('cameron',4,'ok',['Mossy Forest','BOH TEA Plantation (Boh Sungai Palas)','Butterfly Farm','EE Feng Gu Bee Farm'],'Tour J4 : Mossy Forest 09h00, BOH 10h45, ferme papillons/abeilles 12h30');
A('cameron',3,'choice',['Trails 10 & 6'],'Alternative à la balade thé J3 15h30 (1–2 h, vérifier météo)');
A('cameron',4,'add',['Flora Park','The Sheep Sanctuary'],'J4 après-midi 14h30–16h30, cluster Kea Farm');
A('cameron',4,'add',['Lavender Garden','Strawberry Farm','Dream View Garden','Cactus Point'],'Cluster Kea Farm : choisir 2–3 arrêts au total avec Flora Park/Sheep Sanctuary');
A('cameron',4,'choice',['Centrum Night Market'],'Soirée J4 (vérifier jour d’ouverture)');
A('cameron',4,'choice',['Cameron Valley Tea'],'Alternative à BOH Sungai Palas');
A('cameron',4,'choice',['Lata Skandar'],'Cascade : trajet voiture, demi-journée');

/* Ipoh */
A('ipoh',5,'ok',['Ipoh Old Town','Heritage Trail','Mural Art Trail','Ipoh White Coffee','Concubine Lane','Sam Poh Tong','Kek Lok Tong / Gua Kek Look Tong','Perak Tong'],'Programme J5');
A('ipoh',5,'add',['Kong Heng Square artisan market (Kong Penh Square)','BOOKXCESS'],'J5 12h15–13h15 autour de Concubine Lane (vérifier ouverture)');
A('ipoh',5,'add',['Kinta Riverwalk'],'J5 20h00 après le dîner');
A('ipoh',5,'add',['Nam Thean Tong','Ling Sen Tong'],'J5 13h45–14h45 autour de Sam Poh Tong (2 arrêts rapides)');
A('ipoh',5,'choice',['Gunung Lang Recreational Park','Tasik Cermin 2 (excursion)'],'Remplacent Perak Tong selon l’envie (choisir un seul)');
A('ipoh',5,'choice',['Canning Dim Sum'],'Déjeuner alternatif J5 (vérifier horaires)');
A('ipoh',5,'choice',['Kin Loong Valley','Qing Xin Ling Leisure'],'Demi-journée alternative aux grottes');
A('ipoh',5,'ok',['Gunung Lang Recreational ParkSam Poh Tong Temple (doublon)'],'Doublon de Gunung Lang + Sam Poh Tong, déjà traités ci-dessus');

/* Penang */
A('penang',6,'ok',['George Town','Chew Jetties / Clan Jetties','Street Art'],'Programme J6/J7/J8');
A('penang',7,'ok',['Penang Peranakan Mansion','Kek Lok Si Temple','Tram ride up Penang Hill (funiculaire)','Khoo Kongsi'],'Programme J7');
A('penang',7,'add',['The Habitat','Curtis Crest Walk'],'Allonger Penang Hill 08h00–09h30 (billet séparé, The Habitat inclut Curtis Crest)');
A('penang',7,'add',['Floating Temple (Wat Chayamangkalaram)'],'J7 11h50–12h15 en redescendant de Kek Lok Si');
A('penang',6,'add',['Queen Street'],'Dans la balade street art J6/J8');
A('penang',6,'add',['Hin Bus Depot'],'J6 15h30–16h30 si ouvert');
A('penang',6,'choice',['Komtar Tower','Top Tower'],'Rainbow Skywalk : à la place du coucher de soleil aux Clan Jetties ou en début de soirée');
A('penang',6,'choice',['Gurney Drive'],'Dîner hawker alternatif J6/J7');
A('penang',6,'choice',['Tropical Spice Garden','Kampung Agong','Balik Pulau Paddy Field','Monkey Beach','Batu Feringgi Beach'],'Sorties nature/plage demi-journée : en choisir une seule à la place de Penang Hill/Kek Lok Si');
A('penang',6,'choice',['TeddyVille Museum','Fotopause'],'Options pluie / photos');
A('penang',6,'out',['Tropical Spice Garden — doublon'],'Doublon déjà listé');

/* Phuket */
A('phuket',8,'ok',['Phuket Old Town','Thalang Road','Soi Romanee','Old Town market (marché du dimanche)'],'Vieille ville J8 18h30, marché du dimanche Thalang Road');
A('phuket',8,'add',['Dibuk Road','Cat Mongkol Nimit','Yellow Clock Tower','Yelloow Phuket','Hey Mango'],'Balade vieille ville J8/J9');
A('phuket',8,'choice',['Cafe viewpoint'],'Pause café selon localisation');
A('phuket',8,'out',['Giant Budha','Elephant Sanctuary','Ma doo bua','Don Phi phi viewpoint','Karon/Kata beaches','Promthep Cape'],'Loin de Phuket Town ou excursions mer : pas de temps avec l’arrivée J8 et le bus J9 à 11h30');

/* Krabi */
A('krabi',10,'ok',['Railay Beach','Tiger Cave Temple','Ao Nang Beach'],'Programme J10');
A('krabi',10,'add',['Ao Nang Monkey Trail'],'J10 13h00–13h40 avant le taxi vers Tiger Cave');
A('krabi',10,'choice',['Phi Phi Island'],'Journée complète : remplace Railay + Tiger Cave le J10');
A('krabi',10,'choice',['Ao Nang Beach + fire show','Ao Nang Landmark'],'Soirée à la place de Tiger Cave (ou Tiger Cave plus tôt puis retour Ao Nang)');
A('krabi',10,'choice',['Emerald Pool','Khaotong Hill View','Bioluminescent Beach','Mountain Buddha Temple','Din Daeng Doi'],'Alternatives demi-journée/soirée : en choisir une seule ; bioluminescent = sortie nocturne avant le van de 10h30');

/* Khao Sok */
A('khaosok',12,'ok',['Lac Cheow Lan'],'Excursion journée J12');
A('khaosok',11,'ok',['Night jungle safari'],'J11 19h00');
A('khaosok',11,'add',['Khlong Sok Trail','Khao Sok National Park guide'],'J11 15h30 : remplacer le sentier court par Khlong Sok Trail avec guide local');
A('khaosok',11,'choice',['Coral Cave'],'À demander à l’agence du lac (parfois incluse dans l’excursion Cheow Lan)');
A('khaosok',11,'choice',['Kri Sorn Viewpoint'],'Trek 1–2 h à la place du sentier court J11');
A('khaosok',11,'choice',['Ta Khun Cave'],'Demi-journée extérieure, hors créneau');

/* Bangkok */
A('bangkok',14,'ok',['Grand Palace','Wat Pho','Wat Arun','Chinatown'],'Programme J14');
A('bangkok',15,'ok',['Maeklong railway market'],'Programme J15');
A('bangkok',13,'add',['Khao San road'],'J13 20h00–21h00 après le dîner (15 min à pied de Samsen)');
A('bangkok',14,'add',['Temple du dragon (Wat Mangkon)'],'J14 18h30–19h00 avant Yaowarat');
A('bangkok',14,'add',['Talat Noi'],'J14 17h45–18h30 entre Wat Arun et Chinatown');
A('bangkok',14,'add',['Klongs'],'Option longue traîne 14h00–15h30 entre Tha Tien et Wat Arun');
A('bangkok',15,'choice',['Damnoen Saduak floating market'],'Tour organisé Damnoen + Maeklong + Amphawa à la place du trajet train DIY');
A('bangkok',14,'choice',['Box Thai (Rajadamnern Stadium)'],'Soirée Muay Thai 19h00 à la place du dîner Yaowarat');
A('bangkok',14,'choice',['Iconsiam mall'],'Dîner à Iconsiam à la place de Yaowarat');
A('bangkok',14,'choice',['Hangover Skybar','Capybara Café','Lumpini Park','Benjakiti Park'],'Options soirée/pause : en choisir une ; parcs éloignés');
A('bangkok',14,'choice',['Marché Chatuchak'],'Ouvert sam–dim seulement ; J14 samedi mais déjà complet');
A('bangkok',16,'ok',['Ayutthaya : Wat Mahathat','Ayutthaya : Wat Ratchaburana','Ayutthaya : Wat Chaiwatthanaram'],'Programme J16');
A('bangkok',16,'add',['Ayutthaya : Wat Phra Si Sanphet'],'J16 11h30–12h00 entre Mahathat et Ratchaburana');
A('bangkok',16,'add',['Ayutthaya : Wat Yai Chai Mongkhon'],'J16 14h00–14h45 en option après le déjeuner');
A('bangkok',16,'choice',['Ayutthaya : Bang Pa In Royal Palace'],'Détour 30 min au nord : alternative');
A('bangkok',16,'out',['Ayutthaya : Chao Sam Phraya National Museum'],'Fermé lundi/mardi ; J16 est un lundi');
A('bangkok',16,'choice',['Ayutthaya : floating market'],'Option déjeuner, vérifier ouverture');

/* Siem Reap */
A('siemreap',18,'ok',['Angkor Wat (liste : Angkor Cat)','Bayon Temple','Ta Prohm Temple','Angkor Thom'],'Programme J18');
A('siemreap',20,'ok',['Banteay Srei Temple'],'Programme J20 08h00');
A('siemreap',19,'ok',['Preah Khan Temple'],'Programme J19 07h30');
A('siemreap',18,'add',['Angkor National Museum','APOPO Visitor Centre'],'J18 après-midi 15h00–16h30 : faire les deux ou choisir selon la fatigue');
A('siemreap',17,'add',['Pub / Old Market','Angkor Night Market'],'J17 soir après l’hôtel (ou J18/J19 soir)');
A('siemreap',18,'add',['Siem Reap Art Center Night','Cambodia Market (Made in Cambodia)'],'Soirées J18/J19');
A('siemreap',20,'add',['Wat Thmey'],'J20 16h00–16h45 au retour des temples');
A('siemreap',20,'choice',['Killing Fields Museum'],'Avec Wat Thmey, J20 fin d’après-midi');
A('siemreap',20,'choice',['Lotus Silk Farm'],'J20 16h00–17h00, alternative à Wat Thmey');
A('siemreap',20,'choice',['Kampong Phluk floating village'],'Demi-journée Tonlé Sap : remplace plutôt la journée J20 sites éloignés');
A('siemreap',20,'choice',['Phnom Kulen NP'],'Demi-journée/journée : alternative à J20 sites éloignés');
A('siemreap',18,'choice',['Kun Khmer class'],'Fin d’après-midi J18/J19, réservation nécessaire');
A('siemreap',20,'out',['Kampong Phluk (doublon)'],'Doublon de Kampong Phluk floating village');

/* Phnom Penh */
A('phnompenh',21,'ok',['Palais royal / Silver Pagoda'],'J21 15h45 : Palais royal + Pagode d’argent');
A('phnompenh',23,'ok',['Wat Phnom','National Museum'],'Programme J23');
A('phnompenh',22,'ok',['Killing Fields (Choeung Ek Genocidal Center)','Central Market','Phase Thom Thmey (Phsar Thom Thmey)'],'Programme J22');
A('phnompenh',21,'add',['Koh Pich','Mékong / Tonle Chaktomuk'],'Balade quais Sisowath J21/J23 ; croisière Mékong en option');
A('phnompenh',22,'add',['Bassac Lane'],'Verre/dîner J22 soir');
A('phnompenh',22,'choice',['Norea Island'],'Demi-journée : remplace la pause de J22');
A('phnompenh',23,'choice',['Silk Island'],'Demi-journée : alternative à l’après-midi J23');

/* Kampot & Kep */
A('kampot',24,'ok',['Kampot Town','Kampot Riverside'],'Promenade rivière J24 17h00');
A('kampot',25,'ok',['La Plantation','Kep crab market','Parc national de Kep'],'Programme J25');
A('kampot',26,'ok',['Phnom Chhngok cave'],'Programme J26 09h30');
A('kampot',24,'add',['Teuk Chhou (Teck Chhou)','Salt fields','Seahorse statue','Kampot Durian','Kampot Market'],'J24 après-midi 15h00–16h15 ou sur la balade rivière (selon saison)');
A('kampot',25,'add',['Butterfly Garden Kep'],'J25 13h30–14h15 en option avant le parc national');
A('kampot',26,'add',['Samaki Market'],'J26 07h30–08h15 avant le départ pour Phnom Chhngok');
A('kampot',25,'choice',['Bokor mountain / Parc national de Bokor','Popokvil waterfall'],'Demi-journée : remplace Kep ou La Plantation (Popokvil inclus dans Bokor)');
A('kampot',25,'choice',['Sothy’s Pepper Farm Kep'],'Alternative à La Plantation (ne pas faire les deux)');
A('kampot',25,'choice',['Koh Tonsay (Rabbit Island)'],'Demi-journée bateau au départ de Kep : remplace Kep parc/plage');
A('kampot',25,'choice',['Grotte aquatique de Kampong Trach'],'Demi-journée lointaine');
A('kampot',24,'choice',['Brateak Krola Lake','Lep Zep Cafe','Kampot Tralach','Chhouk'],'Options secondaires selon le temps');

window.ENVIES=E;window.ENVIES_CITIES=C;
})();
