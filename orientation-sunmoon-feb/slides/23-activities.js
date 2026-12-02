/* 23쪽 · 아래 첫 줄과 마지막 줄은 건드리지 마세요. 그 사이 HTML만 고치면 됩니다. */
addSlide(`
<section class="slide feature" id="s21" data-slide="23">
  <span class="section-stamp">Activities · No. 01</span>
  <span class="page-marker"><span>Chapter IX</span><span class="rule"></span><span class="pg">23</span></span>
  <div class="slide-inner">
    <div class="pic-side">
      <div class="pcollage pc-4 pc-spread buddy-4">
        <div class="pc-bg serif-italic" aria-hidden="true">buddy.</div>
        <figure class="pc-card r d1"><div class="pc-img" style="background-image: url('../orientation/assets/photos/lcic/LCIC%20School%20Life/Buddy%20System%282023%29_2.jpg');"></div></figure>
        <figure class="pc-card r d2"><div class="pc-img" style="background-image: url('../orientation/assets/photos/lcic/LCIC%20School%20Life/Buddy%20System%282023%29_3.jpg');"></div></figure>
        <figure class="pc-card r d3"><div class="pc-img" style="background-image: url('../orientation/assets/photos/lcic/LCIC%20School%20Life/Buddy%20System%282023%29_8.jpg');"></div></figure>
        <figure class="pc-card r d4"><div class="pc-img" style="background-image: url('../orientation/assets/photos/lcic/LCIC%20School%20Life/Buddy%20System%282023%29_9.jpg');"></div></figure>
      </div>
    </div>
    <div class="text-side">
      <div class="kicker r d2">Buddy System</div>
      <h2 class="r d3">학생 매칭<br/>버디 시스템.</h2>
      <div class="pull-quote r d4">"LCIC 버디 시스템을 이용하여 영어 회화·문화 교류·과제 도움을 받을 수 있습니다."</div>
      <div class="benefits r d5">
        <span>문화 교류</span><span>과제 도움</span><span>수업 복습</span>
      </div>
      <div class="specs r d6">
        <div class="s"><div class="k">Duration</div><div class="v">50 분</div></div>
        <div class="s"><div class="k">Schedule</div><div class="v">월 — 금 · 오후 4 — 6시</div></div>
      </div>
    </div>
  </div>
  <style>
    /* Buddy 4-photo grid: structurally non-overlapping (CSS Grid 2x2) */
    .pcollage.buddy-4 {
      display: grid !important;
      grid-template-columns: 1fr 1fr;
      grid-template-rows: 1fr 1fr;
      gap: 22px;
      padding: 8px;
      width: 100%; height: 100%;
      min-height: 520px;
    }
    .pcollage.buddy-4 .pc-bg { display: none; }
    .pcollage.buddy-4 .pc-card {
      position: relative !important;
      left: auto !important;
      right: auto !important;
      top: auto !important;
      bottom: auto !important;
      width: 100% !important;
      height: 100% !important;
      min-width: 0;
      min-height: 0;
      z-index: 2 !important;
    }
    .pcollage.buddy-4 .pc-card:nth-of-type(1) { transform: rotate(-1.5deg); }
    .pcollage.buddy-4 .pc-card:nth-of-type(2) { transform: rotate(1.5deg); }
    .pcollage.buddy-4 .pc-card:nth-of-type(3) { transform: rotate(1deg); }
    .pcollage.buddy-4 .pc-card:nth-of-type(4) { transform: rotate(-2deg); }
    .pcollage.buddy-4 .pc-card .pc-img {
      width: 100%; height: 100%;
      background-size: cover;
    }
  </style>
</section>
`);
