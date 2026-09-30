/* Reference supplied by the learner. The PDF includes official solutions. */
(() => {
 const panel=document.createElement('details');panel.className='proof-intro quiz-reference';
 panel.innerHTML=`<summary>첫 퀴즈로 배우는 증명 작성법 · 두 문제의 상세 해설</summary>
 <p>제공한 <b>2026ALAQuiz1Sol.pdf</b>를 기준으로 설명합니다. 문서 상단에는 2026/09/16, Week2로 표기되어 있습니다. 내용은 가우스 소거와 행렬 곱입니다. 정확한 교재 절 범위는 이 문서에 적혀 있지 않습니다.</p>
 <div class="caution"><b>이 퀴즈가 요구하는 두 습관</b><p>① 나누기 전에 분모가 0인지 경우를 나눕니다. ② 행렬의 등식을 보일 때 좌변과 우변의 같은 위치 성분을 각각 계산합니다. 아래는 원래 해설에서 생략된 중간 이유까지 덧붙인 학습용 설명입니다.</p></div>
 <details class="quiz-lesson"><summary>퀴즈 1 · 해가 유일하면 왜 a₁₁a₂₂−a₁₂a₂₁≠0일까?</summary>
 <p><b>문제:</b> a₁₁x+a₁₂y=b₁, a₂₁x+a₂₂y=b₂가 유일한 해를 가지면 a₁₁a₂₂−a₁₂a₂₁≠0임을 가우스 소거로 증명하세요.</p>
 <p><b>가정:</b> 이 주어진 연립방정식의 해가 정확히 하나입니다. <b>목표:</b> Δ=a₁₁a₂₂−a₁₂a₂₁이 0이 아님을 보입니다. “only if”는 여기서 ‘유일한 해 ⇒ Δ≠0’이라는 방향입니다.</p>
 <p><b>필요한 기초:</b> <button data-concept="elimination">행 연산과 소거</button> <button data-concept="pivots">피벗과 자유변수</button></p>
 <details class="quiz-explanation"><summary>직접 시도한 뒤 · 단계별 해설 보기</summary>
 <section class="guided-step"><h4>1. 먼저 경우를 나누는 이유</h4><div class="write-line"><b>이렇게 쓰세요</b><p>a₁₁≠0인 경우와 a₁₁=0인 경우로 나누자.</p></div><p>a₁₁로 나누는 소거를 할 예정입니다. 문제에 a₁₁≠0이라는 가정이 없으므로, 마음대로 나누면 0인 경우를 증명에서 빠뜨립니다. 원래 채점 기준에서도 이 경우를 누락하면 2점 감점입니다.</p></section>
 <section class="guided-step"><h4>2. 경우 A: a₁₁≠0이면 x를 없애기</h4><div class="write-line"><p>둘째 식 ← 둘째 식 − (a₂₁/a₁₁)×첫째 식.</p><p>[a₂₁−(a₂₁/a₁₁)a₁₁]x + [a₂₂−(a₂₁/a₁₁)a₁₂]y = b₂−(a₂₁/a₁₁)b₁.</p></div><p>x의 계수는 a₂₁−a₂₁=0입니다. 첫째 식은 그대로 두며, 같은 연산을 우변에도 해야 해 집합이 보존됩니다. a₁₁≠0인 경우 안에서만 이 나눗셈을 했습니다.</p></section>
 <section class="guided-step"><h4>3. 두 번째 피벗의 분수 계산 펼치기</h4><div class="write-line"><p>d=a₂₂−a₂₁a₁₂/a₁₁=(a₁₁a₂₂−a₂₁a₁₂)/a₁₁=Δ/a₁₁.</p></div><p>첫 항 a₂₂를 a₁₁a₂₂/a₁₁로 통분했습니다. 스칼라 곱은 순서를 바꿀 수 있어 a₂₁a₁₂=a₁₂a₂₁입니다. 소거된 둘째 식은 dy=c이며 c=b₂−(a₂₁/a₁₁)b₁입니다.</p></section>
 <section class="guided-step"><h4>4. d=0이면 왜 유일한 해가 불가능한가?</h4><div class="write-line"><p>d=0일 때 c≠0이면 0=c라는 모순이므로 해가 없다. c=0이면 y=t를 임의로 정하고 x=(b₁−a₁₂t)/a₁₁로 두므로 해가 무한히 많다.</p></div><p>이 두 경우가 모든 c를 다룹니다. y를 다르게 정하면 서로 다른 해가 생깁니다. 따라서 d=0이면 어느 경우에도 ‘해가 정확히 하나’일 수 없습니다. 가정에 의해 d≠0이고 a₁₁≠0이므로 Δ=a₁₁d≠0입니다.</p></section>
 <section class="guided-step"><h4>5. 경우 B: a₁₁=0일 때 a₁₂가 0인지 확인</h4><div class="write-line"><p>첫째 식은 a₁₂y=b₁이다. a₁₂=0이면 유일한 해를 가질 수 없으므로 a₁₂≠0이다.</p></div><p>이유를 생략하지 맙시다. a₁₂=0이고 b₁≠0이면 첫 식이 모순입니다. b₁=0이면 첫 식은 0=0이라 아무 제약이 없어 두 변수에 식 하나만 남습니다. 남은 식에서 x 또는 y의 계수가 0이 아니면 다른 변수를 자유롭게 정할 수 있어 해가 무한히 많습니다. 두 계수가 모두 0이면 우변에 따라 해가 없거나 모든 (x,y)가 해입니다. 어느 쪽도 유일하지 않습니다.</p></section>
 <section class="guided-step"><h4>6. a₂₁도 0이면 안 되는 이유</h4><div class="write-line"><p>a₂₁=0이라면 두 식 모두 x를 포함하지 않는다. 따라서 유일한 해라는 가정에 의해 a₂₁≠0이다.</p></div><p>해가 있다고 하면 그 해의 y는 그대로 두고 x를 어떤 실수로 바꿔도 두 식을 만족합니다. 그러므로 유일할 수 없습니다. 여기서 ‘해가 있다’는 사실은 유일한 해라는 가정에 이미 포함되어 있습니다.</p></section>
 <section class="guided-step"><h4>7. 행 교환 후 피벗과 결론</h4><div class="write-line"><p>두 식을 교환하면 a₂₁x+a₂₂y=b₂, a₁₂y=b₁이다. 두 피벗 a₂₁,a₁₂는 모두 0이 아니며 Δ=0·a₂₂−a₁₂a₂₁=−a₁₂a₂₁≠0.</p></div><p>이 경우에는 행 교환으로 첫 피벗을 확보합니다. 두 경우 모두 Δ≠0을 얻었으므로 증명이 끝납니다. 특정 숫자 예가 아니라 임의의 계수를 모두 다루었습니다. □</p></section>
 <details><summary>답안용으로 다시 묶어 읽기</summary><p>해가 유일하다고 가정한다. a₁₁≠0이면 둘째 식에서 첫째 식의 a₂₁/a₁₁배를 빼 얻는 두 번째 피벗은 Δ/a₁₁이다. 이 값이 0이면 소거된 둘째 식은 모순이거나 항등식이므로 해가 없거나 자유변수에 의해 무한히 많다. 따라서 Δ≠0이다. a₁₁=0이면 유일성을 위해 a₁₂≠0이어야 한다. 그렇지 않으면 첫 식이 모순이거나 두 변수에 식 하나만 남는다. 또한 a₂₁=0이면 x가 어느 식에도 나타나지 않아 유일할 수 없으므로 a₂₁≠0이다. 따라서 Δ=−a₁₂a₂₁≠0이다. 두 경우에 모두 결론이 성립한다.</p></details>
 </details></details>
 <details class="quiz-lesson"><summary>퀴즈 2 · 행렬 곱을 ‘열 × 행’의 합으로 증명하기</summary>
 <p><b>문제:</b> A가 m×n, B가 n×ℓ일 때 AB=Σ(k=1,…,n)cₖ(A)rₖ(B)를 양변의 성분을 비교하여 증명하세요. cₖ(A)는 A의 k번째 열, rₖ(B)는 B의 k번째 행입니다.</p>
 <p><b>목표:</b> 임의의 위치 (i,j)에서 좌변 성분과 우변 성분이 같음을 보입니다. <button data-concept="matrix">행렬 곱의 기초 보기</button></p>
 <details class="quiz-explanation"><summary>직접 시도한 뒤 · 단계별 해설 보기</summary>
 <section class="guided-step"><h4>1. 곱의 크기부터 확인</h4><div class="write-line"><p>cₖ(A): m×1, rₖ(B): 1×ℓ. 따라서 cₖ(A)rₖ(B)는 m×ℓ이며 AB와 크기가 같다.</p></div><p>여기서는 열을 왼쪽에, 행을 오른쪽에 놓는 바깥곱입니다. 숫자 하나가 나오는 행×열의 내적과 다릅니다. 같은 크기의 행렬끼리 더하므로 우변 합도 m×ℓ입니다.</p></section>
 <section class="guided-step"><h4>2. 기호 i,j,k를 구별하기</h4><div class="write-line"><p>임의의 1≤i≤m, 1≤j≤ℓ을 고정한다. k는 1부터 n까지 움직이는 합의 지표이다.</p></div><p>i는 결과 행렬의 행 번호, j는 열 번호입니다. 확인할 칸 하나를 고정하고, 그 칸을 만드는 곱들을 k로 더합니다. 특정 i,j만 골라 확인하는 것이 아니라 어느 위치에도 적용되는 계산을 합니다.</p></section>
 <section class="guided-step"><h4>3. 좌변 성분을 직접 쓰기</h4><div class="write-line"><p>(AB)ᵢⱼ=aᵢ₁b₁ⱼ+aᵢ₂b₂ⱼ+⋯+aᵢₙbₙⱼ=Σ(k=1,…,n)aᵢₖbₖⱼ.</p></div><p>행렬 곱의 정의입니다. A의 i번째 행과 B의 j번째 열을 같은 순서로 짝지어 곱하고 더합니다. 원래 채점 기준에서 좌변의 정확한 성분식을 못 찾으면 2점 감점입니다.</p></section>
 <section class="guided-step"><h4>4. 우변의 한 항부터 계산</h4><div class="write-line"><p>(cₖ(A)rₖ(B))ᵢⱼ=(cₖ(A))ᵢ₁(rₖ(B))₁ⱼ=aᵢₖbₖⱼ.</p></div><p>cₖ(A)의 i번째 값은 A의 i행 k열 값 aᵢₖ입니다. rₖ(B)의 j번째 값은 B의 k행 j열 값 bₖⱼ입니다. 안쪽 크기가 1이므로 이 두 값의 곱 하나만 있습니다. 지표를 생략하면 왜 aᵢₖbₖⱼ인지 놓치기 쉽습니다.</p></section>
 <section class="guided-step"><h4>5. 우변 전체는 성분끼리 더하기</h4><div class="write-line"><p>(Σ(k=1,…,n)cₖ(A)rₖ(B))ᵢⱼ=Σ(k=1,…,n)(cₖ(A)rₖ(B))ᵢⱼ=Σ(k=1,…,n)aᵢₖbₖⱼ.</p></div><p>행렬 덧셈은 같은 위치 성분끼리 더하는 연산입니다. 그래서 합의 (i,j)성분은 각 항의 (i,j)성분을 더한 값입니다. 원래 채점 기준에서도 이 우변의 성분식을 별도로 요구합니다.</p></section>
 <section class="guided-step"><h4>6. 두 계산을 비교해 마무리</h4><div class="write-line"><p>모든 i,j에 대해 양변의 (i,j)성분이 같고 크기도 같으므로 AB=Σ(k=1,…,n)cₖ(A)rₖ(B).</p></div><p>행렬이 같다는 것은 모든 칸의 값이 같다는 뜻입니다. 3단계와 5단계가 같은 합을 주므로 정의에 따라 행렬 전체가 같습니다. 예 하나를 계산해서 일반화한 것이 아닙니다. □</p></section>
 <div class="warmup"><b>숫자로 검산</b><p>A의 행이 (1,2),(3,4), B의 행이 (5,6),(7,8)이면 첫 바깥곱의 행은 (5,6),(15,18), 둘째는 (14,16),(28,32)입니다. 더하면 (19,22),(43,50)으로 AB와 같습니다. (2,1)칸은 3·5+4·7=43입니다.</p></div>
 </details></details>
 <details class="quiz-source"><summary>제공한 퀴즈 원문 보기 · 공식 해설 포함</summary><p><a href="references/2026ALAQuiz1Sol.pdf" target="_blank" rel="noopener">원본 PDF 열기 ↗</a></p><img class="lecture-page" src="references/quiz1-1.webp" alt="제공한 퀴즈 1쪽: 가우스 소거 증명과 공식 해설" loading="lazy"><img class="lecture-page" src="references/quiz1-2.webp" alt="제공한 퀴즈 2쪽: 행렬 곱 증명과 공식 해설" loading="lazy"></details>`;
 document.querySelector('#proofGrid').before(panel);
})();
