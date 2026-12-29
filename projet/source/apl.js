global.window={};const fs=require('fs');
const M='MYR',T='THB',U='USD';
for(const f of ['d_common.js','d_my.js','d_th.js','d_kh.js']){let s=fs.readFileSync(f,'utf8').replace(/^const M=.*$/m,'');try{eval(s.replace(/\bconst\b/g,'var'))}catch(e){console.log(f,e.message)}}
