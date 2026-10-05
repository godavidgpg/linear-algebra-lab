import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {verifyQuiz} from './verify-quiz.mjs';
const ctx={};ctx.window=ctx;vm.createContext(ctx);
for(const f of ['concepts','problems-21','problems-22','problems-23','proofs','guided-proofs','elimination-traces','detailed-solutions','detailed-21','detailed-22','detailed-23','quiz-foundations','problems-24','problems-26'])vm.runInContext(fs.readFileSync(`dist/${f}.js`,'utf8'),ctx);
for(const f of ['app','proof-ui','quiz-reference'])new vm.Script(fs.readFileSync(`dist/${f}.js`,'utf8'));
const expected={
 '2.1':'2,3,4,5,6b,7,8,10,11,15,16,17,18,19,20,22,24,25,26,27,28,29',
 '2.2':'2,3,4,5,6,8,12,21,26,27,29,30,34,35,36,40,41,43,45,49,54,56',
 '2.3':'3,4,7,8,9,15,18,19,20,21,22,23,24,25,26,27,28,29,30,32,33,35,36,37,41,45',
 '2.4':'1,2,3,6,8,9,10,13,15,16,17,23,27',
 '2.6':'1,2,3,4,5,8,9,11,12,14,18,19,20,21,24,25,26,27,30,31,35'};
for(const [s,nums] of Object.entries(expected))assert.equal(ctx.PROBLEMS.filter(p=>p.section===s).map(p=>p.n).join(','),nums);
const ids=new Set(ctx.PROBLEMS.map(p=>p.section+'-'+p.n));assert.equal(ids.size,104);
assert.deepEqual(Object.keys(ctx.DETAILED_SOLUTIONS).sort(),[...ids].sort());
let matrixCount=0;
for(const p of ctx.PROBLEMS){
 const key=p.section+'-'+p.n,d=ctx.DETAILED_SOLUTIONS[key];
 assert.ok(d.goal&&d.check&&d.blocks.length>=4,key+' missing detail');
 const rendered=ctx.renderDetailedSolution(p);assert.ok(rendered&&rendered.includes('최종 답 정리'),key);
 assert.ok(!rendered.includes('undefined')&&!rendered.includes('NaN')&&!rendered.includes('\\begin{'),key+' broken content');
 for(const table of rendered.matchAll(/<table[^>]*>([\s\S]*?)<\/table>/g)){
  const rows=[...table[1].matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map(m=>m[1]);
  const sizes=rows.map(r=>[...r.matchAll(/<td(?:\s[^>]*)?>/g)].length);
  assert.ok(sizes.length&&sizes[0]>0&&sizes.every(n=>n===sizes[0]),key+' malformed matrix');
  const dividers=rows.map(r=>[...r.matchAll(/augmented-cell/g)].length);
  assert.ok(dividers.every(n=>n===dividers[0]&&n<=1),key+' broken augmented divider');matrixCount++;
 }
}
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
// Exercise 2.2-34: verify general solutions on independent b1,b3,t directions.
for(const [b1,b3] of [[1,0],[0,1],[2,-3]]){
 const a1=[[1,2],[2,4],[2,5],[3,9]],a2=[[1,2,3],[2,4,6],[2,5,7],[3,9,12]],b=[[b1],[2*b1],[b3],[3*b3-3*b1]];
 assert.deepEqual(mul(a1,[[5*b1-2*b3],[b3-2*b1]]),b);
 for(const t of [-2,0,3])assert.deepEqual(mul(a2,[[5*b1-2*b3-t],[b3-2*b1-t],[t]]),b);
}
verifyQuiz(ctx);
console.log(`PASS: all 104 detailed textbook solutions, ${matrixCount} rectangular matrices with consistent augmentation, 22 beginner proof guides, 44 practice prompts, source assets/links, script syntax, and selected numerical checks.`);
