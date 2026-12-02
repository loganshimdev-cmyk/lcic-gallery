/* 11쪽 · 아래 첫 줄과 마지막 줄은 건드리지 마세요. 그 사이 HTML만 고치면 됩니다. */
addSlide(`
<section class="slide cert-photo" id="s19" data-slide="11">
  <span class="section-stamp">Credentials · No. 01</span>
  <span class="page-marker"><span>Chapter IV</span><span class="rule"></span><span class="pg">11</span></span>
  <div class="slide-inner">
    <div class="cp-left">
      <div class="kicker r d1">Certificates &amp; TOR</div>
      <h2 class="r d2">정식 수료증<br/>발급.</h2>
      <p class="r d3">정규 수업 출석 <b>80% 이상</b> 충족 시<br/>LCIC 학교 명의의 정식 수료증과<br/>성적표가 발급됩니다.</p>
      <ul class="cp-list r d4">
        <li><span class="cp-num">01</span><div><b>Certificate of Completion</b><span>3주 과정 수료 시 발급</span></div></li>
        <li><span class="cp-num">02</span><div><b>Transcript of Record</b><span>과목별 학점 · 성적 기재</span></div></li>
      </ul>
      <p class="cp-note r d5">각 과목 이수 시간이 기재된 공식 영문 문서<br/>대학 학점 인정 · 비자 서류로 활용 가능</p>
    </div>
    <div class="cp-right r d3">
      <div class="cp-scrap">
        <div class="cp-polaroid cp-pl-1">
          <span class="cp-tape"></span>
          <div class="cp-photo cp-photo-left"></div>
          <span class="cp-cap">Transcript · TOR</span>
        </div>
        <div class="cp-polaroid cp-pl-2">
          <span class="cp-tape cp-tape-r"></span>
          <div class="cp-photo cp-photo-right"></div>
          <span class="cp-cap">Certificate of Completion</span>
        </div>
        <div class="cp-stamp">OFFICIAL · 2026</div>
      </div>
    </div>
  </div>

  <style>
    .cert-photo .slide-inner { display: grid; grid-template-columns: 1fr 1.4fr; gap: clamp(1.4rem, calc(3 * var(--vw)), 2.5rem); height: 100%; align-items: stretch; }
    .cert-photo .cp-left { display: flex; flex-direction: column; gap: 18px; justify-content: center; padding-right: 8px; }
    .cert-photo .cp-left h2 {
      font-family: 'Fraunces', serif; font-style: italic; font-weight: 500;
      font-size: clamp(2.8rem, calc(5.5 * var(--vw)), 4.4rem);
      letter-spacing: -0.03em; line-height: 0.95;
      color: var(--ink);
    }
    .cert-photo .cp-left p { font-size: 0.95rem; line-height: 1.6; color: var(--text-dim); }
    .cert-photo .cp-list { list-style: none; display: flex; flex-direction: column; gap: 14px; margin-top: 8px; padding: 0; }
    .cert-photo .cp-list li { display: flex; align-items: flex-start; gap: 14px; padding: 12px 14px; background: var(--paper-warm); border-left: 3px solid var(--accent); }
    .cert-photo .cp-list .cp-num {
      font-family: 'Fraunces', serif; font-style: italic; font-weight: 500;
      color: var(--accent); font-size: 1.5rem; line-height: 1; min-width: 32px;
    }
    .cert-photo .cp-list b { font-size: 0.95rem; color: var(--ink); display: block; margin-bottom: 2px; }
    .cert-photo .cp-list span { font-size: 0.78rem; color: var(--text-dim); }
    .cert-photo .cp-note {
      font-size: 0.78rem; color: var(--text-dim); line-height: 1.55;
      padding-top: 12px; border-top: 1px solid var(--rule);
      font-style: italic;
    }

    /* Scrapbook canvas with crafted paper texture */
    .cert-photo .cp-right {
      position: relative;
      display: flex; align-items: center; justify-content: center;
      min-height: 0; min-width: 0;
      background:
        radial-gradient(ellipse at 30% 20%, rgba(255, 235, 200, 0.4) 0%, transparent 60%),
        radial-gradient(ellipse at 70% 80%, rgba(220, 235, 255, 0.4) 0%, transparent 60%),
        repeating-linear-gradient(0deg, rgba(120, 100, 80, 0.025) 0 1px, transparent 1px 4px),
        #f5efe4;
      border: 1px solid #e6dccb;
      box-shadow: inset 0 0 60px rgba(120, 100, 80, 0.08);
      overflow: hidden;
    }
    .cert-photo .cp-scrap {
      position: relative;
      width: 100%; height: 100%;
      padding: clamp(1.2rem, calc(2.5 * var(--vw)), 2rem);
    }

    .cert-photo .cp-polaroid {
      position: absolute;
      background: #fff;
      padding: 14px 14px 14px;
      box-shadow:
        0 1px 2px rgba(0,0,0,0.08),
        0 18px 36px -10px rgba(15, 23, 42, 0.35),
        0 36px 60px -24px rgba(15, 23, 42, 0.2);
      display: flex; flex-direction: column;
      transition: transform 0.3s ease, box-shadow 0.3s ease, z-index 0s 0.3s;
    }
    .cert-photo .cp-polaroid:hover { transform: rotate(0deg) scale(1.04); z-index: 10; transition: transform 0.3s ease, box-shadow 0.3s ease; }

    .cert-photo .cp-pl-1 {
      width: 46%; max-width: 320px;
      top: 6%; left: 4%;
      transform: rotate(-6deg);
      z-index: 2;
    }
    .cert-photo .cp-pl-2 {
      width: 46%; max-width: 320px;
      bottom: 6%; right: 4%;
      transform: rotate(4deg);
      z-index: 3;
    }

    .cert-photo .cp-photo {
      width: 100%;
      aspect-ratio: 3 / 4;
      background-image: url('../orientation/assets/photos/credentials/certificate_tor.png');
      background-size: 200% 100%;
      background-repeat: no-repeat;
      background-color: #fafafa;
      border: 1px solid rgba(0,0,0,0.06);
    }
    .cert-photo .cp-photo-left { background-position: left center; }
    .cert-photo .cp-photo-right { background-position: right center; }

    .cert-photo .cp-cap {
      margin-top: 10px;
      font-family: 'Caveat', 'Fraunces', cursive, serif;
      font-style: italic;
      text-align: center;
      font-size: clamp(0.85rem, calc(1.1 * var(--vw)), 1rem);
      color: #5a4a3a;
      letter-spacing: 0.02em;
    }

    .cert-photo .cp-tape {
      position: absolute;
      top: -10px; left: 50%;
      transform: translateX(-50%) rotate(-2deg);
      width: 90px; height: 22px;
      background: linear-gradient(180deg, rgba(255,250,205,0.85) 0%, rgba(255,243,160,0.7) 100%);
      border-left: 1px dashed rgba(180, 160, 80, 0.35);
      border-right: 1px dashed rgba(180, 160, 80, 0.35);
      box-shadow: 0 2px 4px rgba(0,0,0,0.08);
      z-index: 4;
    }
    .cert-photo .cp-tape-r { transform: translateX(-50%) rotate(3deg); }

    .cert-photo .cp-stamp {
      position: absolute;
      bottom: 14%; left: 50%;
      transform: translateX(-50%) rotate(-10deg);
      padding: 6px 14px;
      border: 2px solid rgba(180, 60, 60, 0.55);
      color: rgba(180, 60, 60, 0.72);
      font-family: 'Fraunces', serif;
      font-weight: 700;
      font-size: 0.78rem;
      letter-spacing: 0.18em;
      opacity: 0.6;
      pointer-events: none;
      z-index: 5;
      background: rgba(255,255,255,0.25);
    }

    @media (max-width: 1000px) {
      .cert-photo .slide-inner { grid-template-columns: 1fr; }
      .cert-photo .cp-pl-1, .cert-photo .cp-pl-2 { position: relative; top: auto; left: auto; right: auto; bottom: auto; width: 70%; margin: 10px auto; }
    }
  </style>
</section>
`);
