import {cpSync,copyFileSync,mkdirSync,readdirSync,readFileSync,rmSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
mkdirSync('dist/vendor',{recursive:true});
// Drop obsolete generated story bundles when upgrading an existing local build.
for(const name of ['aspect-stories','year-moon','combined','contexts','house-stories','interpret','pair-notes','reading','scenes','sign-stories','story','synthesis','houses-en','cusps','aspect-examples','portrait','thread','scopes','turns','ages-text','houses','houses-1','houses-2','houses-3','thresholds','ask','bond','chart-questions','context-questions','couple-calendar','daily-reading','daily-variants','house-cusps','house-links','house-routes','house-stories','master-astro','natal-questions','outer-placements','pair-dynamics','pair-questions','personal-contacts','relationship-houses','relationship-pair','synastry-pro','synastry-synthesis','synastry-transits','synastry-view','year-events-concrete','year-synthesis']){
 rmSync('dist/'+name+'.js',{force:true});
}
cpSync('src','dist',{recursive:true});
const vendor=(from,to)=>cpSync('node_modules/'+from,'dist/vendor/'+to,{recursive:true});
for(const f of ['src','wasm','LICENSE']) vendor('swisseph-wasm/'+f,f);
for(const f of ['latin','latin-ext']) vendor('@fontsource-variable/inter/files/inter-'+f+'-wght-normal.woff2',f+'.woff2');
for(const f of ['@fontsource-variable/inter','moment','moment-timezone'])vendor(f+'/LICENSE',f.split('/').pop()+'.LICENSE');
vendor('moment/min/moment.min.js','moment.js');
vendor('moment-timezone/builds/moment-timezone-with-data.min.js','tz.js');
copyFileSync('LICENSE','dist/LICENSE.txt');
// Stamp every file address with one version, so a browser never mixes old and new modules.
const hash=createHash('sha256');
for(const f of readdirSync('src').sort())hash.update(f).update(readFileSync('src/'+f));
hash.update(readFileSync('package-lock.json'));
const v='?v='+hash.digest('hex').slice(0,10);
for(const f of readdirSync('src').filter(f=>/\.(js|html)$/.test(f))){
 const text=readFileSync('dist/'+f,'utf8')
  .replace(/(["'])(\.\/[\w./-]+\.(?:js|css))\1/g,(_,q,path)=>q+path+v+q)
  .replace("+'.json')","+'.json"+v+"')");
 writeFileSync('dist/'+f,text);
}
