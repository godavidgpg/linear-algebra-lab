/* Hand-written, exercise-specific explanations. Matrices use real table cells. */
window.DETAILED_SOLUTIONS={};
function matrixBlock(rows,split=null,label='계산 과정의 행렬'){
  if(!rows.length||rows.some(r=>r.length!==rows[0].length))throw Error('행렬의 열 수가 일치하지 않습니다.');
  return `<div class="matrix-scroll" tabindex="0" role="region" aria-label="${label} · 가로로 스크롤 가능"><span class="math-matrix"><table aria-label="${label}"><tbody>${rows.map(row=>'<tr>'+row.map((v,i)=>`<td${i===split?' class="augmented-cell"':''}>${v}</td>`).join('')+'</tr>').join('')}</tbody></table></span></div>`;
}
const M=matrixBlock;
const eq=s=>`<div class="worked-equation">${s}</div>`;
const trace=k=>ELIMINATION_TRACES[k].map((s,i)=>`<div class="elimination-stage"><h4>${i+1}. ${s.title}</h4><p>${s.reason}</p>${M(s.rows,s.split,s.title)}</div>`).join('');
function lesson(key,goal,blocks,check){DETAILED_SOLUTIONS[key]={goal,blocks:blocks.map(([title,body])=>({title,body})),check};}
function legacyMatrices(html){
 return html.replace(/<span class="matrix" style="--cols:(\d+)">((?:<span>[^<]*<\/span>)+)<\/span>/g,(_,cols,body)=>{
  const cells=[...body.matchAll(/<span>([^<]*)<\/span>/g)].map(m=>m[1]),rows=[];let split=null;
  for(let i=0;i<cells.length;i+=Number(cols)){const row=cells.slice(i,i+Number(cols));const bar=row.indexOf('|');if(bar>=0){split=bar;row.splice(bar,1);}rows.push(row);}
  return M(rows,split,'최종 답의 행렬');
 });
}
window.renderDetailedSolution=p=>{
 const d=DETAILED_SOLUTIONS[p.section+'-'+p.n];if(!d)return null;
 return `<div class="detailed-intro"><span class="eyebrow">STEP BY STEP / 중간 과정까지</span><h3>무엇을 구하는 문제인가요?</h3><p>${d.goal}</p><p class="matrix-help">행렬은 행·열을 고정해 표시합니다. 화면보다 긴 행렬은 안쪽을 좌우로 스크롤하세요.</p></div>${d.blocks.map((b,i)=>`<section class="worked-section"><div class="worked-heading"><span class="step-num">${i+1}</span><h3>${b.title}</h3></div><div class="worked-body">${b.body}</div></section>`).join('')}<div class="answer"><strong>최종 답 정리</strong>${legacyMatrices(p.answer)}</div><div class="check"><b>원래 문제로 검산</b><p>${d.check}</p></div>${p.caution?`<div class="caution"><b>여기서 주의</b><p>${p.caution}</p></div>`:''}`;
};

lesson('2.2-34','두 시스템 각각에 대해 ① 어떤 우변 b일 때 해가 존재하는지, ② 존재할 때 해를 전부 어떻게 쓰는지 구합니다. 계수뿐 아니라 우변에도 같은 행 연산을 적용합니다.',[
['첫 번째 시스템: 첨가행렬 만들기',`<p>미지수는 x₁,x₂입니다. 각 행은 방정식 하나이며, 세로선 오른쪽에 해당 우변을 붙입니다.</p>${M([[1,2,'b₁'],[2,4,'b₂'],[2,5,'b₃'],[3,9,'b₄']],2)}<p>첫 행은 x₁+2x₂=b₁입니다. 첫 열의 1을 피벗으로 삼아 아래의 2,2,3을 없애겠습니다.</p>`],
['첫 열 소거: 오른쪽도 같이 바꾸기',`<p>R₂←R₂−2R₁, R₃←R₃−2R₁, R₄←R₄−3R₁을 합니다. 예를 들어 셋째 행은 (2−2, 5−4 | b₃−2b₁)=(0,1 | b₃−2b₁)입니다.</p>${M([[1,2,'b₁'],[0,0,'b₂−2b₁'],[0,1,'b₃−2b₁'],[0,3,'b₄−3b₁']],2)}<p>둘째 행의 계수는 모두 0이 되었지만 우변까지 0이라고 가정하면 안 됩니다. 이 우변이 곧 해 존재 조건을 줄 것입니다.</p>`],
['행 교환 후 두 번째 열 소거',`<p>R₂↔R₃으로 두 번째 피벗 1을 위로 올립니다. 우변도 그 행과 함께 교환합니다.</p>${M([[1,2,'b₁'],[0,1,'b₃−2b₁'],[0,0,'b₂−2b₁'],[0,3,'b₄−3b₁']],2)}<p>이제 R₄←R₄−3R₂를 합니다. 여기서 R₂는 방금 교환한 새 둘째 행입니다. 우변은 다음처럼 계산합니다.</p>${eq('(b₄−3b₁)−3(b₃−2b₁)<br>=b₄−3b₁−3b₃+6b₁<br>=3b₁−3b₃+b₄')}${M([[1,2,'b₁'],[0,1,'b₃−2b₁'],[0,0,'b₂−2b₁'],[0,0,'3b₁−3b₃+b₄']],2)}`],
['첫 번째 시스템: 해가 존재할 조건',`<p>아래 두 행은 각각 0=b₂−2b₁, 0=3b₁−3b₃+b₄입니다. 0=5 같은 식은 어떤 x로도 만족시킬 수 없습니다. 따라서 두 우변 모두 0이어야 합니다.</p>${eq('b₂=2b₁, &nbsp; b₄=3b₃−3b₁.')}<p>이 조건 중 하나라도 실패하면 <b>해가 없습니다.</b> 둘 다 맞으면 아래 두 식은 0=0이 되어 제약을 더하지 않습니다. 위 두 식에는 각각 피벗이 있으므로 실제로 해를 구할 수 있습니다. 따라서 조건은 필요할 뿐 아니라 충분합니다.</p>`],
['첫 번째 시스템: 아래 식부터 역대입',`<p>조건이 맞는다고 가정합니다. 둘째 행에서 x₂=b₃−2b₁입니다. 이를 첫째 행 x₁+2x₂=b₁에 넣습니다.</p>${eq('x₁=b₁−2x₂<br>=b₁−2(b₃−2b₁)<br>=b₁−2b₃+4b₁<br>=5b₁−2b₃.')}<p>따라서 해는</p>${M([['5b₁−2b₃'],['b₃−2b₁']],null,'첫 번째 시스템의 해 x')}<p>열 2개가 모두 피벗 열입니다. 자유변수가 없으므로 조건이 성립할 때 해는 <b>정확히 하나</b>입니다. 영행이 있다는 사실만으로 해가 무한히 많다고 판단하면 안 됩니다.</p>`],
['두 번째 시스템: 세 미지수의 첨가행렬',`<p>이번에는 x₁,x₂,x₃가 있습니다. 앞의 두 열은 첫 번째 시스템과 같고 세 번째 열이 하나 추가되었습니다.</p>${M([[1,2,3,'b₁'],[2,4,6,'b₂'],[2,5,7,'b₃'],[3,9,12,'b₄']],3)}<p>첫 열을 없애는 배수는 앞과 같습니다. R₂←R₂−2R₁, R₃←R₃−2R₁, R₄←R₄−3R₁을 적용합니다.</p>${M([[1,2,3,'b₁'],[0,0,0,'b₂−2b₁'],[0,1,1,'b₃−2b₁'],[0,3,3,'b₄−3b₁']],3)}`],
['두 번째 시스템: 행 교환과 마지막 소거',`<p>R₂↔R₃을 하고 나면 다음과 같습니다.</p>${M([[1,2,3,'b₁'],[0,1,1,'b₃−2b₁'],[0,0,0,'b₂−2b₁'],[0,3,3,'b₄−3b₁']],3)}<p>R₄←R₄−3R₂에서 계수 (0,3,3)−3(0,1,1)=(0,0,0)입니다. 우변도 앞에서처럼 3b₁−3b₃+b₄가 됩니다.</p>${M([[1,2,3,'b₁'],[0,1,1,'b₃−2b₁'],[0,0,0,'b₂−2b₁'],[0,0,0,'3b₁−3b₃+b₄']],3)}`],
['두 번째 시스템: 조건은 같지만 자유변수는 하나',`<p>아래 두 영행 때문에 해 존재 조건은 역시 b₂=2b₁, b₄=3b₃−3b₁입니다. 조건이 맞으면 남는 식은</p>${eq('x₁+2x₂+3x₃=b₁,<br>x₂+x₃=b₃−2b₁.')}<p>첫 피벗은 1열, 둘째는 2열에 있습니다. 3열에는 피벗이 없으므로 <b>x₃를 자유변수</b>로 두고 x₃=t (t∈ℝ)라 쓰겠습니다. 세 번째 열에 0 아닌 성분이 있어도 그 열에 별도의 피벗이 있는 것은 아닙니다.</p>`],
['두 번째 시스템: 매개변수를 넣어 역대입',`${eq('x₂=b₃−2b₁−x₃=b₃−2b₁−t.')}<p>이를 첫째 식에 넣고 괄호를 전부 펼칩니다.</p>${eq('x₁=b₁−2x₂−3x₃<br>=b₁−2(b₃−2b₁−t)−3t<br>=b₁−2b₃+4b₁+2t−3t<br>=5b₁−2b₃−t.')}<p>각 t마다 하나의 해가 생기며 t 자체가 x₃이므로 서로 다른 t는 서로 다른 해를 줍니다.</p>`],
['특정해와 동차해를 분리해 모든 해 쓰기',`${M([['5b₁−2b₃−t'],['b₃−2b₁−t'],['t']],null,'매개변수로 나타낸 전체 해')}<p>t가 없는 부분과 t의 계수 부분을 나누면</p><div class="matrix-equality"><span>x =</span>${M([['5b₁−2b₃'],['b₃−2b₁'],[0]])}<span>+ t</span>${M([[-1],[-1],[1]])}<span>(t∈ℝ)</span></div><p>앞 벡터는 x₃=0으로 골라 얻은 특정해입니다. 뒤 벡터는 A₂에 곱하면 0이 되므로 영공간 방향입니다. 임의의 해의 세 번째 성분을 t라고 놓으면 위의 역대입으로 나머지도 정해지므로 빠뜨린 해가 없습니다.</p>`],
['두 시스템이 같은 조건을 갖는 이유',`<p>A₂의 세 번째 열은 첫 번째 열과 두 번째 열을 더한 것입니다. 따라서 출력으로 만들 수 있는 열공간은 추가되지 않았습니다. 같은 b들이 가능하므로 해 존재 조건도 같습니다. 반면 입력 변수는 하나 늘었으므로 같은 출력을 만드는 입력의 자유도가 하나 생깁니다.</p><p>첫 시스템: n=2,r=2라 자유변수 0개. 둘째: n=3,r=2라 자유변수 1개입니다.</p>`]
],'첫 해를 A₁에 곱하면 (b₁,2b₁,b₃,3b₃−3b₁)ᵀ입니다. 이것이 b와 같다는 조건이 바로 구한 두 조건입니다. A₂에서도 특정해의 출력은 같고, (−1,−1,1)ᵀ의 출력은 (−1−2+3,−2−4+6,−2−5+7,−3−9+12)ᵀ=0입니다.');
