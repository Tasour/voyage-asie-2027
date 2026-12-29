from playwright.sync_api import sync_playwright
P='/home/claude/w/'
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':1300,'height':800},offline=True);pg=c.new_page();errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file://'+P+'voyage.html#j20');pg.wait_for_timeout(1200)
    pg.screenshot(path=P+'t_j20.png')
    pg.click('.chip.all');pg.wait_for_timeout(500);pg.screenshot(path=P+'t_all.png')
    pg.click('.tab[data-t=trip]');pg.wait_for_timeout(300);pg.screenshot(path=P+'t_trip.png')
    pg.click('.tab[data-t=bor]');pg.wait_for_timeout(300);pg.screenshot(path=P+'t_bor.png')
    # all days render check
    for i in range(27):
        pg.evaluate(f"document.querySelectorAll('.chip')[{i+1}].click()")
    print(errs);b.close()
