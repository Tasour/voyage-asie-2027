import re
def r(f): return open(f,encoding='utf8').read()
tpl=r('tpl.html')
m={'@@LCSS@@':r('node_modules/leaflet/dist/leaflet.css'),'@@CSS@@':r('app.css'),'@@LJS@@':r('node_modules/leaflet/dist/leaflet.js'),'@@BASE@@':r('base.json'),'@@LIB@@':r('lib.json'),'@@BORDER@@':r('border_th_kh.json'),'@@B50@@':r('buf50.json'),'@@B20@@':r('buf20.json'),'@@DATA@@':'\n'.join(r(f) for f in ['d_common.js','d_my.js','d_th.js','d_kh.js','d_extra.js','d_final.js','d_post.js','d_audit.js','d_j1.js','d_j2.js','d_j3_j27.js','d_libprog.js','d_legroutes.js','d_envies.js','d_wpcontent_auto.js','d_wpcontent.js','d_wpcontent_parts.js','d_wpquality.js','d_activites.js']),'@@NE@@':r('ne.json'),'@@SNAP@@':r('snap.json'),'@@APP@@':r('app.js')}
out=tpl
for k,v in m.items(): out=v.join(out.split(k))
open('../voyage.html','w',encoding='utf8').write(out);print(len(out)//1024,'KB')
