/* 6쪽 · 아래 첫 줄과 마지막 줄은 건드리지 마세요. 그 사이 HTML만 고치면 됩니다. */
addSlide(`
<section class="slide" id="s-curriculum" data-slide="6" style="background: var(--paper-warm);">
  <span class="section-stamp">CELS · No. 01</span>
  <span class="page-marker"><span>Chapter II</span><span class="rule"></span><span class="pg">06</span></span>
  <div class="slide-inner" style="gap: clamp(1rem, calc(2.5 * var(--vh)), 1.8rem);">
    <div style="display: flex; justify-content: space-between; align-items: end; padding-bottom: 14px; border-bottom: 2px solid var(--ink);">
      <div>
        <div class="kicker r d1">Curriculum &amp; Class</div>
        <h2 class="r d2" style="font-family: 'Fraunces', serif; font-style: italic; font-weight: 500; font-size: clamp(2.5rem, calc(5 * var(--vw)), 3.8rem); letter-spacing: -0.03em;">커리큘럼 &amp; 수업.</h2>
      </div>
      <p class="lead r d3" style="max-width: 320px; text-align: right; font-size: 0.85rem;">ONE-EFL 4주 프로그램 · 일반·비즈니스·시험준비 트랙</p>
    </div>

    <div style="display: grid; grid-template-columns: 1.2fr 1fr; gap: clamp(1.5rem, calc(3 * var(--vw)), 2.5rem); flex: 1;">
      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <div class="r d3" style="background: #fff; padding: clamp(1.2rem, calc(2 * var(--vw)), 1.6rem); border-left: 3px solid var(--accent);">
          <div class="kicker" style="margin-bottom: 6px;">전체 프로그램 · 7·8페이지 시간표 참조</div>
          <h3 style="font-size: clamp(1rem, calc(1.3 * var(--vw)), 1.15rem); font-weight: 800; margin-bottom: 10px;">ONE-EFL 4주 집중 영어 프로그램</h3>
          <ul style="list-style: none; display: flex; flex-direction: column; gap: 6px; font-size: 0.82rem; color: var(--text-dim); line-height: 1.55;">
            <li>· <b>필수 과목</b> — English as a Second Language</li>
            <li>· <b>스피킹·단어·문법</b> — English Communication Skills · Effective Speaking · Vocabulary Builder · Presentation Skills · Grammar Builder</li>
            <li>· <b>직무·문화 영어</b> — English for Travel · Hospitality English · SDGs for EFL</li>
            <li>· <b>시험 준비</b> — IELTS · TOEIC R&amp;L · TOEIC S&amp;W (B1—C2) · Exam Foundations (A1—A2)</li>
            <li>· <b>언어·문화 선택</b> — Filipino History &amp; People / Travel · Filipino Food Culture · Mandarin · Japanese · Korean</li>
            <li>· 레벨 테스트 후 본인 수준에 맞는 클래스 배정</li>
          </ul>
        </div>
        <div class="r d4" style="background: #fff; padding: clamp(1.2rem, calc(2 * var(--vw)), 1.6rem); border-left: 3px solid var(--accent);">
          <div class="kicker" style="margin-bottom: 6px;">최소 수강 기준</div>
          <h3 style="font-size: clamp(1rem, calc(1.3 * var(--vw)), 1.15rem); font-weight: 800; margin-bottom: 10px;">최소 4과목 이상 수강</h3>
          <ul style="list-style: none; display: flex; flex-direction: column; gap: 6px; font-size: 0.85rem; color: var(--text-dim); line-height: 1.55;">
            <li>· 모든 수업은 그룹 수업 · 최소 <b>4과목</b> 이상 수강</li>
            <li>· <b>English as a Second Language</b>는 필수 과목</li>
            <li>· 1과목 = <b>90분</b> 단위 · 학점은 출석률 80% 이상 시 인정</li>
            <li>· 4주 과정 수료 시 <b>수료증</b> 발급</li>
          </ul>
        </div>
        <div class="r d4" style="background: #fff; padding: clamp(1rem, calc(1.8 * var(--vw)), 1.4rem); border-left: 3px solid var(--accent-mid); display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;">
          <div style="text-align: center;"><div style="font-family: 'Fraunces', serif; font-style: italic; color: var(--accent); font-size: 1.2rem; font-weight: 600;">참여형</div><div style="font-size: 0.72rem; color: var(--text-dim); margin-top: 2px;">수업 구조</div></div>
          <div style="text-align: center; border-left: 1px solid var(--paper-line); border-right: 1px solid var(--paper-line);"><div style="font-family: 'Fraunces', serif; font-style: italic; color: var(--accent); font-size: 1.2rem; font-weight: 600;">문화 융합형</div><div style="font-size: 0.72rem; color: var(--text-dim); margin-top: 2px;">학습 환경</div></div>
          <div style="text-align: center;"><div style="font-family: 'Fraunces', serif; font-style: italic; color: var(--accent); font-size: 1.2rem; font-weight: 600;">다국적</div><div style="font-size: 0.72rem; color: var(--text-dim); margin-top: 2px;">학생 구성</div></div>
        </div>
      </div>

      <div class="r d5" style="background: var(--accent); color: #fff; padding: clamp(1.4rem, calc(2.2 * var(--vw)), 2rem); display: flex; flex-direction: column; gap: 0.9rem;">
        <div class="kicker" style="color: var(--accent-light);">하루 일과 · Daily Schedule</div>
        <h3 style="font-size: clamp(1.1rem, calc(1.5 * var(--vw)), 1.3rem); font-weight: 800; color: #fff;">월 — 금 · 정규 4교시 + 방과 후 활동</h3>
        <ul style="list-style: none; display: flex; flex-direction: column; gap: 6px; font-size: 0.82rem; color: rgba(255,255,255,0.92); line-height: 1.4;">
          <li style="display: flex; justify-content: space-between; padding-bottom: 6px; border-bottom: 1px solid rgba(255,255,255,0.15);"><span>1교시 <small style="opacity:0.7;">P1</small></span><b style="font-family: 'Fraunces', serif; font-style: italic; color: var(--accent-light);">08 : 30 — 10 : 00</b></li>
          <li style="display: flex; justify-content: space-between; padding-bottom: 6px; border-bottom: 1px solid rgba(255,255,255,0.15);"><span>2교시 <small style="opacity:0.7;">P2</small></span><b style="font-family: 'Fraunces', serif; font-style: italic; color: var(--accent-light);">10 : 10 — 11 : 40</b></li>
          <li style="display: flex; justify-content: space-between; padding: 6px 10px; background: rgba(255,255,255,0.06); border-radius: 4px;"><span style="font-weight: 700;"><span class="pic pic-utensils pic-light" style="margin-right: 6px;"></span>점심 · Lunch</span><b style="font-family: 'Fraunces', serif; font-style: italic; color: var(--accent-light);">11 : 50 — 12 : 40</b></li>
          <li style="display: flex; justify-content: space-between; padding-bottom: 6px; border-bottom: 1px solid rgba(255,255,255,0.15);"><span>3교시 <small style="opacity:0.7;">P3</small></span><b style="font-family: 'Fraunces', serif; font-style: italic; color: var(--accent-light);">12 : 50 — 14 : 20</b></li>
          <li style="display: flex; justify-content: space-between; padding-bottom: 6px; border-bottom: 1px solid rgba(255,255,255,0.15);"><span>4교시 <small style="opacity:0.7;">P4</small></span><b style="font-family: 'Fraunces', serif; font-style: italic; color: var(--accent-light);">14 : 30 — 16 : 00</b></li>
          <li style="display: flex; flex-direction: column; gap: 4px; padding: 8px 10px; margin-top: 4px; background: rgba(255,255,255,0.08); border-radius: 4px;">
            <div style="display: flex; justify-content: space-between; align-items: center;"><span style="font-weight: 700;">방과 후 활동 <small style="opacity:0.7;">P5</small></span><b style="font-family: 'Fraunces', serif; font-style: italic; color: var(--accent-light); font-size: 0.78rem;">16 : 10 — 17 : 00</b></div>
            <div style="display: flex; justify-content: space-between; align-items: center;"><span style="font-weight: 700;">방과 후 활동 <small style="opacity:0.7;">P6</small></span><b style="font-family: 'Fraunces', serif; font-style: italic; color: var(--accent-light); font-size: 0.78rem;">17 : 10 — 18 : 00</b></div>
            <div style="font-size: 0.75rem; color: rgba(255,255,255,0.78); line-height: 1.45;">학생 버디 · One-on-One (2월) · 주짓수 · 요가 · 줌바</div>
          </li>
        </ul>
        <p style="font-size: 0.75rem; color: rgba(255,255,255,0.7); margin-top: auto; line-height: 1.5;">※ 1—4교시 그룹 수업(90분) · 방과 후 활동은 정규 수업 외 자율 참여 · 시간표는 첫날 배포.</p>
      </div>
    </div>
  </div>
</section>
`);
