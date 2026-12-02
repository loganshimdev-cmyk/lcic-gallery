/* 13쪽 · 아래 첫 줄과 마지막 줄은 건드리지 마세요. 그 사이 HTML만 고치면 됩니다. */
addSlide(`
<section class="slide rules-waiver" id="s14" data-slide="13">
  <span class="section-stamp">Dormitory · No. 04</span>
  <span class="page-marker"><span>Chapter V</span><span class="rule"></span><span class="pg">13</span></span>
  <div class="slide-inner">
    <div class="rw-head">
      <div>
        <div class="kicker r d1">Living Rules · Overnight Pass</div>
        <h2 class="r d2">생활 규칙 &amp; 외박 신청.</h2>
      </div>
      <p class="lead r d3">통금 22:00 · 외박은 금·토요일 밤만 · 사전 신청 · 승인 필수</p>
    </div>

    <div class="rw-body">
      <!-- LEFT: 3 compact rule columns -->
      <div class="rw-rules r d3">
        <div class="rw-rule">
          <div class="rw-rule-head"><span class="rw-icon"><span class="pic pic-home"></span></span><h3>외출 · 외박</h3></div>
          <ul>
            <li>· 통금 <b>밤 10시</b> (주중·주말 동일)</li>
            <li>· 당일 투어는 통금 전 입실</li>
            <li>· <b>외박은 금·토요일 밤만</b> (평일·일요일 밤 불가)</li>
            <li>· <b>지정 여행사</b>(CEBUBU · HIS Cebu) 예약 필수</li>
            <li>· 신청은 <b>그 주 목요일까지</b> · 승인 후 외박 → 우측 매뉴얼</li>
          </ul>
        </div>
        <div class="rw-rule">
          <div class="rw-rule-head"><span class="rw-icon"><span class="pic pic-shirt"></span></span><h3>강의실 복장</h3></div>
          <ul>
            <li>· 모자·두건 금지 (종교 목적 제외)</li>
            <li>· 민소매·핫팬츠·무릎 위 반바지 금지</li>
            <li>· 비속어 의류·슬리퍼·레깅스 금지</li>
          </ul>
        </div>
        <div class="rw-rule rw-rule-warn">
          <div class="rw-rule-head"><span class="rw-icon"><span class="pic pic-alert pic-warn"></span></span><h3>금지 행위</h3></div>
          <ul>
            <li>· 기숙사 내·주변 음주·흡연 불가</li>
            <li class="rw-warn">※ 1회 경고 / 2회 즉시 퇴교</li>
            <li>· 이성 유닛 출입 · 폭행 · 폭언</li>
            <li class="rw-warn">※ 경고 없이 즉시 퇴교</li>
          </ul>
        </div>
      </div>

      <!-- RIGHT: Overnight pass (Travel Waiver) manual -->
      <div class="rw-waiver r d4">
        <div class="rw-waiver-head">
          <span class="rw-badge"><span class="pic pic-book-open"></span> 매뉴얼</span>
          <h3>외박 신청 방법</h3>
          <p><b>금~토 · 토~일 밤만</b> 가능. 지정 여행사 예약 → 학생 포털 Travel Waiver 신청 → <b>승인</b> 후 외박 가능. 신청은 <b>그 주 목요일까지</b>(필리핀 시간).</p>
        </div>
        <div class="rw-steps">
          <div class="rw-step">
            <div class="rw-step-num">1</div>
            <div class="rw-step-img" style="background-image: url('../assets/life-guide/travel-waiver-2-requests.png');"></div>
            <div class="rw-step-cap">
              <b>Home → Requests → Travel Waiver "+ New request"</b>
              <span>lcic-campus.com/login 로그인 후 Requests 화면에서 신청</span>
            </div>
          </div>
          <div class="rw-step">
            <div class="rw-step-num">2</div>
            <div class="rw-step-img" style="background-image: url('../assets/life-guide/travel-waiver-3-form.png');"></div>
            <div class="rw-step-cap">
              <b>여행 정보 입력 후 Submit request</b>
              <span>기간 · 동행자 · 여행사 · 호텔 · 첨부(PDF·사진)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <style>
    .rules-waiver .slide-inner { display: flex; flex-direction: column; gap: clamp(0.9rem, calc(2 * var(--vh)), 1.4rem); height: 100%; }
    .rules-waiver .rw-head {
      display: flex; justify-content: space-between; align-items: end; gap: 2rem;
      padding-bottom: 14px; border-bottom: 2px solid var(--ink);
    }
    .rules-waiver .rw-head h2 {
      font-family: 'Fraunces', serif; font-style: italic; font-weight: 500;
      font-size: clamp(2.3rem, calc(4.6 * var(--vw)), 3.4rem); letter-spacing: -0.03em; line-height: 0.95;
    }
    .rules-waiver .rw-head .lead { max-width: 340px; text-align: right; font-size: 0.85rem; color: var(--text-dim); }

    .rules-waiver .rw-body {
      display: grid;
      grid-template-columns: 1fr 1.15fr;
      gap: clamp(1rem, calc(2.2 * var(--vw)), 1.8rem);
      flex: 1;
      min-height: 0;
    }

    .rules-waiver .rw-rules {
      display: flex; flex-direction: column;
      gap: clamp(0.7rem, calc(1.2 * var(--vw)), 1rem);
      min-height: 0;
    }
    .rules-waiver .rw-rule {
      background: #fff;
      padding: clamp(0.9rem, calc(1.4 * var(--vw)), 1.2rem);
      border-left: 3px solid var(--accent);
      flex: 1;
      min-height: 0;
      display: flex; flex-direction: column; gap: 6px;
    }
    .rules-waiver .rw-rule-warn { border-left-color: #dc2626; background: #fef2f2; }
    .rules-waiver .rw-rule-head {
      display: flex; align-items: center; gap: 8px;
      padding-bottom: 4px;
      border-bottom: 1px solid var(--rule);
    }
    .rules-waiver .rw-icon { font-size: 1.1rem; }
    .rules-waiver .rw-rule h3 { font-size: clamp(0.92rem, calc(1.15 * var(--vw)), 1.05rem); font-weight: 800; color: var(--ink); }
    .rules-waiver .rw-rule-warn h3 { color: #7f1d1d; }
    .rules-waiver .rw-rule ul {
      list-style: none; padding: 0; margin: 0;
      display: flex; flex-direction: column; gap: 4px;
      font-size: 0.78rem; line-height: 1.5; color: var(--text-dim);
    }
    .rules-waiver .rw-rule-warn ul li { color: #78350f; }
    .rules-waiver .rw-warn { color: #b91c1c !important; font-weight: 700; }

    .rules-waiver .rw-waiver {
      background: linear-gradient(180deg, #eef4fc 0%, #fff 100%);
      border: 1px solid rgba(37, 99, 235, 0.18);
      padding: clamp(1.2rem, calc(2 * var(--vw)), 1.6rem);
      display: flex; flex-direction: column; gap: 14px;
      box-shadow: 0 8px 24px -12px rgba(37, 99, 235, 0.18);
      min-height: 0;
    }
    .rules-waiver .rw-waiver-head { display: flex; flex-direction: column; gap: 8px; }
    .rules-waiver .rw-badge {
      display: inline-block; align-self: flex-start;
      padding: 4px 10px;
      background: #2563eb; color: #fff;
      font-size: 0.7rem; letter-spacing: 0.1em; font-weight: 800; text-transform: uppercase;
      border-radius: 4px;
    }
    .rules-waiver .rw-waiver-head h3 {
      font-family: 'Fraunces', serif; font-style: italic; font-weight: 500;
      font-size: clamp(1.3rem, calc(2 * var(--vw)), 1.7rem); color: #0f1a30; letter-spacing: -0.02em;
    }
    .rules-waiver .rw-waiver-head p {
      font-size: 0.82rem; color: #374151; line-height: 1.5;
    }

    .rules-waiver .rw-steps {
      display: grid; grid-template-columns: 1fr 1fr;
      gap: clamp(0.8rem, calc(1.4 * var(--vw)), 1.2rem);
      flex: 1;
      min-height: 0;
    }
    .rules-waiver .rw-step {
      position: relative;
      background: #fff;
      border: 1px solid rgba(37, 99, 235, 0.15);
      border-radius: 8px;
      padding: 10px;
      display: flex; flex-direction: column; gap: 8px;
      min-height: 0; min-width: 0;
      box-shadow: 0 6px 16px -10px rgba(37, 99, 235, 0.2);
    }
    .rules-waiver .rw-step-num {
      position: absolute; top: -12px; left: 10px;
      width: 28px; height: 28px;
      background: #2563eb; color: #fff;
      display: flex; align-items: center; justify-content: center;
      font-family: 'Fraunces', serif; font-style: italic; font-weight: 600;
      font-size: 1rem;
      border-radius: 50%;
      box-shadow: 0 4px 10px rgba(37, 99, 235, 0.3), 0 0 0 3px #fff;
    }
    .rules-waiver .rw-step-img {
      flex: 1;
      background-size: contain;
      background-position: center;
      background-repeat: no-repeat;
      background-color: #f8fafc;
      border: 1px solid #e5e7eb;
      border-radius: 4px;
      min-height: 0;
    }
    .rules-waiver .rw-step-cap {
      display: flex; flex-direction: column; gap: 2px;
      padding: 4px 2px 2px;
    }
    .rules-waiver .rw-step-cap b {
      font-size: 0.8rem; font-weight: 800; color: var(--ink); line-height: 1.3;
    }
    .rules-waiver .rw-step-cap span {
      font-size: 0.72rem; color: var(--text-dim); line-height: 1.4;
    }
  </style>
</section>
`);
