/* Definition-first lessons, with ordinary HTML matrices and hidden self-check answers. */
(() => {
  let selected = COURSE[0];
  const view = document.querySelector('#courseView');
  const nav = document.querySelector('#courseNav');
  window.hideCourse = () => { view.hidden = true; nav.classList.remove('active'); };
  window.showCourse = (lessonId = selected.id, push = true) => {
    selected = COURSE.find(l => l.id === lessonId) || COURSE[0];
    const i = COURSE.indexOf(selected);
    for (const selector of ['#practice','#conceptView','#proofView']) {
      const other = document.querySelector(selector); if (other) other.hidden = true;
    }
    for (const selector of ['#practiceNav','#conceptNav','#proofNav']) document.querySelector(selector)?.classList.remove('active');
    nav.classList.add('active'); view.hidden = false;
    const groups = [...new Set(COURSE.map(l => l.group))];
    view.innerHTML = `<header class="course-header"><div class="eyebrow">DEFINITION → EXAMPLE → PROOF</div><h1>정의부터 이해하는 2.4 · 2.6</h1><p>기호와 벡터공간부터 네 기본 부분공간, 선형변환까지.<br>한 번에 한 개념씩 읽고, 내 말로 설명해 보세요.</p><div class="course-shortcuts"><button data-course="notation">처음부터 시작</button><button data-course="four-map">2.4 바로 가기</button><button data-course="linear-definition">2.6 바로 가기</button></div><p class="course-scope">기저변환(Change of basis)은 제외합니다. 행렬을 읽는 데 필요한 기저와 좌표는 함께 배웁니다.</p></header>
    <details class="course-outline"><summary>수업 목차 · ${i+1} / ${COURSE.length} — ${selected.title}</summary><nav aria-label="개념 수업 목차">${groups.map(g => `<section><h2>${g}</h2>${COURSE.filter(l => l.group === g).map(l => `<button data-course="${l.id}" ${l === selected ? 'aria-current="step"' : ''}><span>${String(COURSE.indexOf(l)+1).padStart(2,'0')}</span>${l.title}</button>`).join('')}</section>`).join('')}</nav></details>
    <article class="course-lesson"><div class="eyebrow">${selected.group} / LESSON ${String(i+1).padStart(2,'0')}</div><h2 class="course-title" id="courseLessonTitle" tabindex="-1">${selected.title}</h2><p class="course-lead">${selected.lead}</p><div class="course-body">${selected.body}</div>
    <section class="course-check"><div class="eyebrow">내 말로 설명해 보기</div><h3>이제 직접 확인해요</h3><p>${selected.question}</p><details><summary>생각해 본 뒤 · 해설 보기</summary><div>${selected.answer}</div></details></section>
    <section class="course-related"><h3>이 개념을 문제에 적용해 보기</h3><div>${selected.links.map(k => { const p=PROBLEMS.find(p => p.section+'-'+p.n === k); return `<button data-exercise="${k}">${p.section} / ${p.n}번 · ${p.title}</button>`; }).join('')}</div></section>
    <nav class="course-pager" aria-label="수업 이동"><button ${i===0?'disabled':`data-course="${COURSE[i-1].id}"`}>← 이전 수업</button><span>${i+1} / ${COURSE.length}</span><button ${i===COURSE.length-1?'disabled':`data-course="${COURSE[i+1].id}"`}>다음 수업 →</button></nav></article>`;
    if (push) { history.pushState(null,'','#course-'+selected.id); view.scrollIntoView({block:'start'}); document.querySelector('#courseLessonTitle').focus({preventScroll:true}); }
  };
  nav.onclick = () => showCourse();
  document.addEventListener('click', e => { const button=e.target.closest('[data-course]'); if(button) showCourse(button.dataset.course); });
  if(location.hash.startsWith('#course-')) showCourse(location.hash.slice(8),false);
})();
