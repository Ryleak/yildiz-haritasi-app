import {cpSync,copyFileSync,mkdirSync,rmSync} from 'node:fs';
mkdirSync('dist/vendor',{recursive:true});
// Drop obsolete generated story bundles when upgrading an existing local build.
for(const name of ['aspect-stories','combined','contexts','house-stories','interpret','periods','points','reading','scenes','sign-stories','story','synthesis']){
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
