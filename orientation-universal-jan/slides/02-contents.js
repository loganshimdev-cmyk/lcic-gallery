/* 2쪽 · 아래 첫 줄과 마지막 줄은 건드리지 마세요. 그 사이 HTML만 고치면 됩니다. */
addSlide(`
<section class="slide" id="s-toc" data-slide="2" style="background: var(--paper-warm);">
  <span class="section-stamp">Contents · 차례</span>
  <span class="page-marker"><span>Issue 36</span><span class="rule"></span><span class="pg">02</span></span>
  <div class="slide-inner" style="display: grid; grid-template-columns: 0.65fr 1.35fr; gap: clamp(2rem, calc(5 * var(--vw)), 4rem); align-items: center;">
    <div>
      <div class="kicker r d1" style="margin-bottom: 1rem;">10 Sections</div>
      <h1 class="r d2" style="font-family: 'Fraunces', serif; font-style: italic; font-weight: 500; font-size: clamp(3.5rem, calc(7 * var(--vw)), 6rem); letter-spacing: -0.03em; line-height: 0.9;">Contents</h1>
      <div style="height: 3px; background: var(--accent); width: 60px; margin: 1.2rem 0;" class="r d3 line-draw"></div>
      <p class="lead r d4" style="font-size: clamp(0.85rem, calc(1.1 * var(--vw)), 0.95rem);">4주 프로그램을 시작하기 전에 알아야 할 모든 것을 10개 섹션으로 정리했습니다.</p>
    </div>
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0 clamp(1rem, calc(3 * var(--vw)), 2.5rem);">
      <div class="r d2" style="display: flex; flex-direction: column;">
        <div class="toc-row"><span class="n">01</span><span class="t">학교 소개</span></div>
        <div class="toc-row"><span class="n">02</span><span class="t">학사 &amp; 수업 운영</span></div>
        <div class="toc-row"><span class="n">03</span><span class="t">학생 시스템 &amp; 수강신청</span></div>
        <div class="toc-row"><span class="n">04</span><span class="t">4주 일정 &amp; 중요 일정</span></div>
        <div class="toc-row"><span class="n">05</span><span class="t">학교 규정 &amp; 학생 생활</span></div>
      </div>
      <div class="r d4" style="display: flex; flex-direction: column; padding-left: clamp(1rem, calc(2 * var(--vw)), 2rem); border-left: 1px solid var(--rule);">
        <div class="toc-row"><span class="n">06</span><span class="t">기숙사 &amp; 세부 생활</span></div>
        <div class="toc-row"><span class="n">07</span><span class="t">안전 &amp; 건강</span></div>
        <div class="toc-row"><span class="n">08</span><span class="t">필리핀 문화 &amp; 학교 문화</span></div>
        <div class="toc-row"><span class="n">09</span><span class="t">학생 활동 &amp; 버디 프로그램</span></div>
        <div class="toc-row"><span class="n">10</span><span class="t">센터장 인사말 · 질의응답 · 마무리</span></div>
      </div>
    </div>
  </div>
  <style>
    .toc-row { display: grid; grid-template-columns: 40px 1fr; gap: 16px; align-items: baseline; padding: 14px 0; border-bottom: 1px solid var(--rule); }
    .toc-row .n { font-family: 'Fraunces', serif; font-style: italic; color: var(--accent); font-size: 1.3rem; font-weight: 500; }
    .toc-row .t { font-weight: 700; font-size: clamp(0.92rem, calc(1.2 * var(--vw)), 1.05rem); letter-spacing: -0.01em; }
  </style>
</section>
`);
