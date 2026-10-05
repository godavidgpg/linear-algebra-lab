/* 교재 70문제와 분리된 수업 기반 증명 연습. */
(() => {
  const stylesheet=document.createElement('link');stylesheet.rel='stylesheet';stylesheet.href='proof-style.css';document.head.append(stylesheet);
  const notesFiles={'0922':'Notes_260922_104901','0929':'Notes_260929_104601'};
  let proofSaved={};
  try { proofSaved=JSON.parse(localStorage.getItem('strang-proof-v1')||'{}'); if(!proofSaved||typeof proofSaved!=='object'||Array.isArray(proofSaved))proofSaved={}; } catch {}
  let selected=PROOFS[0], guideStep=0, allSteps=false;
  const ui=document.createElement('section');
  ui.id='proofView';ui.hidden=true;
  ui.innerHTML=`<div class="heading"><div><div class="eyebrow">LECTURE NOTES / PROOF PRACTICE</div><h1>이유를 끝까지, 증명 연습</h1><p>교수님 수업 필기를 바탕으로 다시 쓴 설명과 별도 출제한 22문제</p></div><span class="count" id="proofProgress">0 / 22 완료</span></div>
  <details class="proof-intro"><summary>증명이 처음이라면 · 첫 문장부터 배우기</summary><div class="proof-guide">
  <h2>계산 결과보다, 왜 항상 맞는지를 설명해요</h2><p>예를 몇 개 계산하면 감을 잡을 수 있습니다. 증명은 주어진 <b>모든 대상</b>에 대해 결론이 성립하는 이유를 쓰는 일입니다. 먼저 가정과 목표를 분리하고, 정의를 식으로 바꾸세요.</p>
  <ol class="plain-list"><li><b>직접 증명</b>: 가정에서 출발합니다. “u,v∈N(A)를 임의로 잡자. 그러면 Au=Av=0이다.”</li><li><b>집합의 등식</b>: S=T는 S⊆T와 T⊆S를 각각 보입니다. 한쪽만 보이면 일부 해를 놓칠 수 있습니다.</li><li><b>필요충분조건(⇔)</b>: P⇒Q와 Q⇒P는 서로 다른 주장입니다. 여러 동치조건은 모든 조건을 오갈 수 있는 화살표로 연결합니다.</li><li><b>귀류법</b>: 결론이 거짓이라고 가정하고, 독립인 벡터들이 종속이라는 등의 모순을 만듭니다.</li><li><b>존재와 유일성</b>: 존재는 후보를 만들고 확인합니다. 유일성은 두 후보를 가정하고 둘이 같음을 보입니다.</li><li><b>반례</b>: “항상 성립한다”가 거짓임을 보이려면 가정을 만족하면서 결론을 깨는 예 하나면 충분합니다.</li></ol>
  <div class="example"><b>바로 사용할 문장 틀</b><br>가정: ______라 하자.<br>목표: ______임을 보이면 된다.<br>정의에 따라 ______로 쓸 수 있다.<br>______이므로 ______이다.<br>대상을 임의로 잡았으므로 결론이 성립한다. □</div>
  <p><b>순환논증 피하기:</b> 지금 증명할 명제를 근거로 다시 쓰면 안 됩니다. 예를 들어 기저 개수가 같음을 보일 때, 그 사실로 정의하는 ‘차원’을 먼저 근거로 쓰지 않습니다. P12 → P13의 순서로 공부하세요.</p>
  <p><b>표기 안내:</b> 필기의 R(A)는 여기서 Row(A), 행 공간으로 씁니다. RREF를 뜻하는 행렬 R과 구별하세요. A′,U′는 피벗 번호에 해당하는 열만 모은 행렬입니다. 모든 스칼라는 실수입니다.</p></div></details>
  <details class="proof-intro"><summary>수업 필기 찾아보기 · 9/22 파일 25쪽, 9/29 파일 7쪽</summary><p class="muted">쪽수는 각 PDF의 순서입니다. 9/29 파일의 마지막 7쪽은 빈 페이지입니다. 수업에서 생략된 논리는 해설에서 보완했습니다.</p><div id="lectureIndex"></div><div class="caution"><b>필기와 함께 확인할 부분</b><p>9/22 파일 5쪽 LU 예제의 마지막 피벗은 −1, 22쪽 예제의 x₁은 −x₂+x₅로 계산됩니다. 19쪽 한쪽 역행렬의 정확한 조건은 왼쪽 역행렬: rank A=n≤m, 오른쪽 역행렬: rank A=m≤n입니다. 크기 조건만으로 존재가 보장되지는 않습니다.</p></div></details>
  <nav id="proofGrid" class="question-grid" aria-label="증명 문제 선택"></nav>
  <div class="study-layout"><article class="problem-card proof-card"><div class="card-head"><div><span class="eyebrow" id="proofLevel"></span><h2 id="proofTitle"></h2></div><label class="done-label"><input id="proofDone" type="checkbox"> 증명 완료</label></div>
  <div class="proof-body"><div class="eyebrow">증명할 명제</div><p class="proof-statement" id="proofStatement"></p><div id="proofSources" class="source-chips"></div>
  <div id="proofUnderstanding"></div>
  <details class="proof-strategy"><summary>어떻게 시작할까? · 증명 전략</summary><p id="proofGuide"></p></details>
  <div class="scratch proof-scratch"><label for="proofNotes">먼저, 나의 증명</label><span id="proofSaveStatus" role="status">자동 저장</span><textarea id="proofNotes" placeholder="가정과 목표를 먼저 적어 보세요. 각 줄이 왜 성립하는지도 한 문장씩 붙여 보세요."></textarea></div>
  <div id="proofHints"></div><details id="proofSolution" class="proof-solution"><summary>증명 해설 보기 <span>충분히 시도한 뒤 펼쳐 보세요</span></summary><div id="proofSteps"></div><div class="caution" id="proofPitfall"></div><div class="proof-checks"><h3>내 증명 스스로 점검하기</h3><p class="muted">자동 채점이 아닙니다. 작성한 논리와 아래 기준을 비교해 보세요.</p><div id="proofChecks"></div></div></details>
  </div><div class="pager"><button id="proofPrevious">← 이전 증명</button><button id="proofNext">다음 증명 →</button></div></article>
  <aside class="learning-card"><div class="eyebrow">필요한 기초부터</div><h2>증명의 재료</h2><p>정의가 막히면 먼저 확인하세요.</p><div id="proofConcepts"></div><h3>함께 풀 교재 문제</h3><div id="proofRelated" class="source-chips"></div><div class="tip"><b>추천 공부 순서</b><p>Chapter 1 계산과 행 연산 → 정의를 쓰는 증명 → 기저·차원 → 행 랭크와 열 랭크</p></div></aside></div>`;
  document.querySelector('main').insertBefore(ui,document.querySelector('footer'));
  const proofNav=document.createElement('button');proofNav.id='proofNav';proofNav.className='side-nav';proofNav.innerHTML='수업 필기 · 증명 연습 <span>22</span>';
  $('#conceptNav').after(proofNav);
  const saveProof=()=>{try{localStorage.setItem('strang-proof-v1',JSON.stringify(proofSaved));$('#proofSaveStatus').textContent='이 브라우저에 저장됨';}catch{$('#proofSaveStatus').textContent='현재 화면에만 보관됩니다.';}};
  function updateProofNav(){
    $('#proofGrid').innerHTML=PROOFS.map(p=>`<button class="number ${selected.n===p.n?'selected ':''}${proofSaved[p.n]?.done?'completed':''}" aria-label="증명 ${p.n}번 ${p.title}" aria-current="${selected.n===p.n?'true':'false'}" data-proof="${p.n}">${p.n.padStart(2,'0')}</button>`).join('');
    $('#proofProgress').textContent=PROOFS.filter(p=>proofSaved[p.n]?.done).length+' / 22 완료';
  }
  const sourceButtons=p=>p.sources.map(([file,pages])=>`<span class="source-group">${file==='0922'?'9/22':'9/29'} 파일 ${pages.map(page=>`<button data-note="${file}:${page}">${page}쪽 ↗</button>`).join('')}</span>`).join('');
  const escapeText=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const stepCard=(s,i)=>`<section class="guided-step"><div class="eyebrow">STEP ${String(i+1).padStart(2,'0')}</div><h4>${s.title}</h4><div class="write-line"><b>이렇게 쓰세요</b><p>${s.line}</p></div><div class="why-line"><b>왜 이렇게 되나요?</b><p>${s.why}</p></div></section>`;
  function renderGuidedSteps(){
    const lesson=GUIDED_PROOFS[selected.n];
    $('#guidedStage').innerHTML=allSteps?lesson.steps.map(stepCard).join(''):stepCard(lesson.steps[guideStep],guideStep);
    $('#guidedCounter').textContent=allSteps?`전체 ${lesson.steps.length}단계`:`${guideStep+1} / ${lesson.steps.length}단계`;
    $('#guidedBack').disabled=guideStep===0;$('#guidedForward').disabled=guideStep===lesson.steps.length-1;
    $('#guidedBack').hidden=allSteps;$('#guidedForward').hidden=allSteps;
    $('#guidedToggle').textContent=allSteps?'한 단계씩 보기':'전체 단계 펼쳐보기';
    $('#guidedToggle').setAttribute('aria-pressed',String(allSteps));
  }
  function renderBeginner(p){
    const g=GUIDED_PROOFS[p.n];guideStep=0;allSteps=false;
    $('#proofUnderstanding').innerHTML=`<section class="understanding"><h3>문제를 쉬운 말로</h3><p>${g.plain}</p><dl><dt>주어진 것 · 가정</dt><dd>${g.given}</dd><dt>마지막에 보여야 할 것 · 목표</dt><dd>${g.goal}</dd></dl></section><details class="term-guide"><summary>기호부터 읽기 · 필요한 정의 ${g.terms.length}개</summary><dl>${g.terms.map(k=>`<dt>${PROOF_TERMS[k][0]}</dt><dd>${PROOF_TERMS[k][1]}</dd>`).join('')}</dl></details>`;
    $('#proofSteps').innerHTML=`<section class="warmup"><div class="eyebrow">01 / 먼저 감 잡기</div><h3>작은 숫자로 생각해 보기</h3><p>${g.example}</p><small>이 예는 이해를 위한 것입니다. 모든 경우에 대한 증명은 아래에서 합니다.</small></section><div class="guided-heading"><div class="eyebrow">02 / 한 줄씩 증명하기</div><h3>식과 이유를 함께 읽어요</h3><p>각 단계에서 먼저 식을 읽고, 아래 설명으로 근거를 확인하세요.</p></div><div class="guided-controls"><button id="guidedBack" type="button">← 이전 단계</button><span id="guidedCounter" role="status" aria-live="polite"></span><button id="guidedForward" type="button">다음 단계 →</button></div><button id="guidedToggle" class="guided-toggle" type="button" aria-pressed="false">전체 단계 펼쳐보기</button><div id="guidedStage" aria-live="polite"></div><section class="line-practice"><div class="eyebrow">03 / 직접 써 보기</div><h3>이 두 줄을 설명할 수 있나요?</h3><p>정답을 외우기 전에 내 말로 적어 보세요. 자동 채점 없이 모범 답안과 비교합니다.</p>${g.practice.map(([q,a],i)=>`<div class="practice-prompt"><label for="linePractice${i}">${i+1}. ${q}</label><textarea id="linePractice${i}" data-line-practice="${i}" placeholder="식과 이유를 한 문장씩 써 보세요.">${escapeText(proofSaved[p.n]?.practice?.[i]||'')}</textarea><details><summary>이 문항의 모범 답안 보기</summary><p>${a}</p></details></div>`).join('')}<p id="linePracticeStatus" class="muted" role="status">작성 내용은 이 브라우저에 자동 저장됩니다.</p></section><details class="compact-proof"><summary>04 / 답안용 증명 정리 · 이해한 뒤 확인</summary>${p.steps.map((s,i)=>`<div class="step"><span class="step-num">${i+1}</span><div>${s}</div></div>`).join('')}<p class="proof-qed">□ 증명 끝</p></details>`;
    renderGuidedSteps();
    $('#guidedBack').onclick=()=>{guideStep=Math.max(0,guideStep-1);renderGuidedSteps();};
    $('#guidedForward').onclick=()=>{guideStep=Math.min(g.steps.length-1,guideStep+1);renderGuidedSteps();};
    $('#guidedToggle').onclick=()=>{allSteps=!allSteps;renderGuidedSteps();};
  }
  window.showProof=(number='1',push=true)=>{
    window.hideCourse?.();
    selected=PROOFS.find(p=>p.n===String(number))||PROOFS[0];const p=selected;
    $('#practice').hidden=true;$('#conceptView').hidden=true;ui.hidden=false;
    $('#practiceNav').classList.remove('active');$('#conceptNav').classList.remove('active');proofNav.classList.add('active');
    $('#proofLevel').textContent='PROOF '+p.n.padStart(2,'0')+' / '+p.level;
    $('#proofTitle').textContent=p.title;$('#proofStatement').textContent=p.statement;$('#proofGuide').textContent=p.guide;
    $('#proofSources').innerHTML='<small>연결된 필기 원문</small>'+sourceButtons(p);
    $('#proofNotes').value=proofSaved[p.n]?.notes||'';$('#proofDone').checked=!!proofSaved[p.n]?.done;$('#proofSaveStatus').textContent='자동 저장';
    $('#proofHints').innerHTML=p.hints.map((h,i)=>`<details class="proof-hint"><summary>힌트 ${i+1} · ${i===0?'첫 단서':'한 단계 더'}</summary><p>${h}</p></details>`).join('');
    renderBeginner(p);
    $('#proofPitfall').innerHTML='<b>헷갈리기 쉬운 논리 · 필기 보완</b><p>'+p.pitfall+'</p>';
    $('#proofChecks').innerHTML=p.checks.map((c,i)=>`<label><input type="checkbox" data-proof-check="${i}" ${proofSaved[p.n]?.checks?.[i]?'checked':''}>${c}</label>`).join('');
    $('#proofConcepts').innerHTML=p.concepts.map(cid=>{const c=CONCEPTS.find(c=>c.id===cid);return `<button class="concept-button" data-concept="${cid}"><small>${c.chapter}</small>${c.title}</button>`;}).join('');
    const references=[...new Set(JSON.stringify(GUIDED_PROOFS[p.n]).match(/P\d{2}/g)||[])].map(s=>PROOFS.find(q=>Number(q.n)===Number(s.slice(1)))).filter(q=>q&&q.n!==p.n);
    if(references.length)$('#proofConcepts').innerHTML+='<h3>해설에서 사용하는 앞선 증명</h3>'+references.map(q=>`<button class="concept-button" data-proof="${q.n}"><small>PROOF ${q.n.padStart(2,'0')}</small>${q.title}</button>`).join('');
    $('#proofRelated').innerHTML=p.related.map(k=>`<button data-exercise="${k}">${k.replace('-',' / ')}번</button>`).join('');
    $('#proofSolution').open=false;$('.proof-strategy').open=false;updateProofNav();
    $('#proofPrevious').disabled=p===PROOFS[0];$('#proofNext').disabled=p===PROOFS.at(-1);
    if(push)history.pushState(null,'','#proof-'+p.n);
  };
  window.renderProofLinks=p=>{
    let box=$('#relatedProofs');if(!box){box=document.createElement('div');box.id='relatedProofs';$('#conceptTrail').after(box);}
    const matches=PROOFS.filter(q=>q.related.includes(id(p)));
    box.innerHTML=matches.length?'<h3>이유까지 증명해 보기</h3>'+matches.map(q=>`<button class="concept-button" data-proof="${q.n}"><small>증명 ${q.n} · ${q.level}</small>${q.title}</button>`).join(''):'';
  };
  function openNote(file,page){
    if(!notesFiles[file]||!Number.isInteger(page)||page<1||page>(file==='0922'?25:7))return;
    $('#dialogContent').innerHTML=`<div class="eyebrow">LECTURE NOTES / ${file==='0922'?'9/22':'9/29'} 파일</div><h2>수업 필기 ${page}쪽</h2><p class="muted">${notesFiles[file]}.pdf · PDF ${page}쪽</p><a href="lecture-notes/${notesFiles[file]}-${page}.webp" target="_blank" rel="noopener">원문 크게 열기 ↗</a><img class="lecture-page" src="lecture-notes/${notesFiles[file]}-${page}.webp" alt="${file==='0922'?'9/22':'9/29'} 수업 필기 ${page}쪽">`;
    $('#conceptDialog').showModal();
  }
  $('#lectureIndex').innerHTML=Object.keys(notesFiles).map(file=>`<p><b>${notesFiles[file]}.pdf</b></p><div class="source-chips">${Array.from({length:file==='0922'?25:7},(_,i)=>`<button data-note="${file}:${i+1}">${i+1}쪽${file==='0929'&&i===6?' (빈 쪽)':''}</button>`).join('')}</div>`).join('');
  proofNav.onclick=()=>showProof(selected.n);
  $('#proofNotes').addEventListener('input',()=>{proofSaved[selected.n]={...proofSaved[selected.n],notes:$('#proofNotes').value};saveProof();});
  $('#proofSteps').addEventListener('input',e=>{if(e.target.matches('[data-line-practice]')){const old=proofSaved[selected.n]||{};proofSaved[selected.n]={...old,practice:{...old.practice,[e.target.dataset.linePractice]:e.target.value}};saveProof();$('#linePracticeStatus').textContent=$('#proofSaveStatus').textContent;}});
  $('#proofDone').addEventListener('change',()=>{proofSaved[selected.n]={...proofSaved[selected.n],done:$('#proofDone').checked};saveProof();updateProofNav();});
  $('#proofChecks').addEventListener('change',e=>{if(e.target.matches('[data-proof-check]')){const old=proofSaved[selected.n]||{};proofSaved[selected.n]={...old,checks:{...old.checks,[e.target.dataset.proofCheck]:e.target.checked}};saveProof();}});
  $('#proofPrevious').onclick=()=>{showProof(PROOFS[PROOFS.indexOf(selected)-1]?.n);ui.scrollIntoView({block:'start'});};
  $('#proofNext').onclick=()=>{showProof(PROOFS[PROOFS.indexOf(selected)+1]?.n);ui.scrollIntoView({block:'start'});};
  document.addEventListener('click',e=>{
    const proofButton=e.target.closest('[data-proof]');if(proofButton){showProof(proofButton.dataset.proof);ui.scrollIntoView({block:'start'});}
    const noteButton=e.target.closest('[data-note]');if(noteButton){const [f,p]=noteButton.dataset.note.split(':');openNote(f,Number(p));}
    const exerciseButton=e.target.closest('[data-exercise]');if(exerciseButton){show(PROBLEMS.find(p=>id(p)===exerciseButton.dataset.exercise));$('#practice').scrollIntoView({block:'start'});}
  });
  renderProofLinks(current);
  if(location.hash.startsWith('#proof-'))showProof(location.hash.slice(7),false);
  else if(location.hash==='#concepts')concepts(false);
})();
