/* 25쪽 · 아래 첫 줄과 마지막 줄은 건드리지 마세요. 그 사이 HTML만 고치면 됩니다. */
addSlide(`
<section class="slide sports-cover" id="s22" data-slide="25">
  <span class="section-stamp">Activities · No. 03</span>
  <span class="page-marker"><span>Chapter IX</span><span class="rule"></span><span class="pg">25</span></span>
  <div class="slide-inner">
    <div class="pic-side">
      <div class="pcollage pc-4 pc-spread fitness-4">
        <div class="pc-bg serif-italic" aria-hidden="true">move.</div>
        <figure class="pc-card r d1">
          <div class="pc-img" style="background-image: url('../orientation/assets/photos/lcic/LCIC%20Activities/Yoga_Class.jpg');"></div>
          <figcaption class="pc-cap">Yoga · Stretching</figcaption>
        </figure>
        <figure class="pc-card r d2">
          <div class="pc-img" style="background-image: url('../orientation/assets/photos/lcic/LCIC%20Activities/Zumba_Class.jpg');"></div>
          <figcaption class="pc-cap">Zumba</figcaption>
        </figure>
        <figure class="pc-card r d3">
          <div class="pc-img" style="background-image: url('../orientation/assets/photos/lcic/LCIC%20Activities/Yoga_Class_2.jpg');"></div>
          <figcaption class="pc-cap">Yoga · Meditation</figcaption>
        </figure>
        <figure class="pc-card r d4">
          <div class="pc-img" style="background-image: url('../orientation/assets/photos/lcic/LCIC%20Activities/JiuJitsu_Room.jpg');"></div>
          <figcaption class="pc-cap">Jiu Jitsu</figcaption>
        </figure>
      </div>
    </div>
    <div class="info-side">
      <div class="kicker r d2">Fitness Class</div>
      <h2 class="r d3">액티비티.</h2>
      <div class="lineup">
        <div class="row r d4"><span class="n">01</span><span class="nm">주짓수 — Jiu Jitsu</span></div>
        <div class="row r d5"><span class="n">02</span><span class="nm">줌바 — Zumba</span></div>
        <div class="row r d6"><span class="n">03</span><span class="nm">요가 — Yoga</span></div>
      </div>
      <p class="meta r d7"><b>주짓수 · 요가 · 줌바</b><br/>시간 및 장소는 <b>단톡방</b>으로 별도 공지</p>
    </div>
  </div>
  <style>
    /* Fitness 4-photo grid (2 Yoga · Zumba · Jiu Jitsu) — CSS Grid 2x2 non-overlap */
    .pcollage.fitness-4 {
      display: grid !important;
      grid-template-columns: 1fr 1fr;
      grid-template-rows: 1fr 1fr;
      gap: 22px;
      padding: 8px;
      width: 100%; height: 100%;
      min-height: 520px;
    }
    .pcollage.fitness-4 .pc-bg { display: none; }
    .pcollage.fitness-4 .pc-card {
      position: relative !important;
      left: auto !important; right: auto !important;
      top: auto !important; bottom: auto !important;
      width: 100% !important; height: 100% !important;
      min-width: 0; min-height: 0;
      z-index: 2 !important;
      padding: 6px 6px 26px 6px;
    }
    .pcollage.fitness-4 .pc-card:nth-of-type(1) { transform: rotate(-1.5deg); }
    .pcollage.fitness-4 .pc-card:nth-of-type(2) { transform: rotate(1.5deg); }
    .pcollage.fitness-4 .pc-card:nth-of-type(3) { transform: rotate(1deg); }
    .pcollage.fitness-4 .pc-card:nth-of-type(4) { transform: rotate(-2deg); }
    .pcollage.fitness-4 .pc-card .pc-img {
      width: 100%; height: 100%;
      background-size: cover;
    }
    .pcollage.fitness-4 .pc-cap {
      position: absolute;
      bottom: 6px; left: 0; right: 0;
      text-align: center;
      font-family: 'Caveat', 'Fraunces', cursive, serif;
      font-style: italic;
      font-size: 0.9rem;
      color: #5a4a3a;
      letter-spacing: 0.02em;
      padding: 0 6px;
    }
  </style>
</section>
`);
