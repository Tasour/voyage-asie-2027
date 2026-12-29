from playwright.sync_api import sync_playwright
P='/home/claude/w/'
html=open(P+'voyage.html',encoding='utf8').read().replace('&','&amp;').replace('"','&quot;')
host='<iframe id=f sandbox="allow-scripts allow-popups allow-forms" style="width:100vw;height:100vh;border:0" srcdoc="'+html+'"></iframe>'
open(P+'host.html','w',encoding='utf8').write('<body style="margin:0">'+host)
with sync_playwright() as p:
    b=p.chromium.launch()
    for scheme in ['dark','light']:
        c=b.new_context(viewport={'width':1300,'height':800},color_scheme=scheme);pg=c.new_page();errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
        pg.goto('file://'+P+'host.html');pg.wait_for_timeout(3000)
        pg.screenshot(path=P+f'u_{scheme}.png');print(scheme,[e[:150] for e in errs])
    b.close()
