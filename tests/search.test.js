import {test} from 'node:test';
import assert from 'node:assert/strict';
import {boundary,extra,glimpse,prepare,rank} from '../src/search.js';
const items=[
 {title:'Aşk',words:extra.love,text:'En mutlu ilişkin arkadaşlıkla başlar. Eşini önce insan olarak seversin.'},
 {title:'Para',words:extra.money,text:'Paran çevrenle birlikte gelir.'},
 {title:'2023, 29 yaş',words:'Eski bir kırgınlığı iyileştirdin',text:'Eski bir kırgınlığı iyileştirdin'},
 {title:'Londra'},
 {title:'İstanbul'}
].map(prepare);
const first=q=>rank(items,q)[0]?.title;
test('search finds topics, ages, years and cities as people type them',()=>{
 assert.equal(first('ask'),'Aşk');assert.equal(first('AŞK'),'Aşk');assert.equal(first('evliliğim'),'Aşk');assert.equal(first('aşkım'),'Aşk');
 assert.equal(first('maaş'),'Para');assert.equal(first('29 yaş'),'2023, 29 yaş');assert.equal(first('29'),'2023, 29 yaş');
 assert.equal(first('2023'),'2023, 29 yaş');assert.equal(first('istanbul'),'İstanbul');assert.equal(first('lond'),'Londra');
});
test('search stays empty for nothing, filler and unknown words',()=>{
 for(const q of ['','   ','yaş','xyzq'])assert.deepEqual(rank(items,q),[]);
});
test('the line shown is the sentence that holds the word',()=>{
 assert.equal(glimpse(items[0].text,'insan'),'Eşini önce insan olarak seversin.');
});
test('sensitive queries trigger a calm boundary note while normal topics pass through',()=>{
 assert.equal(boundary('ne zaman ölürüm'),'life');
 assert.equal(boundary('ölüm tarihi'),'life');
 assert.equal(boundary('kaç çocuğum olacak'),'family');
 assert.equal(boundary('hamilelik ne zaman'),'family');
 assert.equal(boundary('hastalık'),'health');
 assert.equal(boundary('how many children'),'family');
 assert.equal(boundary('death date'),'life');
 for(const ok of ['ne zaman evlenirim','boşanma','ayrılık','aşk','uyum','sinastri',''])assert.equal(boundary(ok),null,ok);
});
