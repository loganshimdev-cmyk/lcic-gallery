/* 12쪽 · 아래 첫 줄과 마지막 줄은 건드리지 마세요. 그 사이 HTML만 고치면 됩니다. */
addSlide(`
<section class="slide rules-waiver" id="s14" data-slide="12">
  <span class="section-stamp">Dormitory · No. 04</span>
  <span class="page-marker"><span>Chapter V</span><span class="rule"></span><span class="pg">12</span></span>
  <div class="slide-inner">
    <div class="rw-head">
      <div>
        <div class="kicker r d1">Living Rules · No Overnight Stay</div>
        <h2 class="r d2">생활 규칙 &amp; 외박 금지.</h2>
      </div>
      <p class="lead r d3">통금 22:00 · <b style="color:#b91c1c;">외박 금지</b> · 매일 밤 기숙사 입실</p>
    </div>

    <div class="rw-body">
      <!-- LEFT: 3 compact rule columns -->
      <div class="rw-rules r d3">
        <div class="rw-rule">
          <div class="rw-rule-head"><span class="rw-icon"><span class="pic pic-home"></span></span><h3>외출 · 외박</h3></div>
          <ul>
            <li>· 통금 <b>밤 10시</b> (주중·주말 동일)</li>
            <li>· 당일 투어는 통금 전 입실</li>
            <li>· <b style="color:#b91c1c;">외박 금지</b> (주말 포함 모든 날)</li>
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

      <!-- RIGHT: 외박 금지 안내 -->
      <div class="rw-ban r d4">
        <div class="rw-ban-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(5.4 5.4) scale(0.55)"><path d="M2 20v-8h20v8"/><path d="M2 12V5"/><path d="M22 12v-3a2 2 0 0 0-2-2H10v5"/><circle cx="6" cy="9" r="2"/><path d="M2 17h20"/></g><circle cx="12" cy="12" r="10.5"/><line x1="4.6" y1="4.6" x2="19.4" y2="19.4"/></svg>
        </div>
        <div class="rw-ban-en">No Overnight Stay</div>
        <div class="rw-ban-title">외박 금지</div>
        <p class="rw-ban-sub">연수 기간 동안 <b>외박은 허용되지 않습니다.</b></p>
        <ul class="rw-ban-list">
          <li><span class="x">✕</span>금·토요일, 주말을 포함한 <b>모든 날 외박 불가</b></li>
          <li><span class="o">✓</span>당일 외출·투어는 <b>밤 10시 전</b> 기숙사 입실</li>
        </ul>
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

    .rules-waiver .rw-ban {
      position: relative;
      background: linear-gradient(180deg, #fff5f5 0%, #fff 100%);
      border: 3px solid #dc2626;
      border-radius: 10px;
      padding: clamp(1.2rem, calc(2.4 * var(--vw)), 2rem);
      display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center;
      gap: clamp(0.5rem, calc(1.2 * var(--vh)), 0.9rem);
      box-shadow: 0 14px 32px -16px rgba(220, 38, 38, 0.45);
      min-height: 0; min-width: 0;
    }
    .rules-waiver .rw-ban-icon {
      width: clamp(64px, calc(8 * var(--vw)), 110px); height: clamp(64px, calc(8 * var(--vw)), 110px);
      color: #dc2626;
    }
    .rules-waiver .rw-ban-icon svg { width: 100%; height: 100%; display: block; }
    .rules-waiver .rw-ban-en {
      font-family: 'Fraunces', serif; font-style: italic; font-weight: 500;
      font-size: clamp(1rem, calc(1.6 * var(--vw)), 1.35rem); color: #b91c1c; letter-spacing: 0.02em;
    }
    .rules-waiver .rw-ban-title {
      font-size: clamp(3rem, calc(7.2 * var(--vw)), 6rem); font-weight: 900; line-height: 1;
      letter-spacing: -0.03em; color: #fff;
      background: #dc2626; padding: 0.12em 0.4em 0.16em; border-radius: 8px;
      box-shadow: 0 10px 24px -10px rgba(220, 38, 38, 0.6);
    }
    .rules-waiver .rw-ban-sub {
      font-size: clamp(1rem, calc(1.5 * var(--vw)), 1.3rem); color: #7f1d1d; font-weight: 600; line-height: 1.45;
    }
    .rules-waiver .rw-ban-sub b { font-weight: 900; }
    .rules-waiver .rw-ban-list {
      list-style: none; padding: 0; margin: 0;
      display: flex; flex-direction: column; gap: 6px; text-align: left;
      font-size: clamp(0.85rem, calc(1.1 * var(--vw)), 1rem); color: #374151; line-height: 1.45;
      border-top: 1px dashed rgba(220, 38, 38, 0.35); padding-top: clamp(0.5rem, calc(1.2 * var(--vh)), 0.9rem);
    }
    .rules-waiver .rw-ban-list li { display: flex; gap: 8px; align-items: baseline; }
    .rules-waiver .rw-ban-list .x { color: #dc2626; font-weight: 900; flex: none; }
    .rules-waiver .rw-ban-list .o { color: #047857; font-weight: 900; flex: none; }
    .rules-waiver .rw-ban-list b { color: var(--ink); }
  </style>
</section>
`);
