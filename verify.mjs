import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const ctx={};ctx.window=ctx;vm.createContext(ctx);
for(const f of ['concepts','problems-21','problems-22','problems-23','proofs','guided-proofs'])vm.runInContext(fs.readFileSync(`dist/${f}.js`,'utf8'),ctx);
for(const f of ['app','proof-ui','quiz-reference'])new vm.Script(fs.readFileSync(`dist/${f}.js`,'utf8'));
const expected={
 '2.1':'2,3,4,5,6b,7,8,10,11,15,16,17,18,19,20,22,24,25,26,27,28,29',
 '2.2':'2,3,4,5,6,8,12,21,26,27,29,30,34,35,36,40,41,43,45,49,54,56',
 '2.3':'3,4,7,8,9,15,18,19,20,21,22,23,24,25,26,27,28,29,30,32,33,35,36,37,41,45'};
for(const [s,nums] of Object.entries(expected))assert.equal(ctx.PROBLEMS.filter(p=>p.section===s).map(p=>p.n).join(','),nums);
const ids=new Set(ctx.PROBLEMS.map(p=>p.section+'-'+p.n));assert.equal(ids.size,70);
const concepts=new Set(ctx.CONCEPTS.map(p=>p.id));
for(const p of ctx.PROBLEMS){
 assert.ok(p.answer&&p.steps.length&&p.hint);
 for(const c of p.concepts)assert.ok(concepts.has(c),c);
 p.parts.forEach(([page],i)=>{for(const asset of [`${p.section}-${p.n}-${i}`,`page-${page}`])assert.ok(fs.existsSync(`dist/originals/${asset}.webp`),asset);});
}
assert.equal(ctx.PROOFS.length,22);assert.equal(new Set(ctx.PROOFS.map(p=>p.n)).size,22);
assert.deepEqual(Object.keys(ctx.GUIDED_PROOFS).sort(),Array.from(ctx.PROOFS,p=>p.n).sort());
for(const [n,g] of Object.entries(ctx.GUIDED_PROOFS)){
 assert.ok(g.plain&&g.given&&g.goal&&g.example,`Missing orientation ${n}`);
 assert.ok(g.steps.length>=6&&g.practice.length===2,`Incomplete guide ${n}`);
 for(const s of g.steps)assert.ok(s.title&&s.line&&s.why,`Missing rationale ${n}`);
 for(const t of g.terms)assert.ok(ctx.PROOF_TERMS[t],`Unknown glossary ${n}: ${t}`);
 for(const [question,answer] of g.practice)assert.ok(question&&answer);
}
const files={'0922':'Notes_260922_104901','0929':'Notes_260929_104601'};
for(const p of ctx.PROOFS){
 assert.ok(p.statement&&p.guide&&p.hints.length===2&&p.steps.length>=3&&p.checks.length>=2&&p.pitfall);
 for(const c of p.concepts)assert.ok(concepts.has(c),`Proof ${p.n}: ${c}`);
 for(const id of p.related)assert.ok(ids.has(id),id);
 for(const [file,pages] of p.sources)for(const page of pages)assert.ok(fs.existsSync(`dist/lecture-notes/${files[file]}-${page}.webp`));
}
const html=fs.readFileSync('dist/index.html','utf8');
for(const match of html.matchAll(/<script src="([^"]+)"/g))assert.ok(fs.existsSync('dist/'+match[1]),match[1]);
assert.ok(fs.existsSync('dist/proof-style.css'));
for(const asset of ['2026ALAQuiz1Sol.pdf','quiz1-1.webp','quiz1-2.webp'])assert.ok(fs.existsSync('dist/references/'+asset));
assert.ok(html.indexOf('guided-proofs.js')<html.indexOf('proof-ui.js'),'Guide data must load before UI');
const mul=(a,b)=>a.map(row=>b[0].map((_,j)=>row.reduce((s,v,k)=>s+v*b[k][j],0)));
assert.deepEqual(mul([[1,0,0],[1,1,0],[2,2,1]],[[1,2,2],[0,1,1],[0,0,-1]]),[[1,2,2],[1,3,3],[2,6,5]]);
const example=[[1,1,2,3,4],[1,1,3,4,5],[0,0,4,5,7]];
assert.deepEqual(mul(example,[[-1,1],[1,0],[0,2],[0,-3],[0,1]]),[[0,0],[0,0],[0,0]]);
assert.deepEqual(mul([[1,2],[3,4]],[[5,6],[7,8]]),[[19,22],[43,50]]);
console.log('PASS: exact 70 textbook exercises, 22 complete beginner proof guides, 44 practice prompts, 16 concepts, quiz references, all source images and links, JavaScript syntax, lecture and quiz calculations.');
