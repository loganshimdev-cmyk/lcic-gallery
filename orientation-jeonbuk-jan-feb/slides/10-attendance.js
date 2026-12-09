/* 10쪽 · 아래 첫 줄과 마지막 줄은 건드리지 마세요. 그 사이 HTML만 고치면 됩니다. */
addSlide(`
<section class="slide" id="s-attendance" data-slide="10">
  <span class="section-stamp">CELS · No. 02</span>
  <span class="page-marker"><span>Chapter II</span><span class="rule"></span><span class="pg">10</span></span>
  <div class="slide-inner" style="gap: clamp(1rem, calc(2.5 * var(--vh)), 1.8rem);">
    <div style="display: flex; justify-content: space-between; align-items: end; padding-bottom: 14px; border-bottom: 2px solid var(--ink);">
      <div>
        <div class="kicker r d1">Attendance &amp; Communication</div>
        <h2 class="r d2" style="font-family: 'Fraunces', serif; font-style: italic; font-weight: 500; font-size: clamp(2.5rem, calc(5 * var(--vw)), 3.8rem); letter-spacing: -0.03em;">출석 &amp; 소통.</h2>
      </div>
      <p class="lead r d3" style="max-width: 320px; text-align: right; font-size: 0.85rem;">출석률 80% 미만 = 수료증 미발급</p>
    </div>

    <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: clamp(1rem, calc(2.5 * var(--vw)), 2rem); flex: 1;">
      <div class="r d3" style="background: var(--paper-warm); padding: clamp(1.2rem, calc(2 * var(--vw)), 1.6rem); border-top: 3px solid var(--accent); display: flex; flex-direction: column; gap: 12px;">
        <div class="kicker">출석 규정 · Attendance</div>
        <h3 style="font-size: clamp(1rem, calc(1.3 * var(--vw)), 1.15rem); font-weight: 800;">매 수업 출석 체크</h3>
        <ul style="list-style: none; display: flex; flex-direction: column; gap: 8px; font-size: 0.82rem; color: var(--text-dim); line-height: 1.55; flex: 1;">
          <li>· 강사가 수업 시작 시 출석 체크</li>
          <li>· <b>출석률 80% 이상</b> 시 수료증 발급</li>
          <li>· 정당한 사유 없는 결석은 모두 무단 결석</li>
        </ul>
      </div>

      <div class="r d4" style="background: #fee2e2; padding: clamp(1.2rem, calc(2 * var(--vw)), 1.6rem); border-top: 3px solid #dc2626; display: flex; flex-direction: column; gap: 12px;">
        <div class="kicker" style="color: #991b1b;">지각·결석 · Late/Absent</div>
        <h3 style="font-size: clamp(1rem, calc(1.3 * var(--vw)), 1.15rem); font-weight: 800; color: #7f1d1d;">페널티 규정</h3>
        <ul style="list-style: none; display: flex; flex-direction: column; gap: 8px; font-size: 0.82rem; color: #7f1d1d; line-height: 1.55; flex: 1;">
          <li>· <b>지각 3회</b> = 결석 1회 처리</li>
          <li>· <b>사유 결석 3회</b> = 결석 1회 처리</li>
          <li>· 무단 결석은 출석률 즉시 차감</li>
          <li>· 병결 시 진단서 제출 → 출석 인정</li>
        </ul>
      </div>

      <div class="r d5" style="background: var(--accent); color: #fff; padding: clamp(1.2rem, calc(2 * var(--vw)), 1.6rem); display: flex; flex-direction: column; gap: 12px;">
        <div class="kicker" style="color: var(--accent-light);">소통 채널 · Contact</div>
        <h3 style="font-size: clamp(1rem, calc(1.3 * var(--vw)), 1.15rem); font-weight: 800; color: #fff;">강사·학사 담당자 연락</h3>
        <ul style="list-style: none; display: flex; flex-direction: column; gap: 8px; font-size: 0.82rem; color: rgba(255,255,255,0.92); line-height: 1.55; flex: 1;">
          <li>· 강사 메시지는 <b>학생 포털</b>로 송수신</li>
          <li>· 학사 디렉터 면담 신청 → <b>어학관 3층 사무실</b></li>
          <li>· 수업 관련 사항 · 수업 시간 내 분실물 문의 → <b>어학관 3층 사무실</b></li>
          <li>· 수업 신청 · 변경 → <b>어학관 3층 사무실</b></li>
        </ul>
      </div>
    </div>
  </div>
</section>
`);
