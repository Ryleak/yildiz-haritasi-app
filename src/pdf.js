// The whole report as a PDF. Pages are drawn on a canvas, so Turkish letters look the same on every device.
import {backdrop,drawFigure,face,fontsReady,picture,wrap} from './card.js';
const W=1240,H=1754,M=122,A4=[595.28,841.89];
const bytes=s=>Uint8Array.from(s,c=>c.charCodeAt(0));
const hex=s=>'<FEFF'+[...Array(s.length)].map((_,i)=>s.charCodeAt(i).toString(16).padStart(4,'0')).join('')+'>';
// pages: JPEG bytes with their pixel size. link: address opened from the foot of every page.
export function pdfFile(pages,{title,link}){
 const parts=[],offsets=[];
 let size=0;
 const add=x=>{const b=typeof x==='string'?bytes(x):x;parts.push(b);size+=b.length};
 const object=(n,...body)=>{offsets[n]=size;add(n+' 0 obj\n');body.forEach(add);add('\nendobj\n')};
 add('%PDF-1.4\n%\xe2\xe3\xcf\xd3\n');
 object(1,'<</Type/Catalog/Pages 2 0 R>>');
 object(2,`<</Type/Pages/Count ${pages.length}/Kids[${pages.map((_,i)=>5+i*3+' 0 R').join(' ')}]>>`);
 object(3,`<</Title${hex(title)}/Producer(Yildiz Haritasi)>>`);
 object(4,`<</Type/Annot/Subtype/Link/Border[0 0 0]/Rect[50 20 420 52]/A<</S/URI/URI(${link.replace(/[()\\]/g,'\\$&')})>>>>`);
 pages.forEach(({jpeg,w,h},i)=>{
  const n=5+i*3,draw=`q ${A4[0]} 0 0 ${A4[1]} 0 0 cm /P Do Q`;
  object(n,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${A4[0]} ${A4[1]}]/Resources<</XObject<</P ${n+2} 0 R>>>>/Contents ${n+1} 0 R/Annots[4 0 R]>>`);
  object(n+1,`<</Length ${draw.length}>>stream\n${draw}\nendstream`);
  object(n+2,`<</Type/XObject/Subtype/Image/Width ${w}/Height ${h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${jpeg.length}>>stream\n`,jpeg,'\nendstream');
 });
 const start=size,count=5+pages.length*3;
 add(`xref\n0 ${count}\n0000000000 65535 f \n`+Array.from({length:count-1},(_,i)=>String(offsets[i+1]).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<</Size ${count}/Root 1 0 R/Info 3 0 R>>\nstartxref\n${start}\n%%EOF`);
 const out=new Uint8Array(size);
 let p=0;for(const b of parts){out.set(b,p);p+=b.length}
 return out;
}
// Lets the page repaint. A timer would wait a full second in a background tab.
const breathe=()=>new Promise(done=>{const c=new MessageChannel();c.port1.onmessage=()=>{c.port1.close();done()};c.port2.postMessage(0)});
const clean=s=>s.replace(/\s+/g,' ').trim();
// The words of the report in reading order. Controls, tables and calculation details stay on the page.
export function collect(root){
 const items=[],skip='.tech,.chartQuestions,.relationshipPicker,.basis,#aspectDetail:not([open]),#timing:not([open]),#annual:not([open]),.optionalDates:not([open]),.placement:not([open]),#uclu,#synastryInfo,#synastryForm,nav,.lifeline,#drawing,#bigThree,.actions,.skytools,#themes,#carto,.share,#chartTitle,#birthInfo,#yontem,#citiesInfo,#yearIntro,#feedback';
 for(const el of root.querySelectorAll('h2,h3,h4,p,small,ul.when,summary,[data-year],[data-goto]')){
  if(el.matches('#acilar')&&!root.querySelector('#aspectDetail[open]')||el.matches('#gecisler')&&!root.querySelector('#timing[open]')||el.closest(skip)||el.closest('#uyum,#uyum+details')&&!root.querySelector('#synastryResult .coupleReading')||el.tagName!=='SUMMARY'&&el.closest('summary'))continue;
  const box=el.closest('details');
  if(box&&[...box.children].some(x=>x.matches('.wheel')))continue;
  if(el.matches('ul')){items.push({kind:'when',text:[...el.children].map(x=>clean(x.textContent)).join('\n')});continue}
  if(el.closest('.breaks')&&el.tagName==='SMALL')continue;
  if(el.matches('.breaks button')){items.push({kind:'own',text:[...el.childNodes].map(x=>clean(x.textContent)).filter(Boolean).join(' · ')});continue}
  if(el.matches('[data-year]')){items.push({kind:'row',text:[...el.children].map(x=>clean(x.textContent)).join('   ')});continue}
  if(el.tagName==='SUMMARY'){
   const small=el.querySelector('small');
   items.push({kind:box.classList.contains('more')?'label':'h3',text:clean([...el.childNodes].filter(x=>x!==small).map(x=>x.textContent).join(''))});
   if(small)items.push({kind:'small',text:clean(small.textContent)});
   continue;
  }
  const text=clean(el.textContent);
  if(!text)continue;
  if(el.closest('#yearText')&&!items.some(x=>x.year))items.push({kind:'label',year:true,text:clean(root.querySelector('#year').selectedOptions[0].textContent)});
  items.push({kind:el.closest('.folds')&&el.tagName==='H4'?'':el.classList.contains('own')?'own':el.tagName.toLowerCase(),text});
 }
 return items.filter(x=>x.kind&&x.text);
}
const styles={h2:[46,750,1.2,64,16,'#bc272d'],label:[34,700,1.3,40,6,'#20242a'],h3:[32,700,1.3,34,2,'#20242a'],h4:[27,700,1.35,18,0,'#20242a'],small:[22,500,1.4,0,4,'#5d656e'],when:[24,600,1.5,4,4,'#bc272d'],row:[24,500,1.65,0,0,'#20242a'],p:[26,430,1.56,8,8,'#20242a'],own:[26,700,1.5,2,8,'#20242a']};
// The wheel on paper. Its colours are fixed here: a dark theme or a browser that recolours pages must not reach the file.
const ink={fill:'#20242a','font-size':14,'font-weight':550,'text-anchor':'middle','dominant-baseline':'central'};
const wheelRules=[
 ['text',ink],['.zband',{fill:'#f5f6f8',stroke:'#d3d8de'}],['.paper',{fill:'#fff',stroke:'#d3d8de'}],['.sign',{'font-size':14.8}],['.house',{fill:'#5d656e','font-size':13}],
 ['.chosen,.axname',{fill:'#bc272d','font-weight':780}],['.spoke',{stroke:'#d3d8de','stroke-width':1.1}],['.axis',{stroke:'#bc272d','stroke-width':1.6}],['.tick,.leader',{stroke:'#a3adb8','stroke-width':.9}],
 ['.exact',{fill:'#22344c'}],['.glyph circle',{fill:'#fff',stroke:'#d3d8de'}],['.glyph text',{fill:'#22344c','font-size':22,'font-family':'Segoe UI Symbol, Apple Symbols, DejaVu Sans, sans-serif'}],
 ['.glyph.selected circle',{fill:'#bc272d',stroke:'#bc272d'}],['.glyph.selected text',{fill:'#fff'}],
 ['.aspect',{'stroke-width':1.25,opacity:.4}],['.aspect.hard',{stroke:'#bc272d'}],['.aspect.soft',{stroke:'#167b77'}],['.aspect.lit',{opacity:1,'stroke-width':2}]
];
async function wheelImage(svg){
 const copy=svg.cloneNode(true);
 for(const [selector,values] of wheelRules)for(const el of copy.querySelectorAll(selector))for(const [k,v] of Object.entries(values))el.setAttribute(k,v);
 copy.setAttribute('xmlns','http://www.w3.org/2000/svg');copy.setAttribute('width','1000');copy.setAttribute('height','1000');copy.setAttribute('font-family','Segoe UI, Arial, sans-serif');
 const img=new Image();
 img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(copy));
 await img.decode();
 return img;
}
export async function makePdf(root,{title,info,brand,site,link,three,look,note},progress=()=>{}){
 await fontsReady();
 const canvas=document.createElement('canvas'),g=canvas.getContext('2d',{alpha:false}),pages=[];
 canvas.width=W;canvas.height=H;
 const measure=x=>g.measureText(x).width;
 let y=0;
 const flush=async()=>{
  pages.push({jpeg:picture(canvas,'image/jpeg',.74).bytes,w:W,h:H});
  progress(pages.length);await breathe();
 };
 const fresh=()=>{
  g.fillStyle='#fff';g.fillRect(0,0,W,H);y=M;
  g.fillStyle='#5d656e';g.font=face(20,500);g.fillText(brand+' · '+site,M,H-62);
  g.textAlign='right';g.fillText(String(pages.length+1),W-M,H-62);g.textAlign='left';
 };
 const turn=async()=>{await flush();fresh()};
 // Cover
 backdrop(g,W,H,look.tone,5);
 drawFigure(g,look.figure,(W-660)/2,250,660,'happy');
 g.fillStyle='#fff';y=1090;
 g.font=face(78,750);
 for(const x of wrap(measure,title,W-M*2).slice(0,3)){g.fillText(x,M,y);y+=88}
 g.font=face(30,500);g.globalAlpha=.88;
 for(const x of wrap(measure,info,W-M*2)){g.fillText(x,M,y);y+=44}
 g.globalAlpha=1;y=Math.max(y+60,1400);
 three.forEach(([a,b],i)=>{const x=M+i*((W-M*2)/3);g.font=face(26,500);g.globalAlpha=.85;g.fillText(a,x,y);g.globalAlpha=1;g.font=face(40,700);g.fillText(b,x,y+52)});
 g.font=face(24,500);g.globalAlpha=.85;g.fillText(site,M,H-62);g.globalAlpha=1;
 await flush();fresh();
 const svg=root.querySelector('#natal .wheel');
 if(svg)try{const img=await wheelImage(svg),s=760;g.drawImage(img,(W-s)/2,y-20,s,s);y+=s+10}catch(e){console.warn('wheel',e.message)}
 const items=collect(root);
 const lines=({kind,text})=>{const [size,weight]=styles[kind];g.font=face(size,weight);return text.split('\n').flatMap(x=>wrap(measure,x,W-M*2))};
 const heading=k=>['h2','label','h3','h4','small','when'].includes(k),end=H-128;
 for(let i=0;i<items.length;i++){
  const {kind}=items[i],[size,weight,lead,before,after,color]=styles[kind],step=size*lead;
  let list=lines(items[i]);
  // A heading stays with everything down to the first lines of its paragraph.
  let need=before+Math.min(list.length,3)*step;
  if(heading(kind))for(let j=i;j<items.length;j++){
   const s=styles[items[j].kind],n=lines(items[j]).length;
   if(j===i)need=before+n*step+after;else need+=s[3]+(heading(items[j].kind)?n:Math.min(n,3))*s[0]*s[2]+s[4];
   if(!heading(items[j].kind))break;
  }
  if(y>M&&y+need>end)await turn();
  if(y>M)y+=before;
  for(let n=0;n<list.length;n++){
   // The last line of a paragraph never stands alone at the top of a page.
   if(y+step>end||list.length-n===2&&n&&y+step*2>end)await turn();
   g.fillStyle=color;g.font=face(size,weight);y+=step;g.fillText(list[n],M,y-size*.25);
  }
  y+=after;
 }
 if(y+150>end)await turn();
 y+=70;g.fillStyle='#5d656e';g.font=face(22,500);
 for(const x of wrap(measure,note,W-M*2)){g.fillText(x,M,y);y+=33}
 await flush();
 return new Blob([pdfFile(pages,{title,link})],{type:'application/pdf'});
}
