/* 11쪽 · 아래 첫 줄과 마지막 줄은 건드리지 마세요. 그 사이 HTML만 고치면 됩니다. */
addSlide(`
<section class="slide cal-page" id="s16" data-slide="11">
  <span class="section-stamp" style="color: #2563eb;">Calendar · No. 01</span>
  <span class="page-marker"><span>Chapter IV</span><span class="rule"></span><span class="pg">11</span></span>
  <div class="slide-inner">
    <div class="cal-head">
      <div>
        <div class="kicker r d1" style="color: #2563eb;">4-Week Itinerary</div>
        <h2 class="r d2">4주 일정.</h2>
      </div>
      <div class="cal-meta r d3">
        <div class="cal-meta-row"><span class="cal-meta-dot" style="background:#10b981;"></span>출국 <b>1/5(화)</b> · 세부 도착·OT <b>1/6(수)</b> · 인천 도착 <b>2/3(수)</b></div>
        <div class="cal-meta-row"><span class="cal-meta-dot" style="background:#2563eb;"></span>직무연수 <b>1/6 — 1/15</b> · 병원실습 <b>1/18 — 1/29</b></div>
        <div class="cal-meta-row"><span class="cal-meta-dot" style="background:#dc2626;"></span>수료식 <b>1/29(금)</b> · 최종 수료식 <b>2/2(화)</b></div>
      </div>
    </div>

    <div class="cal-grid r d4">
      <div class="cal-dow">W</div>
      <div class="cal-dow">일 SUN</div>
      <div class="cal-dow">월 MON</div>
      <div class="cal-dow">화 TUE</div>
      <div class="cal-dow">수 WED</div>
      <div class="cal-dow">목 THU</div>
      <div class="cal-dow">금 FRI</div>
      <div class="cal-dow">토 SAT</div>

      <!-- Week 1 · 직무연수 -->
      <div class="cal-wk">W1</div>
      <div class="cal-day cal-off"><span class="cal-date cal-sun">3</span></div>
      <div class="cal-day cal-off"><span class="cal-date">4</span></div>
      <div class="cal-day cal-hl-green"><span class="cal-date">5</span><span class="cal-emoji"><span class="pic pic-plane-takeoff"></span></span><span class="cal-lbl">한국 출국</span></div>
      <div class="cal-day cal-hl-green"><span class="cal-date">6</span><span class="cal-emoji"><span class="pic pic-plane-landing"></span></span><span class="cal-lbl">세부 도착 · OT</span><span class="cal-sub">영어 수업 시작</span></div>
      <div class="cal-day"><span class="cal-date">7</span><span class="cal-lbl">간호 직무 영어</span><span class="cal-sub">임상영어회화</span></div>
      <div class="cal-day"><span class="cal-date">8</span><span class="cal-lbl">간호 직무 영어</span><span class="cal-sub">임상영어회화</span></div>
      <div class="cal-day cal-hl-pink"><span class="cal-date">9</span><span class="cal-emoji"><span class="pic pic-heart-pulse"></span></span><span class="cal-lbl">건강검진</span><span class="cal-sub">병원 실습 전</span></div>

      <!-- Week 2 · 직무연수 -->
      <div class="cal-wk">W2</div>
      <div class="cal-day cal-free"><span class="cal-date cal-sun">10</span><span class="cal-lbl">자율 · 휴식</span></div>
      <div class="cal-day"><span class="cal-date">11</span><span class="cal-lbl">간호 직무 영어</span><span class="cal-sub">임상영어회화</span><span class="cal-sub">헤일리 화상영어 16–18시</span></div>
      <div class="cal-day"><span class="cal-date">12</span><span class="cal-lbl">간호 직무 영어</span><span class="cal-sub">임상영어회화</span><span class="cal-sub">헤일리 화상영어 16–18시</span></div>
      <div class="cal-day"><span class="cal-date">13</span><span class="cal-lbl">간호 직무 영어</span><span class="cal-sub">임상영어회화</span><span class="cal-sub">헤일리 화상영어 16–18시</span></div>
      <div class="cal-day"><span class="cal-date">14</span><span class="cal-lbl">간호 직무 영어</span><span class="cal-sub">임상영어회화</span><span class="cal-sub">헤일리 화상영어 16–18시</span></div>
      <div class="cal-day"><span class="cal-date">15</span><span class="cal-lbl">간호 직무 영어</span><span class="cal-sub">임상영어회화</span><span class="cal-sub">헤일리 화상영어 16–18시</span></div>
      <div class="cal-day cal-free"><span class="cal-date">16</span><span class="cal-lbl">자율 · 휴식</span></div>

      <!-- Week 3 · 병원실습 -->
      <div class="cal-wk">W3</div>
      <div class="cal-day cal-free"><span class="cal-date cal-sun">17</span><span class="cal-lbl">자율 · 휴식</span></div>
      <div class="cal-day cal-hl-indigo"><span class="cal-date">18</span><span class="cal-lbl">병원실습</span><span class="cal-sub">현장 직무 체험</span></div>
      <div class="cal-day cal-hl-indigo"><span class="cal-date">19</span><span class="cal-lbl">병원실습</span><span class="cal-sub">현장 직무 체험</span></div>
      <div class="cal-day cal-hl-indigo"><span class="cal-date">20</span><span class="cal-lbl">병원실습</span><span class="cal-sub">현장 직무 체험</span></div>
      <div class="cal-day cal-hl-indigo"><span class="cal-date">21</span><span class="cal-lbl">병원실습</span><span class="cal-sub">현장 직무 체험</span></div>
      <div class="cal-day cal-hl-indigo"><span class="cal-date">22</span><span class="cal-lbl">병원실습</span><span class="cal-sub">현장 직무 체험</span></div>
      <div class="cal-day cal-free"><span class="cal-date">23</span><span class="cal-lbl">자율 · 휴식</span></div>

      <!-- Week 4 · 병원실습 -->
      <div class="cal-wk">W4</div>
      <div class="cal-day cal-free"><span class="cal-date cal-sun">24</span><span class="cal-lbl">자율 · 휴식</span></div>
      <div class="cal-day cal-hl-indigo"><span class="cal-date">25</span><span class="cal-lbl">병원실습</span><span class="cal-sub">현장 직무 체험</span></div>
      <div class="cal-day cal-hl-indigo"><span class="cal-date">26</span><span class="cal-lbl">병원실습</span><span class="cal-sub">현장 직무 체험</span></div>
      <div class="cal-day cal-hl-indigo"><span class="cal-date">27</span><span class="cal-lbl">병원실습</span><span class="cal-sub">현장 직무 체험</span></div>
      <div class="cal-day cal-hl-indigo"><span class="cal-date">28</span><span class="cal-lbl">병원실습</span><span class="cal-sub">현장 직무 체험</span></div>
      <div class="cal-day cal-hl-red"><span class="cal-date">29</span><span class="cal-emoji"><span class="pic pic-party"></span></span><span class="cal-lbl">인턴쉽 발표<br/>· 수료식</span></div>
      <div class="cal-day cal-free"><span class="cal-date">30</span><span class="cal-lbl">자율 · 휴식</span></div>

      <!-- Week 5 · 수료·귀국 -->
      <div class="cal-wk">W5</div>
      <div class="cal-day cal-free"><span class="cal-date cal-sun">31</span><span class="cal-lbl">자율 · 휴식</span></div>
      <div class="cal-day cal-hl-cyan"><span class="cal-date">2/1</span><span class="cal-emoji"><span class="pic pic-users"></span></span><span class="cal-lbl">실습 발표</span><span class="cal-sub">헤일리 간호 영어 실습</span></div>
      <div class="cal-day cal-hl-red"><span class="cal-date">2/2</span><span class="cal-emoji"><span class="pic pic-award"></span></span><span class="cal-lbl">최종 수료식</span><span class="cal-sub">공항 이동</span></div>
      <div class="cal-day cal-hl-green"><span class="cal-date">2/3</span><span class="cal-emoji"><span class="pic pic-plane-landing"></span></span><span class="cal-lbl">인천공항 도착</span><span class="cal-sub">프로그램 종료</span></div>
      <div class="cal-day cal-off"><span class="cal-date">2/4</span></div>
      <div class="cal-day cal-off"><span class="cal-date">2/5</span></div>
      <div class="cal-day cal-off"><span class="cal-date">2/6</span></div>
    </div>

    <div class="cal-notes r d5">
      <div class="cal-note"><span class="cal-note-icon">₱</span><span><b>연장 1박 ₱1,200</b> · 식사 포함</span></div>
      <div class="cal-note"><span class="cal-note-icon"><span class="pic pic-calendar"></span></span><span>헤일리 화상영어 <b>그룹1 16–17시 · 그룹2 17–18시</b></span></div>
      <div class="cal-note"><span class="cal-note-icon"><span class="pic pic-bar-chart"></span></span><span>각 과목 출석 <b>80% 미달</b> 시 수료 불가</span></div>
      <div class="cal-note"><span class="cal-note-icon"><span class="pic pic-heart-pulse"></span></span><span>병결은 <b>간호사 확인증 → 담당 선생님 제출</b></span></div>
    </div>
  </div>

  <style>
    .cal-page {
      background: linear-gradient(180deg, #eef4fc 0%, #f8fbff 50%, #ffffff 100%);
    }
    .cal-page .slide-inner { display: flex; flex-direction: column; gap: clamp(0.9rem, calc(2 * var(--vh)), 1.4rem); height: 100%; }

    .cal-page .cal-head {
      display: flex; justify-content: space-between; align-items: end; gap: 2rem;
      padding-bottom: 14px; border-bottom: 1px solid rgba(37, 99, 235, 0.18);
    }
    .cal-page .cal-head h2 {
      font-family: 'Fraunces', serif; font-style: italic; font-weight: 500;
      font-size: clamp(2.3rem, calc(4.6 * var(--vw)), 3.4rem); letter-spacing: -0.03em; line-height: 0.95;
      color: #0f1a30;
    }
    .cal-page .cal-meta {
      display: flex; flex-direction: column; gap: 6px;
      padding: 12px 16px;
      background: #fff;
      border: 1px solid rgba(37, 99, 235, 0.18);
      border-radius: 10px;
      font-size: 0.8rem; color: #374151;
      box-shadow: 0 6px 18px -8px rgba(37, 99, 235, 0.18);
    }
    .cal-page .cal-meta-row { display: flex; align-items: center; gap: 8px; }
    .cal-page .cal-meta-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }

    .cal-page .cal-grid {
      display: grid;
      grid-template-columns: 56px repeat(7, 1fr);
      grid-template-rows: auto repeat(5, 1fr);
      gap: 6px;
      flex: 1;
      min-height: 0;
    }

    .cal-page .cal-dow {
      display: flex; align-items: center; justify-content: center;
      padding: 8px 4px;
      background: #2563eb;
      color: #fff;
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.05em;
      border-radius: 6px;
    }
    .cal-page .cal-dow:first-child {
      background: #1e3a8a;
      font-family: 'Fraunces', serif; font-style: italic; font-weight: 500;
      font-size: 0.85rem;
    }

    .cal-page .cal-wk {
      display: flex; align-items: center; justify-content: center;
      background: linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%);
      color: #fff;
      font-family: 'Fraunces', serif; font-style: italic; font-weight: 500;
      font-size: 1.05rem;
      border-radius: 8px;
      letter-spacing: -0.02em;
    }

    .cal-page .cal-day {
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      gap: 4px;
      padding: 10px 6px;
      background: #fff;
      border: 1px solid rgba(37, 99, 235, 0.12);
      border-radius: 8px;
      box-shadow: 0 4px 12px -8px rgba(37, 99, 235, 0.15);
      min-height: 0;
      text-align: center;
    }
    .cal-page .cal-day .cal-lbl {
      font-size: 0.78rem;
      font-weight: 700;
      color: #374151;
      line-height: 1.25;
    }
    .cal-page .cal-day .cal-emoji {
      font-size: 1.1rem;
      line-height: 1;
    }

    .cal-page .cal-free {
      background: repeating-linear-gradient(45deg, #f8fafc 0 6px, #f1f5f9 6px 12px);
      border-style: dashed;
      border-color: #cbd5e1;
    }
    .cal-page .cal-free .cal-lbl { color: #94a3b8; font-weight: 600; }

    .cal-page .cal-hl-green { background: linear-gradient(180deg, #ecfdf5 0%, #fff 100%); border-color: #10b981; }
    .cal-page .cal-hl-green .cal-lbl { color: #047857; }
    .cal-page .cal-hl-blue { background: linear-gradient(180deg, #eff6ff 0%, #fff 100%); border-color: #2563eb; }
    .cal-page .cal-hl-blue .cal-lbl { color: #1e40af; }
    .cal-page .cal-hl-amber { background: linear-gradient(180deg, #fffbeb 0%, #fff 100%); border-color: #f59e0b; }
    .cal-page .cal-hl-amber .cal-lbl { color: #b45309; }
    .cal-page .cal-hl-purple { background: linear-gradient(180deg, #f5f3ff 0%, #fff 100%); border-color: #8b5cf6; }
    .cal-page .cal-hl-purple .cal-lbl { color: #6d28d9; }
    .cal-page .cal-hl-red { background: linear-gradient(180deg, #fef2f2 0%, #fff 100%); border-color: #dc2626; }
    .cal-page .cal-hl-red .cal-lbl { color: #b91c1c; }
    .cal-page .cal-hl-pink { background: linear-gradient(180deg, #fdf2f8 0%, #fff 100%); border-color: #ec4899; }
    .cal-page .cal-hl-pink .cal-lbl { color: #be185d; }
    .cal-page .cal-hl-cyan { background: linear-gradient(180deg, #ecfeff 0%, #fff 100%); border-color: #06b6d4; }
    .cal-page .cal-hl-cyan .cal-lbl { color: #0e7490; }
    .cal-page .cal-hl-orange { background: linear-gradient(135deg, #fff7ed 0%, #fffbeb 100%); border-color: #ea580c; }
    .cal-page .cal-hl-orange .cal-lbl { color: #c2410c; font-size: 0.85rem; }
    .cal-page .cal-hl-orange .cal-emoji { font-size: 1.4rem; }
    .cal-page .cal-hl-indigo { background: linear-gradient(180deg, #eef2ff 0%, #fff 100%); border-color: #6366f1; }
    .cal-page .cal-hl-indigo .cal-lbl { color: #4338ca; }
    .cal-page .cal-span-3 { grid-column: span 3; flex-direction: row; gap: 12px; }

    .cal-page .cal-day { position: relative; }
    .cal-page .cal-meta { gap: 4px; padding: 9px 14px; }
    .cal-page .cal-date { position: absolute; top: 6px; left: 9px; font-size: 0.72rem; font-weight: 800; color: #1e3a8a; font-variant-numeric: tabular-nums; }
    .cal-page .cal-date.cal-sun { color: #dc2626; }
    .cal-page .cal-off { background: transparent; border-style: dashed; border-color: #e2e8f0; box-shadow: none; }
    .cal-page .cal-off .cal-date { color: #cbd5e1; }
    .cal-page .cal-day .cal-sub { font-size: 0.68rem; color: #64748b; font-weight: 600; }

    .cal-page .cal-notes {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 10px;
    }
    .cal-page .cal-note {
      display: flex; align-items: center; gap: 10px;
      padding: 10px 12px;
      background: #fff;
      border: 1px solid rgba(37, 99, 235, 0.15);
      border-radius: 8px;
      font-size: 0.76rem;
      color: #374151;
      line-height: 1.4;
      box-shadow: 0 4px 12px -8px rgba(37, 99, 235, 0.15);
    }
    .cal-page .cal-note-icon {
      width: 28px; height: 28px;
      display: flex; align-items: center; justify-content: center;
      background: #eff6ff;
      border-radius: 6px;
      font-size: 0.85rem;
      font-weight: 800;
      color: #2563eb;
      flex-shrink: 0;
    }

    @media (max-width: 1000px) {
      .cal-page .cal-grid { grid-template-columns: 40px repeat(7, 1fr); }
      .cal-page .cal-notes { grid-template-columns: repeat(2, 1fr); }
    }
    @media (max-width: 700px) { .cal-page .cal-day { padding-top: 26px; } .cal-page .cal-meta-row { flex-wrap: wrap; } }
  </style>
</section>
`);
