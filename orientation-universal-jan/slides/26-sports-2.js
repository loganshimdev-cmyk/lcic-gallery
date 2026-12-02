/* 26쪽 · 아래 첫 줄과 마지막 줄은 건드리지 마세요. 그 사이 HTML만 고치면 됩니다. */
addSlide(`
<section class="slide sports-cover" id="s23" data-slide="26">
  <span class="section-stamp">Activities · No. 04</span>
  <span class="page-marker"><span>Chapter IX</span><span class="rule"></span><span class="pg">26</span></span>
  <div class="slide-inner">
    <div class="pic-side">
      <div class="pcollage pc-4 pc-spread sports-4">
        <div class="pc-bg serif-italic" aria-hidden="true">play.</div>
        <figure class="pc-card r d1">
          <div class="pc-img" style="background-image: url('../orientation/assets/photos/lcic/LCIC%20Activities/Volleyball_Game.jpg');"></div>
          <figcaption class="pc-cap">Volleyball</figcaption>
        </figure>
        <figure class="pc-card r d2">
          <div class="pc-img" style="background-image: url('../orientation/assets/photos/lcic/LCIC%20Activities/Basketball_Game.jpg');"></div>
          <figcaption class="pc-cap">Basketball</figcaption>
        </figure>
        <figure class="pc-card r d3">
          <div class="pc-img" style="background-image: url('../orientation/assets/photos/lcic/LCIC%20Campus/Sport%20Courts.jpg');"></div>
          <figcaption class="pc-cap">Sport Courts</figcaption>
        </figure>
        <figure class="pc-card r d4">
          <div class="pc-img" style="background-image: url('../orientation/assets/photos/lcic/LCIC%20Activities/Table_Tennis_Room.png');"></div>
          <figcaption class="pc-cap">Table Tennis</figcaption>
        </figure>
      </div>
    </div>
    <div class="info-side">
      <div class="kicker r d2">Sports Area</div>
      <h2 class="r d3">체육 시설.</h2>
      <div class="lineup">
        <div class="row r d4"><span class="n">01</span><span class="nm">배구장 — Volleyball</span></div>
        <div class="row r d5"><span class="n">02</span><span class="nm">농구장 — Basketball</span></div>
        <div class="row r d6"><span class="n">03</span><span class="nm">탁구장 — Table Tennis</span></div>
      </div>
      <p class="meta r d7"><b>오전 8시 — 오후 10시</b> · 월 — 일 · 자유 개방<br/>공용 물품 대여: 기숙사 / CELS 사무실 문의</p>
    </div>
  </div>
  <style>
    /* Sports 4-photo grid (Volleyball · Basketball · Sport Courts · Table Tennis) — non-overlap */
    .pcollage.sports-4 {
      display: grid !important;
      grid-template-columns: 1fr 1fr;
      grid-template-rows: 1fr 1fr;
      gap: 18px;
      padding: 8px;
      width: 100%; height: 100%;
      min-height: 520px;
    }
    .pcollage.sports-4 .pc-bg { display: none; }
    .pcollage.sports-4 .pc-card {
      position: relative !important;
      left: auto !important; right: auto !important;
      top: auto !important; bottom: auto !important;
      width: 100% !important; height: 100% !important;
      min-width: 0; min-height: 0;
      z-index: 2 !important;
      padding: 6px 6px 26px 6px;
    }
    .pcollage.sports-4 .pc-card:nth-of-type(1) { transform: rotate(-1.5deg); }
    .pcollage.sports-4 .pc-card:nth-of-type(2) { transform: rotate(2deg); }
    .pcollage.sports-4 .pc-card:nth-of-type(3) { transform: rotate(-1.2deg); }
    .pcollage.sports-4 .pc-card:nth-of-type(4) { transform: rotate(1.8deg); }
    .pcollage.sports-4 .pc-card .pc-img {
      width: 100%; height: 100%;
      background-size: cover;
    }
    .pcollage.sports-4 .pc-cap {
      position: absolute;
      bottom: 6px; left: 0; right: 0;
      text-align: center;
      font-family: 'Caveat', 'Fraunces', cursive, serif;
      font-style: italic;
      font-size: 0.95rem;
      color: #5a4a3a;
      letter-spacing: 0.02em;
      padding: 0 6px;
    }
  </style>
</section>
`);
