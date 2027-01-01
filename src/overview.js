import {owner,sign} from './evidence.js';
import {lights} from './life.js';
// The opening portrait: headline from the chart ruler, synthesis from how Sun and Moon work together.
const focus=[
 'Kendi yolunu çizen birisin|You draw your own path','Yolunu kalbinle bulan birisin|You find your way with your heart',
 'Yolunu merakınla bulan birisin|You find your way through curiosity','Sevgi ve uyum arayan birisin|You look for love and harmony',
 'Harekete geçen birisin|You are someone who acts','Ufkunu genişleten birisin|You keep widening your horizon',
 'Emekle kuran birisin|You build through effort'
];
const say=(v,en)=>v.split('|')[+en];
export function overview(b,{en},tell){
 const m=owner(b.x[16]),element=i=>sign(b.x[i])%4;
 return `<h2 class="lead">${say(focus[m],en)}</h2><p>${tell(...lights[element(0)*4+element(1)].split('|'),en)}</p>`;
}
