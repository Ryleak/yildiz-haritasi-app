import test from 'node:test';
import assert from 'node:assert/strict';
import {excerpt,figures,tones,wrap,zodiacLook} from '../src/card.js';
import {pdfFile} from '../src/pdf.js';
import {lights,love,money} from '../src/life.js';
test('every figure is one connected drawing inside its field',()=>{
 for(const [key,{points,lines,face}] of Object.entries(figures)){
  assert.ok(points[face],key);
  assert.ok(points.flat().every(x=>x>=0&&x<=100),key);
  const seen=new Set([0]);
  for(let i=0;i<points.length;i++)for(const [a,b] of lines)if(seen.has(a)||seen.has(b)){seen.add(a);seen.add(b)}
  assert.equal(seen.size,points.length,key);
 }
 for(let s=0;s<12;s++){const look=zodiacLook(s);assert.ok(figures[look.figure]&&tones[look.tone])}
});
test('white text stays readable on every card colour',()=>{
 const light=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
 for(const [k,pair] of Object.entries(tones))for(const c of pair)assert.ok(1.05/(light(c)+.05)>=4.5,k+' '+c);
});
test('a card carries whole sentences of a readable length',()=>{
 for(const [k,row] of Object.entries({lights,love,money}))for(const item of row)for(const text of item.split('|')){
  const out=excerpt(text);
  assert.ok(text.replace(/\s+/g,' ').trim().startsWith(out),k);
  assert.match(out,/[.?!][”"]?$/,k);
  assert.ok(out.length>=60&&out.length<=300,k+' '+out.length);
 }
 assert.equal(excerpt(''),'');
});
test('wrapping keeps every word and the width',()=>{
 const text='Seni geride tutan şey, işleri tek başına yüklenmendir ve bunu kimseye söylemezsin.',lines=wrap(x=>x.length,text,20);
 assert.equal(lines.join(' '),text);
 assert.ok(lines.every(x=>x.length<=20));
});
test('the PDF points at its own objects and keeps Turkish letters in its title',()=>{
 const jpeg=Uint8Array.from([255,216,255,0,10,13,255,217]);
 for(const n of [1,3,40]){
  const file=pdfFile(Array(n).fill({jpeg,w:10,h:14}),{title:'Çağrı · Doğum haritası İı',link:'https://example.test/?lang=en'}),raw=Buffer.from(file).toString('latin1');
  const start=+/startxref\n(\d+)\n%%EOF$/.exec(raw)[1];
  assert.equal(raw.slice(start,start+4),'xref');
  const rows=raw.slice(start).match(/\d{10} 00000 n /g);
  assert.equal(rows.length,4+n*3);
  rows.forEach((row,i)=>assert.ok(raw.startsWith(`${i+1} 0 obj`,+row.slice(0,10)),`object ${i+1}`));
  assert.equal(raw.match(/\/Type\/Page\//g).length,n);
  assert.ok(raw.includes(Buffer.from('Çağrı · Doğum haritası İı','utf16le').swap16().toString('hex')));
 }
});
