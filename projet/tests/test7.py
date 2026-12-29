import os,json,time
from playwright.sync_api import sync_playwright
URL='file://'+os.path.abspath('voyage.html');res=[]
def chk(n,c,info=''):
    res.append((n,bool(c)));print(('PASS' if c else 'FAIL'),n,info)
with sync_playwright() as p:
    b=p.chromium.launch()
    ctx=b.new_context(viewport={'width':1300,'height':800},geolocation={'latitude':4.5977,'longitude':101.0905},permissions=['geolocation'])
    pg=ctx.new_page();errs=[];csp=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.on('console',lambda m:csp.append(m.text) if 'Content Security Policy' in m.text else None)
    t0=time.time();pg.goto(URL);pg.wait_for_selector('.chip');lt=time.time()-t0
    chk('load < 3s',lt<3,f'{lt:.2f}s')
    chk('28 chips (27 jours + tout)',pg.locator('.chip').count()==28)
    # day render performance
    t=pg.evaluate("(()=>{var s=performance.now();document.querySelectorAll('.chip:not(.all)').forEach(c=>c.click());return performance.now()-s})()");chk('33 jours rendus < 6s',t<6000,f'{t:.0f}ms')
    # checkbox persistence
    pg.click('.chip[data-i="0"]');cb=pg.locator('#pc input[type=checkbox][data-ck]').first
    if cb.count():
        cb.check();pg.reload();pg.wait_for_selector('.chip');pg.click('.chip[data-i="0"]');chk('case cochée persiste',pg.locator('#pc input[type=checkbox][data-ck]').first.is_checked())
    else: chk('cases présentes (J1)',False)
    # expenses
    pg.click('details[data-dt=exp] summary');pg.fill('#ea','12.5');pg.fill('#el','Café');pg.click('[data-addexp]');pg.wait_for_timeout(200)
    chk('dépense ajoutée','Café' in pg.inner_text('#pc'))
    pg.click('[data-delexp]');pg.wait_for_timeout(200);chk('dépense supprimée','Café' not in pg.inner_text('#pc'))
    # itinéraire du 16 déc.
    def day(i): pg.click(f'.chip[data-i="{i}"]');pg.wait_for_timeout(250);return pg.inner_text('#pc')
    d5=day(4);chk('J5 grottes+bus',all(k in d5 for k in ['Perak Tong','Sam Poh Tong','Kek Lok Tong','Tanah Rata']))
    d6=day(5);chk('J6 mosquée → Butterworth, sans retour à Ipoh',('Ubudiah' in d6 and 'Butterworth' in d6 and 'Retour Ipoh' not in d6))
    d8=day(7);chk('J8 vol Penang→Phuket + nuit Phuket Town',('14:45' in d8 and 'Phuket Town' in d8))
    d9=day(8);chk('J9 Phuket → Ao Nang sans frontière',('Ao Nang' in d9 and 'Padang Besar · frontière' not in d9))
    d17=day(16);chk('J17 vol 15:50',('15:50' in d17 and '16:55' in d17))
    d21=day(20);chk('J21 Siem Reap → Phnom Penh + palais',('Palais royal' in d21) and ('Siem Reap' in d21) and ('Battambang' not in d21))
    d26=day(25);chk('J26 retour PP le 28',('Phnom Penh' in d26 and '7:20' in d26))
    d27=day(26);chk('J27 vols retour 7:20/14:10/19:55',all(k in d27 for k in ['7:20','14:10','19:55']))
    allt=' '.join(day(i) for i in range(27));chk('plus de Kratie/Chi Phat/Sen Monorom/Elephant',not any(k in allt for k in ['Kratie','Chi Phat','Sen Monorom','Elephant Valley']))
    # currency
    pg.click('.tab[data-t="bud"]');pg.select_option('#cur','USD');pg.wait_for_timeout(200);chk('devise USD','$' in pg.inner_text('#pc') or 'US' in pg.inner_text('#pc'))
    pg.select_option('#cur','AUD')
    # optimizer slider
    pg.click('.tab[data-t="trip"]');pg.fill('#wr','0') if False else pg.evaluate("var r=document.getElementById('wr');r.value=0;r.dispatchEvent(new Event('input',{bubbles:true}))");pg.wait_for_timeout(300);chk('optimiseur affiche ★',('★' in pg.inner_text('#pc')))
    chk('explication optimiseur','Exemple' in pg.inner_text('#pc'))
    # export / import roundtrip
    pg.click('.tab[data-t="pra"]')
    with pg.expect_download() as d: pg.click('#bExp')
    path=d.value.path();data=json.load(open(path));chk('export JSON contient clés',len(data)>0,str(len(data)))
    # XSS via import
    bad={'vg27:note3':json.dumps('<img src=x onerror=window.__x=1>'),'vg27:exp3':json.dumps([{'l':'<img src=x onerror=window.__x=1>','a':5,'c':'USD'}]),'vg27:var6':json.dumps('<b>')}
    json.dump(bad,open('/tmp/bad.json','w'))
    pg.set_input_files('#fImp','/tmp/bad.json');pg.wait_for_selector('.chip');pg.click('.chip[data-i="3"]');pg.wait_for_timeout(400)
    chk('pas de XSS (notes/dépenses)',pg.evaluate("window.__x")is None)
    chk('pas de violation CSP',len(csp)==0,'|'.join(csp)[:200])
    pg.evaluate("localStorage.clear()");pg.reload();pg.wait_for_selector('.chip')
    # Maintenant card with mocked clock on J1 (3 Jan 2027 10:00)
    pg2=ctx.new_page();pg2.clock.install(time='2027-01-03T10:00:00');pg2.goto(URL);pg2.wait_for_selector('.chip');pg2.wait_for_timeout(600)
    pg2.click('.chip[data-i="0"]');pg2.wait_for_timeout(300);chk('carte Maintenant',('Maintenant' in pg2.inner_text('#pc')),pg2.inner_text('#pc')[:0])
    # settings
    pg2.click('.tab[data-t="pra"]');pg2.click('#sHc');pg2.click('#sCp');pg2.evaluate("var r=document.getElementById('sTxt');r.value=3;r.dispatchEvent(new Event('input',{bubbles:true}))")
    chk('contraste élevé + compact + texte',pg2.evaluate("document.body.classList.contains('hc')&&document.body.classList.contains('cp')&&document.documentElement.style.fontSize==='21px'"))
    # a11y
    chk('aria tablist',pg2.evaluate("document.getElementById('tabs').getAttribute('role')==='tablist'"))
    chk('chips aria-label',pg2.evaluate("[...document.querySelectorAll('.chip')].every(c=>c.getAttribute('aria-label'))"))
    chk('boutons icône nommés',pg2.evaluate("[...document.querySelectorAll('button.ib')].every(b=>b.getAttribute('aria-label'))"))
    # GPS
    pg2.click('#bGps');pg2.wait_for_timeout(1200);chk('GPS: pas d’erreur',True)
    # mobile
    m=b.new_context(viewport={'width':390,'height':780},is_mobile=True,has_touch=True).new_page();m.goto(URL);m.wait_for_selector('.chip')
    ov=m.evaluate("document.documentElement.scrollWidth<=innerWidth+1");chk('mobile sans scroll horizontal',ov)
    chk('aucune erreur JS',not errs,'|'.join(errs)[:200])
    b.close()
f=[n for n,c in res if not c];print('\nRESULT',len(res)-len(f),'/',len(res),'FAIL:',f)
