/* 19쪽 · 아래 첫 줄과 마지막 줄은 건드리지 마세요. 그 사이 HTML만 고치면 됩니다. */
addSlide(`
<section class="slide" id="s-outside-life" data-slide="19">
  <span class="section-stamp">Living · No. 02</span>
  <span class="page-marker"><span>Chapter VI</span><span class="rule"></span><span class="pg">19</span></span>
  <div class="slide-inner" style="gap: clamp(1rem, calc(2.5 * var(--vh)), 1.8rem);">
    <div style="display: flex; justify-content: space-between; align-items: end; padding-bottom: 14px; border-bottom: 2px solid var(--ink);">
      <div>
        <div class="kicker r d1">Transport · Money · SIM · Around</div>
        <h2 class="r d2" style="font-family: 'Fraunces', serif; font-style: italic; font-weight: 500; font-size: clamp(2.5rem, calc(5 * var(--vw)), 3.8rem); letter-spacing: -0.03em;">생활 정보.</h2>
      </div>
      <p class="lead r d3" style="max-width: 320px; text-align: right; font-size: 0.85rem;">현지 생활 첫 주에 꼭 필요한 4가지</p>
    </div>

    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: clamp(1rem, calc(2 * var(--vw)), 1.4rem); flex: 1;">
      <div class="r d3" style="background: var(--paper-warm); padding: clamp(1.2rem, calc(2 * var(--vw)), 1.6rem); border-left: 3px solid var(--accent); display: flex; flex-direction: column; gap: 10px;">
        <div style="display: flex; justify-content: space-between; align-items: baseline;">
          <div class="kicker">01 · 교통 · Transport</div>
          <span style="font-family: 'Fraunces', serif; font-style: italic; font-size: 1.2rem; color: var(--accent); font-weight: 500;">Grab</span>
        </div>
        <h3 style="font-size: clamp(0.95rem, calc(1.2 * var(--vw)), 1.08rem); font-weight: 800;">Grab 우선 · 일반 택시 주의</h3>
        <ul style="list-style: none; display: flex; flex-direction: column; gap: 6px; font-size: 0.78rem; color: var(--text-dim); line-height: 1.5; flex: 1;">
          <li>· <b>Grab 앱</b> 미리 설치 (Uber 대체, 가격 정찰제)</li>
          <li>· 일반 택시는 미터 또는 사전 협상</li>
          <li>· 트라이시클 단거리만 (가격 협상 필수)</li>
          <li>· 차량 번호·기사 사진 탑승 전 확인</li>
        </ul>
      </div>

      <div class="r d4" style="background: var(--paper-warm); padding: clamp(1.2rem, calc(2 * var(--vw)), 1.6rem); border-left: 3px solid var(--accent); display: flex; flex-direction: column; gap: 10px;">
        <div style="display: flex; justify-content: space-between; align-items: baseline;">
          <div class="kicker">02 · 환전 · Money</div>
          <span style="font-family: 'Fraunces', serif; font-style: italic; font-size: 1.2rem; color: var(--accent); font-weight: 500;">PHP</span>
        </div>
        <h3 style="font-size: clamp(0.95rem, calc(1.2 * var(--vw)), 1.08rem); font-weight: 800;">달러 → 페소 환전</h3>
        <div style="background: #fff; padding: 8px 10px; border-left: 3px solid #2c4a73; font-size: 0.78rem; line-height: 1.45;">
          <b style="color: var(--ink);"><span class="pic pic-school pic-ink"></span> 캠퍼스 1F Admin 사무실</b><br/>
          <span style="color: var(--text-dim);">오리엔테이션 직후 현장 환전 가능</span>
        </div>
        <ul style="list-style: none; display: flex; flex-direction: column; gap: 6px; font-size: 0.78rem; color: var(--text-dim); line-height: 1.5; flex: 1;">
          <li>· 한국에서 <b>USD 100$ 권</b>으로 가져오기 (환율 유리)</li>
          <li>· 외부 환전소: SM몰·아얄라몰 내 위치</li>
          <li>· ATM은 한도 1회 1만 페소 (수수료 250페소)</li>
          <li>· 신용카드는 대형 매장만 가능</li>
        </ul>
      </div>

      <div class="r d5" style="background: var(--paper-warm); padding: clamp(1.2rem, calc(2 * var(--vw)), 1.6rem); border-left: 3px solid var(--accent); display: flex; flex-direction: column; gap: 10px;">
        <div style="display: flex; justify-content: space-between; align-items: baseline;">
          <div class="kicker">03 · 통신 · SIM</div>
          <span style="font-family: 'Fraunces', serif; font-style: italic; font-size: 1.2rem; color: var(--accent); font-weight: 500;">eSIM</span>
        </div>
        <h3 style="font-size: clamp(0.95rem, calc(1.2 * var(--vw)), 1.08rem); font-weight: 800;">학교에서 유심 구매 + 설치 도움</h3>
        <div style="background: #fff; padding: 8px 10px; border-left: 3px solid #2c4a73; font-size: 0.78rem; line-height: 1.45;">
          <b style="color: var(--ink);"><span class="pic pic-school pic-ink"></span> 학교에서 직접 판매</b><br/>
          <span style="color: var(--text-dim);">유심 카드 + 유심 칩 · 기숙사 담당자가 연결 안내</span>
        </div>
        <ul style="list-style: none; display: flex; flex-direction: column; gap: 6px; font-size: 0.78rem; color: var(--text-dim); line-height: 1.5; flex: 1;">
          <li>· <b>공항에서 구매 비추</b> (가격·호객 주의)</li>
          <li>· 한국 통신사 eSIM은 한국 번호 유지 가능</li>
          <li>· Wi-Fi만 쓸 거면 SIM 없이도 충분</li>
        </ul>
      </div>

      <div class="r d6" style="background: var(--accent); color: #fff; padding: clamp(1.2rem, calc(2 * var(--vw)), 1.6rem); display: flex; flex-direction: column; gap: 10px;">
        <div style="display: flex; justify-content: space-between; align-items: baseline;">
          <div class="kicker" style="color: var(--accent-light);">04 · 편의시설 · Around</div>
          <span style="font-family: 'Fraunces', serif; font-style: italic; font-size: 1.2rem; color: var(--accent-light); font-weight: 500;">Grab</span>
        </div>
        <h3 style="font-size: clamp(0.95rem, calc(1.2 * var(--vw)), 1.08rem); font-weight: 800; color: #fff;">캠퍼스 주변 — 도보 + 그랩</h3>

        <div style="display: flex; flex-direction: column; gap: 4px;">
          <div style="font-size: 0.65rem; letter-spacing: 0.1em; color: var(--accent-light); font-weight: 800; text-transform: uppercase; margin-bottom: 2px;"><span class="pic pic-footprints pic-light"></span> 도보 5분</div>
          <div style="display: grid; grid-template-columns: 50px 1fr; gap: 6px 10px; font-size: 0.76rem; color: rgba(255,255,255,0.92); line-height: 1.4;">
            <span style="font-family: 'Fraunces', serif; font-style: italic; color: var(--accent-light); text-align: right;">5'</span><span><b>GoMart</b> · 로즈 약국</span>
          </div>
        </div>

        <div style="display: flex; flex-direction: column; gap: 4px; padding-top: 8px; border-top: 1px solid rgba(255,255,255,0.15);">
          <div style="font-size: 0.65rem; letter-spacing: 0.1em; color: var(--accent-light); font-weight: 800; text-transform: uppercase; margin-bottom: 2px;"><span class="pic pic-car pic-light"></span> 그랩 (차량) 이용 기준</div>
          <div style="display: grid; grid-template-columns: 50px 1fr; gap: 6px 10px; font-size: 0.75rem; color: rgba(255,255,255,0.92); line-height: 1.4;">
            <span style="font-family: 'Fraunces', serif; font-style: italic; color: var(--accent-light); text-align: right;">10'</span><span><b>환전소</b> <small style="opacity:0.72;">— 환율 좋은 환전소가 모여 있는 곳</small></span>
            <span style="font-family: 'Fraunces', serif; font-style: italic; color: var(--accent-light); text-align: right;">15'</span><span><b>LG 가든</b> <small style="opacity:0.72;">— 대형마트 · 편의시설 · 맛집이 모인 상권</small></span>
            <span style="font-family: 'Fraunces', serif; font-style: italic; color: var(--accent-light); text-align: right;">15'</span><span><b>막탄 뉴타운</b> <small style="opacity:0.72;">— 카지노 · 호텔 · 고급 식당 · 쇼핑몰이 있는 복합 단지</small></span>
            <span style="font-family: 'Fraunces', serif; font-style: italic; color: var(--accent-light); text-align: right;">15'</span><span><b>대한병원</b> <small style="opacity:0.72;">— 한국인 의사가 진료하는 한인 병원</small></span>
            <span style="font-family: 'Fraunces', serif; font-style: italic; color: var(--accent-light); text-align: right;">20'</span><span><b>유명 호텔</b> <small style="opacity:0.72;">— 샹그릴라 · 제이파크 등 막탄 대표 비치 리조트</small></span>
            <span style="font-family: 'Fraunces', serif; font-style: italic; color: var(--accent-light); text-align: right;">20'</span><span><b>종합 병원</b> <small style="opacity:0.72;">— ARC · Mayo 등 큰 병원 · 응급실 24시간 운영</small></span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
`);
