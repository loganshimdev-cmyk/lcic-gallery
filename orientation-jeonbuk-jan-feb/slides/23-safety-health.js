/* 23쪽 · 아래 첫 줄과 마지막 줄은 건드리지 마세요. 그 사이 HTML만 고치면 됩니다. */
addSlide(`
<section class="slide" id="s-safety-health" data-slide="23" style="background: var(--paper-warm);">
  <span class="section-stamp">Safety &amp; Emergency</span>
  <span class="page-marker"><span>Chapter VII</span><span class="rule"></span><span class="pg">23</span></span>
  <div class="slide-inner" style="gap: clamp(0.8rem, calc(1.8 * var(--vh)), 1.3rem);">
    <div style="display: flex; justify-content: space-between; align-items: end; padding-bottom: 12px; border-bottom: 2px solid var(--ink);">
      <div>
        <div class="kicker r d1">Safety · Health · Emergency</div>
        <h2 class="r d2" style="font-family: 'Fraunces', serif; font-style: italic; font-weight: 500; font-size: clamp(2.3rem, calc(4.6 * var(--vw)), 3.4rem); letter-spacing: -0.03em;">안전 &amp; 비상연락망.</h2>
      </div>
      <p class="lead r d3" style="max-width: 340px; text-align: right; font-size: 0.82rem;">통금 22:00 · 물 2L · 2인 이상 동행 · 비상 시 즉시 담당자</p>
    </div>

    <!-- Emergency contact: Korean Manager (Photo · Info · QR) -->
    <div class="r d3" style="display: flex; justify-content: center;">
      <div style="background: linear-gradient(135deg, var(--accent), var(--accent-deep)); padding: clamp(1.4rem, calc(2.4 * var(--vw)), 2rem) clamp(1.6rem, calc(2.8 * var(--vw)), 2.4rem); border-left: 4px solid var(--accent-light); color: #fff; display: flex; gap: clamp(1.4rem, calc(2.2 * var(--vw)), 2rem); align-items: center; max-width: 1080px; width: 100%;">
        <!-- 이름 -->
        <div style="display: flex; align-items: center; gap: 14px; flex-shrink: 0;">
          <span style="font-size: clamp(2rem, calc(2.8 * var(--vw)), 2.6rem); line-height: 1;" class="pic pic-phone pic-light"></span>
          <div>
            <div style="font-size: 0.72rem; color: rgba(255,255,255,0.7); letter-spacing: 0.18em; text-transform: uppercase; font-weight: 800;">긴급 연락 · 비상 시 즉시 연락</div>
            <div style="font-family: 'Fraunces', serif; font-style: italic; font-size: clamp(1.4rem, calc(2 * var(--vw)), 1.8rem); font-weight: 600; line-height: 1.1; margin-top: 4px;">한국인 매니저 · 윤병현</div>
          </div>
        </div>
        <div style="width: 1px; height: 68px; background: rgba(255,255,255,0.2); flex-shrink: 0;"></div>
        <!-- 연락처 -->
        <div style="flex: 1; display: grid; grid-template-columns: auto auto; gap: 10px clamp(1rem, calc(2 * var(--vw)), 1.8rem); align-items: center;">
          <div>
            <div style="font-size: 0.64rem; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(255,255,255,0.65); font-weight: 700;">Cebu</div>
            <div style="font-size: clamp(1.05rem, calc(1.5 * var(--vw)), 1.25rem); font-weight: 700; font-variant-numeric: tabular-nums; white-space: nowrap; margin-top: 2px;">+63 947 428 4774</div>
          </div>
          <div>
            <div style="font-size: 0.64rem; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(255,255,255,0.65); font-weight: 700;">Korea</div>
            <div style="font-size: clamp(1.05rem, calc(1.5 * var(--vw)), 1.25rem); font-weight: 700; font-variant-numeric: tabular-nums; white-space: nowrap; margin-top: 2px;">+82 10 6427 4385</div>
          </div>
          <div>
            <div style="font-size: 0.64rem; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(255,255,255,0.65); font-weight: 700;">Email</div>
            <div style="font-size: clamp(0.92rem, calc(1.2 * var(--vw)), 1.02rem); font-weight: 700; margin-top: 2px; white-space: nowrap;">byung-hyun.yoon@lcic.edu.ph</div>
          </div>
          <div>
            <div style="font-size: 0.64rem; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(255,255,255,0.65); font-weight: 700;">KakaoTalk</div>
            <div style="font-size: clamp(1.05rem, calc(1.5 * var(--vw)), 1.25rem); font-weight: 700; margin-top: 2px;">mightymosses</div>
          </div>
        </div>
        <!-- QR -->
        <div style="display: flex; flex-direction: column; align-items: center; gap: 6px; flex-shrink: 0;">
          <img loading="lazy" decoding="async" src="../orientation/assets/photos/contact/kakao_qr_yoon.jpg" alt="KakaoTalk QR" style="width: clamp(104px, calc(11 * var(--vw)), 136px); height: clamp(104px, calc(11 * var(--vw)), 136px); background: #fff; padding: 6px; border-radius: 6px; object-fit: contain; display: block;" />
          <div style="font-size: 0.7rem; color: rgba(255,255,255,0.85); letter-spacing: 0.08em; font-weight: 700; text-align: center;">QR · 카카오톡 친구추가</div>
        </div>
      </div>
    </div>

    <!-- 3 safety/wellness columns -->
    <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: clamp(0.8rem, calc(1.5 * var(--vw)), 1.2rem); flex: 1; min-height: 0;">
      <div class="r d4" style="background: #fff; padding: clamp(1rem, calc(1.6 * var(--vw)), 1.3rem); border-top: 3px solid var(--accent); display: flex; flex-direction: column; gap: 8px;">
        <div class="kicker">캠퍼스 안전 · On-Campus</div>
        <ul style="list-style: none; display: flex; flex-direction: column; gap: 6px; font-size: 0.78rem; color: var(--text-dim); line-height: 1.5; flex: 1;">
          <li>· 학생증 항상 휴대 (출입 게이트)</li>
          <li>· <b>외부인 동반 출입 불가</b> · 동반 시 사전 매니저 연락</li>
          <li>· 분실물 발견 시 <b>어학관 3층 사무실</b>로 전달</li>
          <li>· 화재경보 시 비상계단으로 야외 집결</li>
          <li>· CCTV 108대 24시간 운영</li>
        </ul>
      </div>

      <div class="r d5" style="background: #fef3c7; padding: clamp(1rem, calc(1.6 * var(--vw)), 1.3rem); border-top: 3px solid #f59e0b; display: flex; flex-direction: column; gap: 8px;">
        <div class="kicker" style="color: #92400e;">외부 활동 · Off-Campus</div>
        <ul style="list-style: none; display: flex; flex-direction: column; gap: 6px; font-size: 0.78rem; color: #78350f; line-height: 1.5; flex: 1;">
          <li>· 야간 외출 시 <b>2인 이상 동행</b></li>
          <li>· 통금 <b>22:00 엄수</b> (주중·주말 동일)</li>
          <li>· 핸드폰 노출 자제 · 가방 앞으로 메기</li>
          <li>· 고가품 미착용 (시계·금장신구 X)</li>
          <li>· Grab 차량 번호 · 기사 이름 확인 후 탑승</li>
        </ul>
      </div>

      <div class="r d6" style="background: #d1fae5; padding: clamp(1rem, calc(1.6 * var(--vw)), 1.3rem); border-top: 3px solid #10b981; display: flex; flex-direction: column; gap: 8px;">
        <div class="kicker" style="color: #064e3b;">건강 · Wellness</div>
        <ul style="list-style: none; display: flex; flex-direction: column; gap: 6px; font-size: 0.78rem; color: #065f46; line-height: 1.5; flex: 1;">
          <li>· <b>물통 항상 휴대</b> (하루 2L 이상)</li>
          <li>· 자외선 차단제 매일 사용</li>
          <li>· 모기 기피제 휴대 (뎅기열 예방)</li>
          <li>· 생수만 음용 (수돗물 양치만)</li>
          <li>· 매운 음식 · 길거리 음식 첫 주 자제</li>
        </ul>
      </div>
    </div>
  </div>
</section>
`);
