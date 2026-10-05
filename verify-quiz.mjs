import assert from 'node:assert/strict';
export function verifyQuiz(ctx){
 const mul=(a,b)=>a.map(row=>b[0].map((_,j)=>row.reduce((s,v,k)=>s+v*b[k][j],0)));
 const tr=a=>a[0].map((_,j)=>a.map(r=>r[j]));
 const eye=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j)));
 const zero=a=>a.every(r=>r.every(x=>Math.abs(x)<1e-10));
 const close=(a,b)=>{assert.equal(a.length,b.length);assert.equal(a[0].length,b[0].length);assert.ok(a.every((r,i)=>r.every((x,j)=>Math.abs(x-b[i][j])<1e-10)));};
 const rank=a=>{a=a.map(r=>[...r]);let row=0;for(let col=0;col<a[0].length&&row<a.length;col++){let p=a.findIndex((r,i)=>i>=row&&Math.abs(r[col])>1e-10);if(p<0)continue;[a[row],a[p]]=[a[p],a[row]];let v=a[row][col];a[row]=a[row].map(x=>x/v);for(let i=row+1;i<a.length;i++){let c=a[i][col];a[i]=a[i].map((x,j)=>x-c*a[row][j]);}row++;}return row;};
 const matrices=id=>{
  const p=ctx.PROBLEMS.find(p=>p.section+'-'+p.n===id);
  return [...ctx.renderDetailedSolution(p).matchAll(/<table[^>]*>([\s\S]*?)<\/table>/g)].map(t=>[...t[1].matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map(r=>[...r[1].matchAll(/<td[^>]*>(.*?)<\/td>/g)].map(c=>{const v=c[1].replaceAll('−','-');if(/^-?\d+\/\d+$/.test(v)){const [a,b]=v.split('/').map(Number);return a/b;}return Number(v);}))).filter(a=>a.every(r=>r.every(Number.isFinite)));
 };
 // Validate four-space bases by annihilation, independence, and dimension counts.
 for(const [id,A,N,L,C,R] of [
  ['2.4-1',[[0,1,0],[0,0,1],[0,0,0]],[[1],[0],[0]],[[0],[0],[1]],[[1,0],[0,1],[0,0]],[[0,1,0],[0,0,1]]],
  ['2.4-2',[[1,2,0,1],[0,1,1,0],[1,2,0,1]],[[2,-1],[-1,0],[1,0],[0,1]],[[-1],[0],[1]],[[1,2],[0,1],[1,2]],[[1,2,0,1],[0,1,1,0]]],
  ['2.4-3',[[0,1,4,0],[0,2,8,0]],[[1,0,0],[0,-4,0],[0,1,0],[0,0,1]],[[-2],[1]],[[1],[2]],[[0,1,4,0]]],
  ['2.4-13',[[0,1,2,3,4],[0,1,2,4,6],[0,0,0,1,2]],[[1,0,0],[0,-2,2],[0,1,0],[0,0,-2],[0,0,1]],[[-1],[1],[-1]],[[1,3],[1,4],[0,1]],[[0,1,2,3,4],[0,0,0,1,2]]]
 ]){close(matrices(id)[0],A);let r=rank(A);assert.ok(zero(mul(A,N))&&zero(mul(tr(A),L)),id);assert.equal(rank(N),A[0].length-r,id);assert.equal(rank(L),A.length-r,id);assert.equal(rank(C),r,id);assert.equal(rank(R),r,id);assert.equal(rank([...A,...R]),r,id);assert.equal(rank(tr([...tr(A),...tr(C)])),r,id);}
 let q=matrices('2.4-9');close(mul(q[0],q[1]),eye(2));close(mul(q[3],q[2]),eye(2));
 let D=matrices('2.6-2')[0];close(mul(D,[[1],[2],[3],[4]]),[[6],[24],[0],[0]]);assert.equal(rank(D),2);
 close(mul([[1,1],[1,-1]],matrices('2.6-3')[0]),eye(2));
 let rot=matrices('2.6-5');close(mul(rot[4],mul(rot[3],rot[2])),rot[5]);for(const a of rot.slice(1))close(mul(tr(a),a),eye(3));
 let pr=matrices('2.6-9');close(mul(pr[1],pr[0]),pr[3]);assert.ok(zero(mul(pr[2],pr[1])));
 close(mul(matrices('2.6-11')[0],[[1],[2],[3],[4]]),[[2],[7],[12],[17],[12]]);
 close(mul(matrices('2.6-12')[0],[[1,2,-1],[0,0,0]]),[[1,2,-1],[3,6,-3]]);
 let T=matrices('2.6-18')[0];close(mul(T,T),eye(4));close(T,matrices('2.6-31')[2]);
 let cy=matrices('2.6-21');close(mul(cy[0],cy[0]),cy[1]);close(mul(cy[1],cy[1]),eye(4));
 let sh=matrices('2.6-24');close(mul(sh[1],sh[0]),sh[2]);close(mul(sh[0],sh[1]),sh[3]);
 close(mul(matrices('2.6-27')[0],[[1,2],[1,0]]),[[2,0],[2,0]]);
 let skew=matrices('2.6-35');close(tr(skew[0]),skew[1]);assert.ok(zero(skew[0].map((r,i)=>r.map((v,j)=>v+skew[1][i][j]))));
 assert.equal(ctx.PROBLEMS.filter(p=>['2.4','2.6'].includes(p.section)).length,34);
 console.log('PASS: quiz basis dimensions, nullspaces, inverses, derivative/multiplication maps, rotation order, cyclic shifts, and transpose properties.');
}
