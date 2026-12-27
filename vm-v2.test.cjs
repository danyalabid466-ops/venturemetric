const fs = require('node:fs'), vm = require('node:vm'), test = require('node:test'), assert = require('node:assert/strict');
const html = fs.readFileSync('VentureMetric-2.0.html','utf8');
const source = html.match(/<script>([\s\S]*?)<\/script>/)[1];
new Function(source); // Verify the entire application parses.
const tools = vm.runInNewContext(source.split('const modules=')[0]+'\n({models,npv,irr})');
const {models,npv,irr}=tools;
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-6,`Expected ${b}, got ${a}`);
test('All 16 calculator defaults have finite or deliberately unavailable results',()=>{assert.equal(Object.values(models).flat().length,16);for(const m of Object.values(models).flat()){const values=Object.fromEntries(m.fields.map(x=>[x.id,x.value]));assert.ok(m.run(values).every(r=>r.value===null||Number.isFinite(r.value)),m.name)}});
test('Profitability and zero revenue',()=>{const m=models.Business[0];assert.equal(m.run({rev:350000,cogs:140000,opex:65000})[1].value,145000);assert.equal(m.run({rev:0,cogs:0,opex:0})[2].value,null)});
test('Break-even rounds units and handles negative contribution',()=>{const m=models.Business[1];assert.equal(m.run({price:11,variable:5,fixed:13,target:0})[1].value,3);assert.equal(m.run({price:5,variable:6,fixed:13,target:0})[1].value,null)});
test('Target price uses margin, invalid margin unavailable',()=>{const m=models.Business[2];close(m.run({cost:70,margin:30,price:100})[0].value,100);assert.equal(m.run({cost:70,margin:100,price:100})[0].value,null)});
test('Cash runway handles positive and negative burn',()=>{const m=models.Business[3];close(m.run({cash:600,inflow:100,outflow:300})[2].value,3);assert.equal(m.run({cash:600,inflow:300,outflow:100})[2].value,null)});
test('ROI and zero-cost guard',()=>{const m=models.Business[4];close(m.run({cost:100,proceeds:150})[1].value,.5);assert.equal(m.run({cost:0,proceeds:100})[1].value,null)});
test('Startup budget, scenario and payback',()=>{assert.equal(models.Business[5].run({equipment:50,stock:100,launch:20,reserve:30,other:10})[0].value,210);assert.equal(models.Business[6].run({price:10,cost:5,units:100,fixed:100,change:20})[0].value,300);close(models.Business[7].run({initial:150000,inflow:20000,outflow:5000})[0].value,10)});
test('DCF: constant perpetuity and reject invalid terminal assumptions',()=>{const m=models.Capital[0];close(m.run({fcf:100,growth:0,wacc:10,tg:0,debt:0,cash:0,shares:1})[0].value,1000);assert.throws(()=>m.run({fcf:100,growth:0,wacc:10,tg:10,debt:0,cash:0,shares:1}))});
test('WACC market-value weights',()=>close(models.Capital[1].run({equity:800000,debt:200000,rf:4,beta:1,erp:6,rd:8,tax:25})[2].value,.092));
test('NPV and conventional IRR',()=>{close(npv(.1,[-100,110]),0);close(irr([-100,110]),.1);assert.equal(irr([-100,-10,120]),null)});
test('Trading multiples, debt/cash adjustment and accretion',()=>{const r=models.Capital[3].run({ebitda:100,multiple:8,debt:150,cash:30,shares:10});assert.equal(r[1].value,680);close(r[2].value,68);close(models.Capital[4].run({earn:200,shares:100,target:50,new:20,synergy:10,interest:15})[1].value,245/120)});
test('Ratio guards and CAGR',()=>{const m=models.Research[0];close(m.run({rev:100,profit:10,assets:50,equity:25,ca:10,cl:5,debt:10,market:100})[2].value,.4);assert.equal(m.run({rev:0,profit:-1,assets:0,equity:0,ca:0,cl:0,debt:0,market:10})[5].value,null);close(models.Research[2].run({old:100,current:200,start:100,years:2})[1].value,Math.sqrt(2)-1)});
