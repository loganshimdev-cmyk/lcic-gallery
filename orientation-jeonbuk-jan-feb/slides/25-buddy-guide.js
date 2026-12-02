/* 25쪽 · 아래 첫 줄과 마지막 줄은 건드리지 마세요. 그 사이 HTML만 고치면 됩니다. */
addSlide(`
<section class="slide" id="s-buddy-guide" data-slide="25">
  <span class="section-stamp">Activities · No. 02</span>
  <span class="page-marker"><span>Chapter IX</span><span class="rule"></span><span class="pg">25</span></span>
  <div class="slide-inner" style="gap: clamp(1rem, calc(2.4 * var(--vh)), 1.6rem);">
    <div style="display: flex; justify-content: space-between; align-items: end; gap: 1.5rem; padding-bottom: 14px; border-bottom: 2px solid var(--ink);">
      <div>
        <div class="kicker r d1">Buddy System · How to Book</div>
        <h2 class="r d2" style="font-family: 'Fraunces', serif; font-style: italic; font-weight: 500; font-size: clamp(2.3rem, calc(4.6 * var(--vw)), 3.4rem); letter-spacing: -0.03em;">버디 신청 안내.</h2>
      </div>
      <p class="lead r d3" style="max-width: 360px; text-align: right; font-size: 0.85rem;">신청서 없이 <b>학생 포털에서 온라인 예약</b> · 1회 50분</p>
    </div>

    <div class="bg-cols" style="display: grid; grid-template-columns: 1.15fr 1fr 1fr; gap: clamp(1rem, calc(2.2 * var(--vw)), 1.8rem);">
      <!-- 신청 방법 -->
      <div class="r d3" style="background: var(--paper-warm); padding: clamp(1.2rem, calc(2 * var(--vw)), 1.6rem); border-top: 3px solid var(--accent); display: flex; flex-direction: column; gap: 12px;">
        <div class="kicker">신청 방법 · How to Book</div>
        <h3 style="font-size: clamp(1rem, calc(1.3 * var(--vw)), 1.15rem); font-weight: 800;">포털에서 4단계 예약</h3>
        <ol class="bg-steps">
          <li><span class="n">01</span><span><b>lcic-campus.com/login</b> 로그인<br/><small>서류 제출 때 쓴 계정 그대로</small></span></li>
          <li><span class="n">02</span><span>하단 메뉴 <b>Buddy</b> → <b>Book a Buddy</b></span></li>
          <li><span class="n">03</span><span><b>Open slots</b>에서 날짜·시간 선택 →<br/><b>Book 1:1</b> 또는 <b>Book 1:2</b></span></li>
          <li><span class="n">04</span><span>활동 고르고 <b>Confirm booking</b><br/><small>이때 만날 장소가 정해져요</small></span></li>
        </ol>
        <p class="bg-note">“No open slots” = 버디가 아직 시간을 안 연 것 → 조금 뒤 다시 확인</p>
      </div>

      <!-- 시기 -->
      <div class="r d4" style="background: #fff; border: 1px solid var(--rule-strong); border-top: 3px solid var(--accent); padding: clamp(1.2rem, calc(2 * var(--vw)), 1.6rem); display: flex; flex-direction: column; gap: 12px;">
        <div class="kicker">시기 · When</div>
        <h3 style="font-size: clamp(1rem, calc(1.3 * var(--vw)), 1.15rem); font-weight: 800;">평일 방과 후 · 50분</h3>
        <ul class="bg-list">
          <li><b>5교시</b> 16:10 — 17:00 <small>(붐빔)</small></li>
          <li><b>6교시</b> 17:10 — 18:00 <small>(한산)</small></li>
          <li>예약: 시작 <b>10분 전까지</b> (당일도 가능)</li>
          <li>취소: <b>전날까지만</b> · 당일엔 잠김 (페널티 참고)</li>
          <li>금요일 <b>Fun Activity</b>는 Event Guide 캘린더 확인</li>
        </ul>
      </div>

      <!-- 페널티 -->
      <div class="r d5" style="background: #fee2e2; padding: clamp(1.2rem, calc(2 * var(--vw)), 1.6rem); border-top: 3px solid #dc2626; display: flex; flex-direction: column; gap: 12px;">
        <div class="kicker" style="color: #991b1b;">페널티 · Penalty</div>
        <h3 style="font-size: clamp(1rem, calc(1.3 * var(--vw)), 1.15rem); font-weight: 800; color: #7f1d1d;">반복 취소 시 예약 제한</h3>
        <div class="bg-pen">
          <div><span>1회 취소</span><b>벌점 없음</b></div>
          <div><span>2회차 취소</span><b>1주간 예약 불가</b></div>
          <div><span>3회차 취소</span><b>1개월간 예약 불가</b></div>
        </div>
        <ul class="bg-list" style="color: #7f1d1d;">
          <li><b>당일 취소 불가</b> · 예약 후 <b>활동 변경 불가</b></li>
          <li>취소한 세션엔 가지 마세요 · <b>실수로 취소했다면 신고</b></li>
        </ul>
        <p class="bg-note" style="color: #7f1d1d; border-top-color: rgba(127,29,29,0.25);"><b>취소 방법</b> · Student Buddy → 해당 세션 <b>Show Details</b> → 사유 입력 → <b>Cancel Class</b> (버튼이 빨간색으로 바뀌면 취소 완료)</p>
      </div>
    </div>

    <!-- 출석 체크 -->
    <div class="r d6 bg-qr" style="display: flex; align-items: center; gap: clamp(1rem, calc(2 * var(--vw)), 1.6rem); background: var(--accent); color: #fff; padding: clamp(0.9rem, calc(1.6 * var(--vw)), 1.2rem) clamp(1.2rem, calc(2.2 * var(--vw)), 1.8rem);">
      <span class="pic pic-light pic-camera" style="font-size: 1.6rem;"></span>
      <div style="flex: 1; font-size: 0.82rem; line-height: 1.55; color: rgba(255,255,255,0.92);">
        <b style="color: #fff;">출석 체크 · QR</b> &nbsp; 시작 15분 전부터 <b style="color:#fff;">Show my QR</b> → 버디가 스캔 → <b style="color:#fff;">Checked in</b> 되면 완료.
        QR은 30초마다 바뀌어 <b style="color:#fff;">캡처로는 안 되고</b>, 끝나고 15분 뒤 닫혀요. 버디가 안 오면 만남 장소의 <b style="color:#fff;">버디 관리자</b>에게 알리세요.
      </div>
    </div>
  </div>
  <style>
    #s-buddy-guide .bg-steps { list-style: none; display: flex; flex-direction: column; gap: 10px; font-size: 0.82rem; line-height: 1.5; color: var(--text); }
    #s-buddy-guide .bg-steps li { display: flex; gap: 10px; align-items: flex-start; }
    #s-buddy-guide .bg-steps .n { font-family: 'Fraunces', serif; font-style: italic; font-weight: 600; color: var(--accent); font-size: 1rem; min-width: 24px; line-height: 1.3; }
    #s-buddy-guide small { color: var(--text-dim); font-size: 0.74rem; }
    #s-buddy-guide .bg-note { margin-top: auto; font-size: 0.74rem; color: var(--text-dim); border-top: 1px dashed var(--rule-strong); padding-top: 8px; }
    #s-buddy-guide .bg-list { list-style: none; display: flex; flex-direction: column; gap: 8px; font-size: 0.82rem; line-height: 1.55; color: var(--text-dim); }
    #s-buddy-guide .bg-list li::before { content: '· '; }
    #s-buddy-guide .bg-pen { display: flex; flex-direction: column; border: 1px solid rgba(127,29,29,0.2); background: rgba(255,255,255,0.55); }
    #s-buddy-guide .bg-pen > div { display: flex; justify-content: space-between; gap: 10px; padding: 7px 12px; font-size: 0.82rem; color: #7f1d1d; }
    #s-buddy-guide .bg-pen > div + div { border-top: 1px solid rgba(127,29,29,0.15); }
    #s-buddy-guide .bg-pen b { font-weight: 800; }
    #s-buddy-guide .bg-list b { color: inherit; font-weight: 800; }
  </style>
</section>
`);
