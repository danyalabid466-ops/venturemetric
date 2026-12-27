'use strict';
const $=id=>document.getElementById(id), key='venturemetric.workspace.v1';
let saved={};
try{const v=JSON.parse(localStorage.getItem(key)||'{}');if(v&&typeof v==='object'&&!Array.isArray(v))saved=v;}catch{}
const currencies=['PKR','USD','EUR','GBP'];
let currency=currencies.includes(saved.currency)?saved.currency:'PKR';
let active=VM.tools.some(t=>t.id===saved.active)?saved.active:'profit';
let data=saved.data&&typeof saved.data==='object'?saved.data:{};
let latest=null, timer;
function persist(){try{localStorage.setItem(key,JSON.stringify({currency,active,data}));}catch{}}
function defaults(t){return Object.fromEntries(t.fields.map(f=>[f.key,f.value]));}
function values(t){return {...defaults(t),...data[t.id]};}
function fmt(v,unit){if(v===null||!Number.isFinite(v))return 'N/A';if(unit==='money')return new Intl.NumberFormat('en-US',{style:'currency',currency,currencyDisplay:'code',maximumFractionDigits:2}).format(v);if(unit==='%')return v.toLocaleString('en-US',{maximumFractionDigits:2})+'%';if(unit==='months')return v.toLocaleString('en-US',{maximumFractionDigits:1})+' months';return v.toLocaleString('en-US',{maximumFractionDigits:2});}
function el(tag,cls,text){let e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e}
function toast(text){$('toast').textContent=text;clearTimeout(timer);timer=setTimeout(()=>{$('toast').textContent=''},3000)}
function renderNav(){$('tools').replaceChildren(...VM.tools.map(t=>{const b=el('button','tool-link'+(t.id===active?' active':''));b.type='button';b.setAttribute('aria-pressed',String(t.id===active));const icon=el('span','tool-icon',t.icon);icon.setAttribute('aria-hidden','true');b.append(icon,el('span','',t.name));b.onclick=()=>{active=t.id;persist();render()};return b;}))}
function render(){
renderNav();let t=VM.tools.find(x=>x.id===active);
const panel=$('calculator');panel.replaceChildren();
let head=el('div','calc-head'), heading=el('div');heading.append(el('h3','',t.name),el('p','',t.description));head.append(heading);const reset=el('button','button secondary','Reset inputs');reset.onclick=()=>{delete data[t.id];persist();render();toast('Inputs reset')};head.append(reset);panel.append(head);
const body=el('div','calc-body'), fields=el('div','inputs'), output=el('div','result');output.setAttribute('aria-live','polite');body.append(fields,output);panel.append(body);
const current=values(t);
for(const f of t.fields){const field=el('div','field');const label=el('label','',f.label);label.htmlFor='input-'+f.key;const wrap=el('div','input-wrap'), input=el('input');input.type='number';input.id=label.htmlFor;input.min=String(f.min);input.max=String(f.max??1e12);input.step=String(f.step??'any');input.value=current[f.key]??'';input.inputMode='decimal';wrap.append(input,el('span','unit',f.unit==='money'?currency:f.unit));field.append(label,wrap);if(f.help){const help=el('small','',f.help);help.id=input.id+'-help';input.setAttribute('aria-describedby',help.id);field.append(help)}fields.append(field);input.addEventListener('input',()=>{data[t.id]={...values(t),[f.key]:input.value===''?null:Number(input.value)};persist();update()})}
function update(){output.replaceChildren();const v=values(t), err=VM.validate(t,v);if(err){output.append(el('p','error',err));latest=null;download.disabled=true;return}const r=VM.compute(t.id,v); latest={tool:t,values:v,result:r};download.disabled=false;output.append(el('span','cap',r.label.toUpperCase()),el('div','result-value'+(r.value<0?' negative':''),fmt(r.value,r.unit)));for(const metric of r.metrics){const row=el('div','metric');row.append(el('span','',metric.label),el('b','',fmt(metric.value,metric.unit)));output.append(row)}if(r.bars.length){const chart=el('div','bars');chart.setAttribute('aria-label','Comparison chart');const max=Math.max(1,...r.bars.map(b=>Math.abs(b.value)));for(const b of r.bars){const wrap=el('div'), label=el('div','bar-label');label.append(el('span','',b.label),el('span','',fmt(b.value,b.unit)));const track=el('div','track'),bar=el('i');bar.style.width=Math.abs(b.value)/max*100+'%';bar.style.background=b.value<0?'#b46155':'#397c5f';track.append(bar);wrap.append(label,track);chart.append(wrap)}output.append(chart)}if(r.note)output.append(el('p','result-note',r.note))}
const actions=el('div','calc-actions'),download=el('button','button primary','Download CSV report'),print=el('button','button secondary','Print / save PDF');download.onclick=exportCSV;print.onclick=()=>window.print();actions.append(download,print);panel.append(actions);update();
$('formula').replaceChildren(el('h3','','How the calculation works'),el('code','',t.formula),el('p','',t.method));
}
function exportCSV(){if(!latest)return;const {tool,values:vs,result:r}=latest;const rows=[['VentureMetric report',tool.name],['Currency',currency],['Generated',new Date().toISOString()],[],['Assumption','Value','Unit'],...tool.fields.map(f=>[f.label,vs[f.key],f.unit==='money'?currency:f.unit]),[],['Result','Value','Unit'],...[{label:r.label,value:r.value,unit:r.unit},...r.metrics].map(x=>[x.label,x.value===null?'N/A':x.value,x.unit==='money'?currency:x.unit]),[],['Formula',tool.formula],['Note',r.note],['Disclaimer','Simplified educational model; not professional financial advice.']];const quote=v=>'"'+String(v??'').replace(/"/g,'""')+'"';const csv=rows.map(row=>row.map(quote).join(',')).join('\r\n');const url=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));const a=el('a');a.href=url;a.download='venturemetric-'+tool.id+'-report.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('Report generated')}
$('currency').value=currency;$('currency').onchange=e=>{currency=e.target.value;persist();render()};
$('methods').replaceChildren(...VM.tools.map(t=>{const c=el('article','method-card');c.append(el('h3','',t.name),el('p','',t.method));return c}));
$('privacy').onclick=()=>$('privacy-dialog').showModal();
$('clear-data').onclick=()=>{data={};active='profit';currency='PKR';try{localStorage.removeItem(key)}catch{}$('currency').value=currency;render();$('privacy-dialog').close();toast('Saved inputs cleared')};
render();
