/* 15쪽 · 아래 첫 줄과 마지막 줄은 건드리지 마세요. 그 사이 HTML만 고치면 됩니다. */
addSlide(`
<section class="slide dorm-life-v2" id="s11" data-slide="15">
  <span class="section-stamp">Dormitory · No. 01</span>
  <span class="page-marker"><span>Chapter VI</span><span class="rule"></span><span class="pg">15</span></span>
  <div class="slide-inner">
    <div class="dl-head">
      <div>
        <div class="kicker r d1">Dorm Living Guide</div>
        <h2 class="r d2">기숙사 생활 안내.</h2>
      </div>
      <p class="lead r d3">함께 사는 4주 — 공용 공간과 생활 매너</p>
    </div>

    <div class="dl-body">
      <!-- Column 1: 공용 공간 / Shared Spaces -->
      <div class="dl-col dl-col-spaces r d3">
        <div class="dl-kicker"><span class="pic pic-landmark"></span> 공용 공간 · Shared Spaces</div>
        <h3>층별 공용 공간 안내</h3>
        <div class="dl-floors">
          <div class="dl-floor"><span class="dl-lvl">5F</span><span>샤워실 · 공용 목욕탕 · 사우나 · 노천탕</span></div>
          <div class="dl-floor"><span class="dl-lvl">1F</span><span>자습실 · 라운지</span></div>
          <div class="dl-floor"><span class="dl-lvl">모든 층</span><span>세탁실 · 화장실</span></div>
        </div>
        <ul class="dl-list">
          <li>· 사용 후 본인 물건 즉시 회수</li>
          <li>· 사용 시간대 양보 · 줄서기 매너</li>
          <li>· 시설 고장은 House Parents에 즉시 신고</li>
        </ul>
      </div>

      <!-- Column 2: 룸메이트 · 생활 매너 / Roommate -->
      <div class="dl-col dl-col-room r d4">
        <div class="dl-kicker"><span class="pic pic-users"></span> 룸메이트 · Roommate</div>
        <h3>함께 쓰는 공간 매너</h3>
        <ul class="dl-list">
          <li>· 1인실이라도 <b>옆방 배려</b> 필수</li>
          <li>· 밤 <b>11시 이후 조용히</b> (통화 최소화)</li>
          <li>· 공용 화장실·샤워실 사용 후 정돈</li>
          <li>· 갈등 시 <b>학생매니저에 즉시 상담</b></li>
          <li>· 타인 물건 무단 사용 금지</li>
        </ul>
        <div class="dl-callout">
          <span class="dl-callout-icon pic pic-bell"></span>
          <div><b>24시간 House Parents 상주</b></div>
        </div>
      </div>

      <!-- Column 3: 기본 규칙 / Rules & Services -->
      <div class="dl-col dl-col-rules r d5">
        <div class="dl-kicker" style="color: var(--accent-light);"><span class="pic pic-clipboard"></span> 기본 규칙 · Rules</div>
        <h3>세탁 · 인터넷</h3>
        <ul class="dl-list">
          <li>· 세탁기·짤순이(탈수기) <b>무료</b> 사용 (세제 본인 준비)</li>
          <li>· 세탁 대행 서비스: <b>50 페소 / kg</b></li>
          <li>· 건조기는 없음 · 자연 건조 후 즉시 회수</li>
        </ul>
        <div class="dl-wifi">
          <div class="dl-wifi-lbl"><span class="pic pic-wifi"></span> Campus Wi-Fi (무료)</div>
          <div class="dl-wifi-row"><span>SSID</span><b>LCIC-Student</b></div>
          <div class="dl-wifi-row"><span>비밀번호</span><b>입소 시 안내</b></div>
        </div>
      </div>
    </div>
  </div>

  <style>
    .dorm-life-v2 .slide-inner { display: flex; flex-direction: column; gap: clamp(1rem, calc(2.2 * var(--vh)), 1.6rem); height: 100%; }

    .dorm-life-v2 .dl-head {
      display: flex; justify-content: space-between; align-items: end; gap: 2rem;
      padding-bottom: 14px; border-bottom: 2px solid var(--ink);
    }
    .dorm-life-v2 .dl-head h2 {
      font-family: 'Fraunces', serif; font-style: italic; font-weight: 500;
      font-size: clamp(2.5rem, calc(5 * var(--vw)), 3.8rem); letter-spacing: -0.03em; line-height: 0.95;
    }
    .dorm-life-v2 .dl-head .lead {
      max-width: 340px; text-align: right; font-size: 0.85rem; color: var(--text-dim);
    }

    .dorm-life-v2 .dl-body {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: clamp(1rem, calc(2.2 * var(--vw)), 1.6rem);
      flex: 1;
      min-height: 0;
    }

    .dorm-life-v2 .dl-col {
      padding: clamp(1.2rem, calc(2 * var(--vw)), 1.6rem);
      display: flex; flex-direction: column; gap: 12px;
      min-height: 0;
    }
    .dorm-life-v2 .dl-col-spaces {
      background: #fff;
      border-top: 3px solid var(--accent);
      box-shadow: 0 8px 24px -12px rgba(20, 30, 55, 0.12);
    }
    .dorm-life-v2 .dl-col-room {
      background: var(--paper-warm);
      border-top: 3px solid var(--accent-mid);
    }
    .dorm-life-v2 .dl-col-rules {
      background: var(--accent);
      color: #fff;
      border-top: 3px solid var(--accent-deep);
    }
    .dorm-life-v2 .dl-col-rules h3 { color: #fff; }

    .dorm-life-v2 .dl-kicker {
      font-size: 0.7rem;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      font-weight: 700;
      color: var(--accent);
    }
    .dorm-life-v2 .dl-col-rules .dl-kicker { color: var(--accent-light); }

    .dorm-life-v2 .dl-col h3 {
      font-size: clamp(1rem, calc(1.3 * var(--vw)), 1.18rem);
      font-weight: 800;
      letter-spacing: -0.01em;
      color: var(--ink);
    }

    .dorm-life-v2 .dl-list {
      list-style: none; padding: 0; margin: 0;
      display: flex; flex-direction: column; gap: 7px;
      font-size: 0.8rem;
      line-height: 1.55;
      color: var(--text-dim);
    }
    .dorm-life-v2 .dl-col-room .dl-list { color: #4a4a4a; }
    .dorm-life-v2 .dl-col-rules .dl-list { color: rgba(255,255,255,0.92); }

    .dorm-life-v2 .dl-floors {
      display: flex; flex-direction: column; gap: 6px;
      padding: 10px 12px;
      background: var(--paper-warm);
      border-left: 3px solid var(--accent-light);
    }
    .dorm-life-v2 .dl-floor {
      display: flex; align-items: center; gap: 10px;
      font-size: 0.78rem;
      color: var(--text-dim);
    }
    .dorm-life-v2 .dl-lvl {
      font-family: 'Fraunces', serif; font-style: italic; font-weight: 500;
      color: var(--accent);
      font-size: 0.95rem;
      letter-spacing: -0.02em;
      min-width: 60px;
      flex-shrink: 0;
    }

    .dorm-life-v2 .dl-callout {
      display: flex; align-items: center; gap: 10px;
      padding: 10px 12px;
      margin-top: auto;
      background: rgba(44, 74, 115, 0.06);
      border-left: 3px solid var(--accent);
      font-size: 0.78rem;
      line-height: 1.45;
    }
    .dorm-life-v2 .dl-callout b { display: block; color: var(--ink); margin-bottom: 2px; }
    .dorm-life-v2 .dl-callout span { color: var(--text-dim); }
    .dorm-life-v2 .dl-callout-icon { font-size: 1.4rem; }

    .dorm-life-v2 .dl-wifi {
      margin-top: auto;
      padding: 12px;
      background: rgba(255,255,255,0.1);
      border: 1px dashed rgba(255,255,255,0.25);
      border-radius: 6px;
      display: flex; flex-direction: column; gap: 6px;
    }
    .dorm-life-v2 .dl-wifi-lbl {
      font-size: 0.78rem;
      font-weight: 800;
      color: #fff;
      letter-spacing: 0.02em;
    }
    .dorm-life-v2 .dl-wifi-row {
      display: flex; justify-content: space-between; align-items: center;
      font-size: 0.78rem;
      padding-top: 4px;
      border-top: 1px solid rgba(255,255,255,0.12);
    }
    .dorm-life-v2 .dl-wifi-row span { color: rgba(255,255,255,0.7); }
    .dorm-life-v2 .dl-wifi-row b {
      font-family: 'SF Mono', Consolas, monospace;
      color: var(--accent-light);
      letter-spacing: 0.02em;
    }
  </style>
</section>
`);
