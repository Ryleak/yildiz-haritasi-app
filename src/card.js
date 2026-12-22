// Share cards. Everything is drawn in the browser; nothing about the reader leaves it.
// Figures are made of stars: points on a 100 by 100 field, lines between them, and the star that smiles.
const chain=(...rows)=>{
 const points=[],lines=[];
 for(const row of rows){
  let last=-1;
  for(const [x,y] of row){
   let i=points.findIndex(p=>p[0]===x&&p[1]===y);
   if(i<0)i=points.push([x,y])-1;
   if(last>=0)lines.push([last,i]);
   last=i;
  }
 }
 return {points,lines};
};
const shape=(face,...rows)=>({...chain(...rows),face});
export const figures={
 0:shape(1,[[6,66],[46,38],[78,44],[94,62]]),
 1:shape(2,[[8,12],[38,46],[52,60],[66,50],[94,20]],[[52,60],[42,80],[22,92]]),
 2:shape(0,[[28,10],[28,40],[20,66],[12,92]],[[64,12],[62,40],[68,66],[78,92]],[[28,40],[62,40]]),
 3:shape(1,[[50,8],[50,46],[18,90]],[[50,46],[86,82]]),
 4:shape(4,[[36,8],[20,16],[16,34],[32,44],[30,68],[78,74],[94,52],[70,46],[32,44]],[[70,46],[78,74]]),
 5:shape(2,[[8,22],[32,34],[52,42],[72,16]],[[52,42],[58,66],[88,80]],[[32,34],[28,64],[10,88]],[[28,64],[58,66]]),
 6:shape(0,[[50,12],[18,44],[80,42],[50,12]],[[18,44],[12,86]],[[80,42],[90,82]]),
 7:shape(3,[[90,8],[78,30],[96,36]],[[78,30],[60,42],[50,60],[46,80],[30,92],[12,84],[14,66]]),
 8:shape(3,[[18,56],[34,36],[56,32],[68,46],[64,72],[32,74],[18,56],[4,44]],[[56,32],[46,10],[34,36]],[[68,46],[88,42],[92,62],[64,72]]),
 9:shape(3,[[6,24],[28,32],[54,38],[94,26],[74,60],[52,86],[34,64],[6,24]]),
 10:shape(2,[[6,38],[24,24],[44,34],[60,18],[76,32],[94,20]],[[44,34],[50,58],[34,74],[54,92]],[[76,32],[84,60],[72,84]]),
 11:shape(0,[[52,90],[36,66],[20,40],[10,22],[24,8],[36,22],[20,40]],[[52,90],[70,76],[86,62],[96,48],[84,38],[74,50],[86,62]]),
 heart:shape(4,[[50,92],[12,50],[10,26],[30,10],[50,28],[70,10],[90,26],[88,50],[50,92]]),
 peak:shape(1,[[4,90],[34,38],[48,58],[66,24],[96,90],[4,90]],[[66,24],[66,2],[84,9],[66,16]]),
 gem:shape(3,[[24,14],[76,14],[96,42],[50,92],[4,42],[24,14]],[[4,42],[96,42]],[[34,42],[50,92],[66,42]]),
 plane:shape(1,[[4,50],[94,8],[62,92],[44,62],[4,50]],[[94,8],[44,62]]),
 home:shape(2,[[8,50],[20,39],[50,10],[80,39],[92,50]],[[20,39],[20,92],[40,92],[60,92],[80,92],[80,39]],[[40,92],[40,64],[60,64],[60,92]]),
 pin:shape(3,[[50,96],[22,54],[18,28],[50,6],[82,28],[78,54],[50,96]]),
 moon:shape(3,[[64,6],[36,12],[18,34],[16,60],[36,84],[66,94],[48,74],[40,50],[46,26],[64,6]]),
 link:shape(1,[[4,50],[27,22],[50,50],[27,78],[4,50]],[[50,50],[73,22],[96,50],[73,78],[50,50]]),
 bolt:shape(0,[[60,4],[18,56],[46,56],[36,96],[84,38],[54,38],[60,4]]),
 sprout:shape(1,[[50,94],[50,46],[20,18],[14,44],[50,64]],[[50,46],[82,12],[88,38],[50,64]]),
 star:shape(0,[[50,6],[62,38],[96,38],[68,58],[80,92],[50,70],[20,92],[32,58],[4,38],[38,38],[50,6]])
};
// Deep enough for white text at every point of the gradient.
export const tones={fire:['#b53a24','#6f1a2b'],earth:['#2c6b4c','#143c36'],air:['#276796','#193a6b'],water:['#4b49a6','#232158'],love:['#b8366a','#6d1c52'],gold:['#8f5b10','#543010'],night:['#33426a','#151c30'],turn:['#7338a0','#361a5c']};
const element=['fire','earth','air','water'];
export const zodiacLook=s=>({figure:s,tone:element[s%4]});
// Enough whole sentences to say something, few enough to be read at a glance.
export function excerpt(text,limit=190){
 const list=text.replace(/\s+/g,' ').trim().split(/(?<=[.?!][”"]?)\s+/);
 let out=list[0]||'';
 for(const x of list.slice(1)){if(out.length>=90&&(out+' '+x).length>limit)break;out+=' '+x}
 return out;
}
export function wrap(measure,text,width){
 const lines=[];
 let line='';
 for(const word of text.split(' ')){
  const next=line?line+' '+word:word;
  if(line&&measure(next)>width){lines.push(line);line=word}else line=next;
 }
 if(line)lines.push(line);
 return lines;
}
export const face=(size,weight=500)=>`${weight} ${size}px Rota, "Segoe UI", Arial, sans-serif`;
export const fontsReady=()=>Promise.all([400,500,600,700,750].map(w=>document.fonts.load(face(40,w),'Aağışİ·’'))).catch(()=>{});
// canvas.toBlob waits for an idle moment, which took up to seven seconds. This answers at once.
export function picture(canvas,type,quality){
 const url=canvas.toDataURL(type,quality);
 if(!url.startsWith('data:'+type))throw Error('image');
 return {url,bytes:Uint8Array.from(atob(url.slice(url.indexOf(',')+1)),c=>c.charCodeAt(0))};
}
// A five pointed star with soft corners and a face.
export function mascot(g,x,y,r,mood){
 g.save();g.translate(x,y);
 g.beginPath();
 const at=i=>{const a=-Math.PI/2+i*Math.PI/5,d=i%2?r*.6:r;return [Math.cos(a)*d,Math.sin(a)*d]},mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
 g.moveTo(...mid(at(9),at(0)));
 for(let i=0;i<10;i++)g.quadraticCurveTo(...at(i),...mid(at(i),at((i+1)%10)));
 g.closePath();
 g.shadowColor='#ffe9a8';g.shadowBlur=r*.7;g.fillStyle='#ffd763';g.fill();g.shadowBlur=0;
 g.fillStyle='#ff9d7a';g.globalAlpha=.75;
 for(const s of [-1,1]){g.beginPath();g.ellipse(s*r*.38,r*.14,r*.1,r*.065,0,0,7);g.fill()}
 g.globalAlpha=1;g.strokeStyle=g.fillStyle='#45260f';g.lineWidth=r*.055;g.lineCap='round';g.lineJoin='round';
 const ex=r*.23,ey=-r*.06;
 const dot=s=>{g.beginPath();g.ellipse(s*ex,ey,r*.06,r*.085,0,0,7);g.fill()};
 const arc=(s,up)=>{g.beginPath();g.arc(s*ex,ey+(up?r*.04:-r*.03),r*.09,up?Math.PI*1.1:.1*Math.PI,up?Math.PI*1.9:.9*Math.PI);g.stroke()};
 if(mood==='love'){
  g.fillStyle='#d42f5e';
  for(const s of [-1,1]){const q=r*.12;g.beginPath();g.moveTo(s*ex,ey+q);g.bezierCurveTo(s*ex-q*1.9,ey-q*.2,s*ex-q*.9,ey-q*1.5,s*ex,ey-q*.45);g.bezierCurveTo(s*ex+q*.9,ey-q*1.5,s*ex+q*1.9,ey-q*.2,s*ex,ey+q);g.fill()}
  g.fillStyle='#45260f';
 }else if(mood==='sleepy'){arc(-1);arc(1)}
 else if(mood==='wink'){dot(-1);arc(1,true)}
 else if(mood==='happy'){arc(-1,true);arc(1,true)}
 else{dot(-1);dot(1)}
 if(mood==='brave')for(const s of [-1,1]){g.beginPath();g.moveTo(s*(ex+r*.1),ey-r*.19);g.lineTo(s*(ex-r*.09),ey-r*.13);g.stroke()}
 g.beginPath();
 if(mood==='wow'){g.ellipse(0,r*.2,r*.065,r*.085,0,0,7);g.fill()}
 else if(mood==='sleepy'){g.arc(0,r*.13,r*.07,.15*Math.PI,.85*Math.PI);g.stroke()}
 else{g.arc(0,r*.08,r*.15,.14*Math.PI,.86*Math.PI);g.stroke()}
 g.restore();
}
function sky(g,w,h,seed){
 let n=seed*7919+13;
 const next=()=>(n=(n*16807)%2147483647)/2147483647;
 g.fillStyle='#fff';
 for(let i=0;i<70;i++){g.globalAlpha=.12+next()*.3;g.beginPath();g.arc(next()*w,next()*h,1+next()*2.6,0,7);g.fill()}
 g.globalAlpha=1;
}
export function drawFigure(g,key,x,y,size,mood){
 const {points,lines,face:f}=figures[key],at=([a,b])=>[x+a*size/100,y+b*size/100];
 g.save();g.lineCap='round';
 g.strokeStyle='#ffffff8c';g.lineWidth=size*.008;
 for(const [a,b] of lines){g.beginPath();g.moveTo(...at(points[a]));g.lineTo(...at(points[b]));g.stroke()}
 g.fillStyle='#fff';g.shadowColor='#fff';g.shadowBlur=size*.03;
 points.forEach((p,i)=>{if(i===f)return;g.beginPath();g.arc(...at(p),size*(i%3?.012:.017),0,7);g.fill()});
 g.restore();
 mascot(g,...at(points[f]),size*.2,mood);
}
export function backdrop(g,w,h,tone,seed=1){
 const paint=g.createLinearGradient(0,0,w*.35,h),[a,b]=tones[tone];
 paint.addColorStop(0,a);paint.addColorStop(1,b);g.fillStyle=paint;g.fillRect(0,0,w,h);sky(g,w,h,seed);
}
export const formats={post:[1080,1350],story:[1080,1920]};
export function drawCard(canvas,{figure,tone,mood='smile',kicker='',title,text,name=''},format,{brand,site}){
 const [w,h]=formats[format],g=canvas.getContext('2d'),m=84,inner=w-m*2;
 canvas.width=w;canvas.height=h;
 backdrop(g,w,h,tone,String(figure).length+title.length);
 const measure=font=>{g.font=font;return x=>g.measureText(x).width};
 // Largest type that still leaves the figure its room.
 let size=84,body=42,head,lines,small,block;
 const room=h*(format==='story'?.4:.47);
 do{
  head=wrap(measure(face(size,750)),title,inner);lines=wrap(measure(face(body,500)),text,inner);small=wrap(measure(face(34,600)),kicker,inner);
  block=small.length*46+18+head.length*size*1.12+26+lines.length*body*1.45;
  if(block<=room&&head.every(x=>measure(face(size,750))(x)<=inner))break;
  size-=3;body-=1;
 }while(body>26);
 const foot=h-(format==='story'?170:78),top=foot-70-block,head0=format==='story'?170:92;
 g.textBaseline='alphabetic';g.fillStyle='#fff';
 g.font=face(34,700);g.fillText(brand,m,head0);
 if(name){
  g.font=face(34,500);
  let x=name;const max=inner-measure(face(34,700))(brand)-50;g.font=face(34,500);
  while(x.length>1&&g.measureText(x).width>max)x=x.slice(0,-2)+'…';
  g.textAlign='right';g.fillText(x,w-m,head0);g.textAlign='left';
 }
 const space=top-head0-90,fig=Math.min(space-60,700);
 drawFigure(g,figure,(w-fig)/2,head0+62+(space-fig)/2,fig,mood);
 let y=top;
 const put=(list,font,step,alpha=1)=>{g.font=font;g.globalAlpha=alpha;for(const x of list){y+=step;g.fillText(x,m,y)}g.globalAlpha=1};
 put(small,face(34,600),46,.86);y+=18;
 put(head,face(size,750),size*1.12);y+=26;
 put(lines,face(body,500),body*1.45);
 g.globalAlpha=.86;g.font=face(29,500);g.fillText(site,m,foot+20);g.globalAlpha=1;
 return {size,body,overflow:block>room||fig<120};
}
