/* 27쪽 · 아래 첫 줄과 마지막 줄은 건드리지 마세요. 그 사이 HTML만 고치면 됩니다. */
addSlide(`
<section class="slide" id="s-cultural-trips" data-slide="27" style="background: var(--paper-warm);">
  <span class="section-stamp">Activities · No. 05</span>
  <span class="page-marker"><span>Chapter IX</span><span class="rule"></span><span class="pg">27</span></span>
  <div class="slide-inner" style="gap: clamp(1rem, calc(2.5 * var(--vh)), 1.8rem);">
    <div style="display: flex; justify-content: space-between; align-items: end; padding-bottom: 14px; border-bottom: 2px solid var(--ink);">
      <div>
        <div class="kicker r d1">Cultural Experience &amp; Outside Trips</div>
        <h2 class="r d2" style="font-family: 'Fraunces', serif; font-style: italic; font-weight: 500; font-size: clamp(2.5rem, calc(5 * var(--vw)), 3.8rem); letter-spacing: -0.03em;">문화체험 &amp; 외부 활동.</h2>
      </div>
      <p class="lead r d3" style="max-width: 320px; text-align: right; font-size: 0.85rem;">주말마다 새로운 세부를 발견</p>
    </div>

    <!-- Top row: 학교 단체 프로그램 (2 items · 크게) -->
    <div class="r d3" style="display: grid; grid-template-columns: 1fr 1fr; gap: clamp(0.8rem, calc(1.5 * var(--vw)), 1.2rem); flex: 2 1 0; min-height: 0;">
      <figure class="ct-media">
        <div class="ct-photo" style="background-image: url('../orientation/assets/photos/lcic/LCIC%20Activities/MangoFactory_Tour.jpg');"></div>
        <figcaption><b><span class="pic pic-leaf"></span> 7D 망고 공장 견학</b><span>현지 명물 망고 가공 공장 단체 투어</span></figcaption>
      </figure>
      <figure class="ct-media">
        <div class="ct-photo" style="background-image: url('../orientation/assets/photos/lcic/LCIC%20Activities/Marshmallow_Challenge.jpg');"></div>
        <figcaption><b><span class="pic pic-cookie"></span> 마시멜로 챌린지</b><span>마시멜로로 탑을 쌓아, 가장 높이 세운 팀이 우승</span></figcaption>
      </figure>
    </div>

    <!-- Bottom row: 주말 액티비티 (3 items · 호핑 · 오슬롭 · 다이빙 · 작게) -->
    <div class="r d4" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: clamp(0.9rem, calc(1.6 * var(--vw)), 1.3rem); flex: 1 1 0; min-height: 0;">
      <figure class="ct-media">
        <div class="ct-photo" style="background-image: url('../orientation/assets/photos/cebu/island_hopping.jpg');"></div>
        <figcaption>
          <b><span class="pic pic-ship"></span> 아일랜드 호핑</b>
          <span>산비센테 · 딸리막 등 · 오전 <b>9시 출발</b> → 호핑 → 식사 → 낚시</span>
          <span style="color: var(--accent); font-weight: 700; font-size: 0.7rem; margin-top: 2px;">카카오톡 별도 공지</span>
        </figcaption>
      </figure>
      <figure class="ct-media">
        <div class="ct-photo" style="background-image: url('../orientation/assets/photos/cebu/oslob.jpg');"></div>
        <figcaption>
          <b><span class="pic pic-fish"></span> 오슬롭 (Oslob)</b>
          <span>세부 남부 · 고래상어와 함께 스노클링 · 새벽 출발 당일 코스</span>
          <span style="color: var(--accent); font-weight: 700; font-size: 0.7rem; margin-top: 2px;">현지 업체 그룹 신청</span>
        </figcaption>
      </figure>
      <figure class="ct-media">
        <div class="ct-photo" style="background-image: url('../orientation/assets/photos/cebu/diving.jpg');"></div>
        <figcaption>
          <b><span class="pic pic-glasses"></span> 다이빙 (Diving)</b>
          <span>막탄 · 모알보알 · 말라파스쿠아 등 · 체험·자격증 코스 모두 가능</span>
          <span style="color: var(--accent); font-weight: 700; font-size: 0.7rem; margin-top: 2px;">현지 다이빙샵 제휴</span>
        </figcaption>
      </figure>
    </div>
  </div>

  <style>
    /* Cultural trips — media gallery */
    #s-cultural-trips .ct-media {
      position: relative;
      display: flex; flex-direction: column;
      background: #fff;
      box-shadow: 0 8px 20px -10px rgba(20,30,55,0.18);
      overflow: hidden;
      min-height: 0;
      border-top: 3px solid var(--accent);
    }
    #s-cultural-trips .ct-photo {
      flex: 1;
      background-size: contain;
      background-position: center;
      background-repeat: no-repeat;
      background-color: #eef1f4;
      min-height: 140px;
    }
    /* Placeholder for Cebu photos — shows label badge until real photo is added.
       To hide the badge after adding a real photo, remove \`ct-photo-placeholder\` class. */
    #s-cultural-trips .ct-photo-placeholder {
      background-color: #e2e8f0;
      background-image: linear-gradient(135deg, rgba(44,74,115,0.18), rgba(44,74,115,0.06));
      position: relative;
    }
    #s-cultural-trips .ct-photo-placeholder::after {
      content: attr(data-label);
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #475569;
      font-family: 'Fraunces', serif;
      font-style: italic;
      font-size: 0.95rem;
      font-weight: 600;
      letter-spacing: 0.02em;
      text-align: center;
      padding: 12px;
      pointer-events: none;
    }

    #s-cultural-trips .ct-media figcaption {
      padding: 10px 12px;
      background: #fff;
      font-size: 0.78rem;
      line-height: 1.4;
      display: flex; flex-direction: column; gap: 2px;
    }
    #s-cultural-trips .ct-media figcaption b {
      font-size: 0.86rem;
      color: var(--ink);
      font-weight: 800;
    }
    #s-cultural-trips .ct-media figcaption span {
      color: var(--text-dim);
      font-size: 0.74rem;
    }
  </style>
</section>
`);
