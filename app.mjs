import {planConnections, worksheet} from './core.mjs';
const $ = id => document.getElementById(id);
const example = 'Ada, Utah, URSA, 2\nBen, Utah, Editor, 1';
let current;
function add(parent, tag, text, className) { const el=document.createElement(tag); el.textContent=text; if(className) el.className=className; parent.append(el); return el; }
function render() {
  try {
    current=planConnections($('pairs').value); $('error').textContent=''; $('download').disabled=false;
    $('metrics').replaceChildren();
    for(const [n,label] of [[current.control,'control'],[current.primary,'primary'],[current.auxiliary,'auxiliary'],[current.directionalLinks,'directional links']]) { const box=add($('metrics'),'div','','metric'); add(box,'strong',n); add(box,'span',label); }
    $('status').textContent=current.connections ? `${current.connections} connections across ${current.hosts.length} remote host label(s). Every connection has two directions.` : 'No pairs yet. Add a row to make a map.';
    $('map').replaceChildren();
    for(const host of current.hosts) {
      const card=add($('map'),'div','','card'); add(card,'h3',host); add(card,'p','1 shared control connection between the Network programs');
      for(const p of current.pairs.filter(p=>p.host===host)) add(card,'p',`${p.local} ↔ ${p.remote}: 1 primary + ${p.auxiliary} auxiliary; ${2*(1+p.auxiliary)} directional user links.`);
    }
    $('steps').replaceChildren(); current.steps.forEach(s=>add($('steps'),'li',s));
  } catch(e) { current=null; $('error').textContent=e.message; $('status').textContent='Fix the input to build a map.'; $('map').replaceChildren(); $('metrics').replaceChildren(); $('steps').replaceChildren(); $('download').disabled=true; }
}
$('calculate').addEventListener('click',render);
$('pairs').addEventListener('input',render);
$('example').addEventListener('click',()=>{$('pairs').value=example;render();});
$('download').addEventListener('click',()=>{if(!current)return; const url=URL.createObjectURL(new Blob([worksheet(current)],{type:'text/plain;charset=utf-8'})); const a=document.createElement('a');a.href=url;a.download='connection-map.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
render();
