/* 22쪽 · 아래 첫 줄과 마지막 줄은 건드리지 마세요. 그 사이 HTML만 고치면 됩니다. */
addSlide(`
<section class="slide clinic-collage" id="s8" data-slide="22">
  <span class="section-stamp">About LCIC · No. 06</span>
  <span class="page-marker"><span>Chapter VII</span><span class="rule"></span><span class="pg">22</span></span>
  <div class="slide-inner">
    <div class="cc-header">
      <div>
        <div class="kicker r d1">Clinic</div>
        <h2 class="mega-serif r d2" style="font-size: clamp(2.8rem, calc(5 * var(--vw)), 4.2rem);">보건실.</h2>
      </div>
      <div class="pts">
        <div class="p r d3"><div class="ico"><svg style="width:1em;height:1em;vertical-align:-0.125em;fill:currentColor;" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="M8.962 18.469C6.019 16.214 2 12.489 2 8.967C2 3.083 7.5.886 12 5.43C16.5.886 22 3.083 22 8.967c0 3.522-4.02 7.247-6.962 9.502C13.706 19.489 13.04 20 12 20s-1.706-.51-3.038-1.531M16.5 6.25a.75.75 0 0 1 .75.75v1.25h1.25a.75.75 0 0 1 0 1.5h-1.25V11a.75.75 0 0 1-1.5 0V9.75H14.5a.75.75 0 0 1 0-1.5h1.25V7a.75.75 0 0 1 .75-.75" clip-rule="evenodd"/></svg></div><div class="ttl">보건실 · <b>08:00 — 17:00</b></div><div class="desc">간호사 상주 · 그 외 시간엔 <b>기숙사 간호사</b></div></div>
        <div class="p r d4"><div class="ico"><svg style="width:1em;height:1em;vertical-align:-0.125em;fill:currentColor;" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="M10 4h4c3.771 0 5.657 0 6.828 1.172S22 8.229 22 12s0 5.657-1.172 6.828S17.771 20 14 20h-4c-3.771 0-5.657 0-6.828-1.172S2 15.771 2 12s0-5.657 1.172-6.828S6.229 4 10 4m3.25 5a.75.75 0 0 1 .75-.75h5a.75.75 0 0 1 0 1.5h-5a.75.75 0 0 1-.75-.75m1 3a.75.75 0 0 1 .75-.75h4a.75.75 0 0 1 0 1.5h-4a.75.75 0 0 1-.75-.75m1 3a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 0 1.5h-3a.75.75 0 0 1-.75-.75M11 9a2 2 0 1 1-4 0a2 2 0 0 1 4 0m-2 8c4 0 4-.895 4-2s-1.79-2-4-2s-4 .895-4 2s0 2 4 2" clip-rule="evenodd"/></svg></div><div class="ttl">의사 진료 · <b>월 11:30 — 13:30</b></div><div class="desc">학교 의사 주 1회 내방 · 진료 시간대 방문</div></div>
        <div class="p r d5"><div class="ico"><svg style="width:1em;height:1em;vertical-align:-0.125em;fill:currentColor;" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="currentColor" d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m-2 11h-3v3h-4v-3H7v-4h3V7h4v3h3z"/></svg></div><div class="ttl">처방전 → 약국</div><div class="desc">진료 후 처방전 수령 · 약국 방문 가능</div></div>
      </div>
    </div>

    <div class="cc-stage">
      <div class="photo-grid-4">
        <figure class="pg-card r d5"><div class="pg-img" style="background-image: url('../orientation/assets/photos/lcic/LCIC%20Clinic/Clinic_4.jpg');"></div></figure>
        <figure class="pg-card r d6"><div class="pg-img" style="background-image: url('../orientation/assets/photos/lcic/LCIC%20Clinic/Clinic_5.jpg');"></div></figure>
        <figure class="pg-card r d7"><div class="pg-img" style="background-image: url('../orientation/assets/photos/lcic/LCIC%20Clinic/Clinic_6.jpg');"></div></figure>
        <figure class="pg-card r d8"><div class="pg-img" style="background-image: url('../orientation/assets/photos/lcic/LCIC%20Clinic/Clinic_2.jpg');"></div></figure>
      </div>
    </div>
  </div>

  <style>
    .clinic-collage .slide-inner { display: flex; flex-direction: column; gap: clamp(0.8rem, calc(2 * var(--vh)), 1.4rem); height: 100%; }
    .clinic-collage .cc-header { display: flex; justify-content: space-between; align-items: end; gap: 2rem; flex-shrink: 0; }
    .clinic-collage .cc-header .pts { display: flex; gap: clamp(1.5rem, calc(3 * var(--vw)), 3rem); }
    .clinic-collage .cc-header .pts .p { display: flex; flex-direction: column; gap: 2px; max-width: 220px; }
    .clinic-collage .cc-header .pts .p .ico { color: var(--accent); font-size: 1.4rem; margin-bottom: 6px; }
    .clinic-collage .cc-header .pts .p .ttl { font-weight: 700; font-size: 0.95rem; }
    .clinic-collage .cc-header .pts .p .desc { font-size: 0.78rem; color: var(--text-dim); line-height: 1.45; }

    .clinic-collage .cc-stage { flex: 1; position: relative; min-height: 540px; display: flex; }

    .clinic-collage .cc-bg-word {
      position: absolute; left: 2%; bottom: -10%;
      font-family: 'Fraunces', serif; font-style: italic; font-weight: 300;
      font-size: clamp(12rem, calc(28 * var(--vw)), 28rem); line-height: 0.8;
      color: rgba(44, 74, 115, 0.06);
      letter-spacing: -0.05em;
      pointer-events: none; user-select: none; z-index: 0;
    }

    .clinic-collage .cc-card {
      position: absolute;
      background: #fff;
      padding: 6px;
      box-shadow: 0 22px 50px -16px rgba(20,30,55,0.22), 0 4px 12px rgba(20,30,55,0.06);
      display: flex; flex-direction: column;
      transition: transform 0.3s ease;
    }
    .clinic-collage .cc-card:hover { transform: scale(1.03) rotate(0deg) !important; z-index: 6; }
    .clinic-collage .cc-card .cc-img {
      flex: 1;
      background-size: contain;
      background-position: center;
      background-repeat: no-repeat;
      background-color: #eef1f4;
      width: 100%;
      min-height: 0;
    }

    /* Card 1 — hero polaroid, top-left */
    .clinic-collage .cc-c1 {
      left: 0%; top: 0%;
      width: 42%; height: 66%;
      transform: rotate(-2.5deg);
      z-index: 3;
    }
    /* Card 2 — upper mid */
    .clinic-collage .cc-c2 {
      left: 30%; top: 6%;
      width: 38%; height: 54%;
      transform: rotate(1.8deg);
      z-index: 2;
    }
    /* Card 3 — upper right */
    .clinic-collage .cc-c3 {
      right: 0%; top: 0%;
      width: 38%; height: 58%;
      transform: rotate(-1.5deg);
      z-index: 2;
    }
    /* Card 4 — large bottom-right */
    .clinic-collage .cc-c4 {
      right: 8%; bottom: 0%;
      width: 52%; height: 56%;
      transform: rotate(3deg);
      z-index: 4;
    }

    /* Callout circle — accent piece */
    .clinic-collage .cc-callout {
      position: absolute;
      left: 33%; bottom: 5%;
      width: clamp(96px, calc(12 * var(--vw)), 130px);
      aspect-ratio: 1 / 1;
      border-radius: 50%;
      background: var(--accent);
      color: #fff;
      display: flex; flex-direction: column;
      align-items: center; justify-content: center;
      gap: 2px;
      transform: rotate(-8deg);
      box-shadow: 0 16px 32px rgba(44,74,115,0.35);
      z-index: 5;
    }
    .clinic-collage .cc-callout-num {
      font-family: 'Fraunces', serif; font-style: italic; font-weight: 500;
      font-size: clamp(1.8rem, calc(3 * var(--vw)), 2.4rem); line-height: 1;
    }
    .clinic-collage .cc-callout-lbl {
      font-size: 0.7rem; font-weight: 700; letter-spacing: 0.02em;
    }

    /* Decorative tape pieces */
    .clinic-collage .cc-tape {
      position: absolute;
      width: 72px; height: 20px;
      background: rgba(255, 219, 102, 0.5);
      box-shadow: 0 2px 4px rgba(0,0,0,0.06);
      z-index: 4;
    }
    .clinic-collage .cc-tape-a { left: 13%; top: -2%; transform: rotate(-32deg); }
    .clinic-collage .cc-tape-b { right: 9%; bottom: 56%; transform: rotate(22deg); }

    @media (max-width: 900px) {
      .clinic-collage .cc-stage { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
      .clinic-collage .cc-card { position: static; transform: none !important; width: 100% !important; height: 200px !important; }
      .clinic-collage .cc-bg-word, .clinic-collage .cc-tape, .clinic-collage .cc-callout { display: none; }
    }
  </style>
</section>
`);
