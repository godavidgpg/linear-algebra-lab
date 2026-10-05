// DOM-free integration checks: this does not claim browser layout verification.
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const elements=new Map(),events=new Map(),storage=new Map();
const original={'2.1-2':{notes:'기존 풀이 보존',done:true},'2.3-45':{notes:'이어 풀기',done:false}};
storage.set('strang-study-v1',JSON.stringify(original));
const element=key=>{if(!elements.has(key))elements.set(key,{innerHTML:'',textContent:'',hidden:false,open:false,value:'',checked:false,disabled:false,classList:{add(){},remove(){}},addEventListener(t,f){events.set(key+':'+t,f)},showModal(){this.open=true},close(){this.open=false}});return elements.get(key);};
const ctx={console,document:{querySelector(s){return ['#proofView','#proofNav'].includes(s)?null:element(s)},addEventListener(t,f){events.set('document:'+t,f)},modelContext:{registerTool(t){ctx.registeredTool=t}}},location:{hash:''},history:{pushState(a,b,hash){ctx.location.hash=hash}},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},addEventListener(t,f){events.set('window:'+t,f)},scrollTo(){}};
ctx.window=ctx;vm.createContext(ctx);
const html=fs.readFileSync('dist/index.html','utf8');
for(const m of html.matchAll(/<script src="([^"]+)"/g)){if(['proof-ui.js','quiz-reference.js'].includes(m[1]))continue;vm.runInContext(fs.readFileSync('dist/'+m[1],'utf8'),ctx);}
assert.equal(element('#problemLabel').textContent,'EXERCISE 2.4');
assert.equal(element('#progressText').textContent,'1 / 104 완료');
for(const p of ctx.PROBLEMS){
 vm.runInContext(`show(PROBLEMS.find(p=>p.section===${JSON.stringify(p.section)}&&p.n===${JSON.stringify(p.n)}))`,ctx);
 assert.equal(element('#solution').open,false);
 assert.ok(element('#solutionText').innerHTML.includes('원래 문제로 검산'));
 assert.ok(element('#sourceImages').innerHTML.includes(p.section+'-'+p.n+'-0.webp'));
 assert.equal(ctx.location.hash,'#'+p.section+'-'+p.n);
 const count=(element('#questionGrid').innerHTML.match(/data-number=/g)||[]).length;
 assert.equal(count,ctx.PROBLEMS.filter(x=>x.section===p.section).length);
}
ctx.registeredTool.execute({section:'2.1',number:'2'});
assert.equal(element('#notes').value,original['2.1-2'].notes);assert.equal(element('#done').checked,true);
ctx.registeredTool.execute({section:'2.6',number:'35'});
element('#notes').value='새 퀴즈 풀이';events.get('#notes:input')();element('#done').checked=true;events.get('#done:change')();
assert.deepEqual(JSON.parse(storage.get('strang-study-v1'))['2.1-2'],original['2.1-2']);
ctx.registeredTool.execute({section:'2.4',number:'1'});ctx.registeredTool.execute({section:'2.6',number:'35'});
assert.equal(element('#notes').value,'새 퀴즈 풀이');assert.equal(element('#done').checked,true);
assert.ok(element('#next').disabled);assert.equal(element('#progressText').textContent,'2 / 104 완료');
assert.deepEqual(Array.from(ctx.registeredTool.inputSchema.properties.section.enum),['2.1','2.2','2.3','2.4','2.6']);
assert.throws(()=>ctx.registeredTool.execute({section:'2.6',number:'36'}));
console.log('PASS: all 104 exercise routes, initially hidden solutions, section counts, default quiz, old/new note preservation, completion totals, and WebMCP section schema (DOM-free).');
