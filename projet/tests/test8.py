import os,base64,json
from playwright.sync_api import sync_playwright
URL='file://'+os.path.abspath('voyage.html');res=[]
def chk(n,ok,d=''):
    res.append(ok);print('PASS' if ok else 'FAIL',n,d if not ok else '')
PNG=base64.b64decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==')
def wiki(route):
    u=route.request.url
    if 'api.php' in u:
        pages={'1':{'title':'Angkor Wat','thumbnail':{'source':'https://upload.wikimedia.org/x/angkor.png'}},'2':{'title':'Wat Pho','thumbnail':{'source':'https://upload.wikimedia.org/x/pho.png'}},'-1':{'title':'Sam Poh Tong','missing':''}}
        body={'query':{'normalized':[{'from':'Angkor_Wat','to':'Angkor Wat'},{'from':'Wat_Pho','to':'Wat Pho'}],'pages':pages}}
        route.fulfill(status=200,content_type='application/json',headers={'access-control-allow-origin':'*'},body=json.dumps(body))
    else: route.fulfill(status=200,content_type='image/png',headers={'access-control-allow-origin':'*'},body=PNG)
with sync_playwright() as p:
    b=p.chromium.launch()
    ctx=b.new_context(viewport={'width':1300,'height':800},geolocation={'latitude':3.14,'longitude':101.69},permissions=['geolocation'])
    csp=[];errs=[]
    pg=ctx.new_page();pg.on('console',lambda m:csp.append(m.text) if 'Content Security Policy' in m.text else None);pg.on('pageerror',lambda e:errs.append(str(e)))
    ctx.route('**/en.wikipedia.org/**',wiki);ctx.route('**/upload.wikimedia.org/**',wiki)
    pg.goto(URL);pg.wait_for_selector('.chip');pg.wait_for_timeout(600)
    def day(n): pg.click(f'.chip[data-i="{n-1}"]');pg.wait_for_timeout(300)
    def txt(): return pg.inner_text('#pc')
    day(1);t=txt()
    chk('J1 hôtel KL réservé',('Upstairs Downstairs' in t) and ('37 Jalan Kampung Pandan' in t) and ('réservé' in t.lower()))
    day(3);chk('J3 Bricks Cameron',('Bricks Cameron' in txt()) and ('67B' in txt()))
    day(5);chk('J5 Great Hotel Ipoh',('The Great Hotel' in txt()) and ('163A' in txt()))
    day(6);chk('J6 Penang Lorong Soo Hong + marges',('Lorong Soo Hong' in txt()) and ('Marges' in txt()))
    tot=pg.evaluate("DAYS.filter(function(d){return d.sleep&&d.sleep.paid}).length") if False else None
    day(8);t=txt();chk('J8 marges vol 14:45 + départ 11:45',('Marges' in t) and ('11:45' in t) and ('11:00' in t))
    pg.fill('[data-mg]','45');pg.dispatch_event('[data-mg]','input');pg.wait_for_timeout(100)
    chk('curseur marge: épuisée',('épuisée' in pg.inner_text('.mr')) or ('serré' in pg.inner_text('.mr')),pg.inner_text('.mr'))
    pg.fill('[data-mg]','0');pg.dispatch_event('[data-mg]','input');chk('curseur 0 = ✅','✅' in pg.inner_text('.mr'))
    day(13);chk('J13 marges 15:55','15:55' in txt() and 'Marges' in txt())
    day(26);chk('J26 marges bus',('Marges' in txt()) and ('19:00' in txt()))
    day(27);chk('J27 marges escale',('Marges' in txt()) and ('3 h 50' in txt()))
    # réservations
    pg.click('.tab[data-t=res]');pg.wait_for_timeout(200);t=txt();chk('Résa : 4 hôtels',all(x in t for x in ['Upstairs Downstairs','Bricks Cameron','The Great Hotel','Soo Hong']))
    # --- mise à jour du 18 déc. ---
    day(1);t=txt();chk('J1 vol Perth→KL au programme',('Aéroport de Perth' in t) and ('4:40' in t) and ('Parking' in t))
    chk('étiquettes Réservé sur J1 (vol, hôtel, parking)',t.count('Réservé')>=4,str(t.count('Réservé')))
    day(8);chk('J8 hôtel Phuket Rassada réservé',('Rassada' in txt()) and ('Réservé' in txt()))
    day(9);chk('J9 Krabi Town (plus Ao Nang)',('Krabi Town' in txt()) and ('Soi Maharat 6' in txt()))
    day(11);chk('J11 Farmer Family',('Farmer Family' in txt()))
    day(12);t=txt();chk('J12 excursion lac, pas de raft house',('excursion' in t.lower()) and ('Raft house (lac' not in t))
    day(13);chk('J13 Khao Sok→URT 15 kg',('15 kg' in txt()) and ('Surat Thani' in txt()))
    day(15);chk('J15 Diamond Bangkok Apartment',('Diamond Bangkok Apartment' in txt()))
    day(17);chk('J17 Angkor Pisech',('Angkor Pisech' in txt()))
    day(21);chk('J21 Best Central Point',('Best Central Point' in txt()))
    day(22);chk('J22 Tuol Sleng + Choeung Ek',('Tuol Sleng' in txt()) and ('Choeung Ek' in txt()))
    day(24);chk('J24 Magic Sponge',('Magic Sponge' in txt()))
    day(25);chk('J25 Kep',('Kep' in txt()))
    day(26);chk('J26 Dangkao',('Dangkao' in txt()))
    alld=pg.evaluate("JSON.stringify(DAYS.map(function(d){return d.t}))") if False else ''
    pg.click('.tab[data-t=res]');pg.wait_for_timeout(200);t=txt();chk('Résa : 13 hôtels + parking + vols payés',all(x in t for x in ['Samsen Sam Place','Magic Sponge','Farmer Family','Parking Perth','Payé 2 000']))
    pg.click('.tab[data-t=day]')
    chk('aucune mention Battambang dans le programme',pg.evaluate("!DAYS.some(function(d){return d.pts.some(function(p){return p.nm.indexOf('Battambang')>=0})})"))
    # onglet local
    pg.click('.tab[data-t=loc]');pg.wait_for_timeout(300);t=txt()
    chk('Local : hôpitaux',all(x in t for x in ['Pantai Hospital Kuala Lumpur','Gleneagles','Royal Phnom Penh Hospital','Bumrungrad']))
    chk('Local : prises + SIM',('Type G' in t) and ('CelcomDigi' in t))
    chk('Local : écritures thaï/khmer','พระบรมมหาราชวัง' in t and 'អង្គរវត្ត' in t)
    pg.click('[data-sc]');pg.wait_for_timeout(200);chk('overlay écriture locale visible',pg.is_visible('#ov') and len(pg.inner_text('.ovt'))>0)
    pg.click('#ov');chk('overlay se ferme',not pg.is_visible('#ov'))
    # photos (API simulée) : J18 Angkor
    pg.click('.tab[data-t=day]');day(18);pg.wait_for_timeout(1200)
    n=pg.evaluate("document.querySelectorAll('.phl img[src^=blob]').length");chk('photos chargées (API simulée)',n>=1,str(n))
    chk('crédit photo',('Wikipédia' in txt()))
    chk('lien source photo',pg.evaluate("Array.from(document.querySelectorAll('.phl')).some(function(a){return /en.wikipedia.org\\/wiki\\//.test(a.href)})"))
    # cache IDB : 2e chargement, API coupée
    pg2=ctx.new_page();ctx.unroute('**/en.wikipedia.org/**');ctx.route('**/en.wikipedia.org/**',lambda r:r.abort())
    pg2.goto(URL);pg2.wait_for_selector('.chip');pg2.click('.chip[data-i="17"]');pg2.wait_for_timeout(1200)
    chk('photos servies par le cache hors-ligne',pg2.evaluate("document.querySelectorAll('.phl img[src^=blob]').length")>=1)
    # collapsibles
    pg.click('.chip[data-i="0"]');pg.wait_for_timeout(200)
    pg.click('details[data-dt=exp] summary');pg.fill('#ea','5');pg.click('[data-addexp]');pg.wait_for_timeout(200)
    chk('section Dépenses reste ouverte après ajout',pg.evaluate("document.querySelector('details[data-dt=exp]').open"))
    # guide GPS
    pg.click('details[data-dt=gd] summary');pg.click('#gdb');pg.wait_for_timeout(1000)
    t=pg.inner_text('#gdv');chk('guide GPS : distance + cap','km' in t and 'cap' in t,t[:120])
    pg.click('#gdb');chk('guide GPS arrêté',pg.inner_text('#gdb')=='Démarrer')
    # barre prochaine étape (horloge simulée J1 10:00)
    pg3=ctx.new_page();pg3.clock.install(time='2027-01-03T10:30:00');pg3.goto(URL);pg3.wait_for_selector('.chip');pg3.wait_for_timeout(500)
    chk('barre prochaine étape visible',pg3.is_visible('#nx') and 'dans' in pg3.inner_text('#nx'),pg3.inner_text('#nx'))
    chk('pas de violation CSP',len(csp)==0,'|'.join(csp)[:200]);chk('aucune erreur JS',not errs,str(errs)[:200])
    # mobile
    m=b.new_context(viewport={'width':390,'height':780},is_mobile=True,has_touch=True).new_page();m.goto(URL);m.wait_for_selector('.chip')
    chk('mobile sans scroll horizontal',m.evaluate("document.documentElement.scrollWidth<=innerWidth+1"))
    m.click('.chip[data-i="7"]');m.wait_for_timeout(500);m.screenshot(path='shot_mob_j8.png')
    pg.click('.chip[data-i="4"]');pg.wait_for_timeout(400);pg.screenshot(path='shot_pc_j5.png')
    b.close()
print('RESULT',sum(res),'/',len(res))
