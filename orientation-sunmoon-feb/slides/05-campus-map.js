/* 5쪽 · 아래 첫 줄과 마지막 줄은 건드리지 마세요. 그 사이 HTML만 고치면 됩니다. */
addSlide(`
<section class="slide campus-map-slide" id="s-campus" data-slide="5" style="background: var(--paper-warm);">
  <span class="section-stamp">Campus · No. 02</span>
  <span class="page-marker"><span>Chapter I</span><span class="rule"></span><span class="pg">05</span></span>
  <div class="slide-inner" style="gap: clamp(1rem, 2.5vh, 1.8rem);">
    <div style="padding-bottom: 14px; border-bottom: 2px solid var(--ink);">
      <div class="kicker r d1">Campus Map</div>
      <h2 class="r d2" style="font-family: 'Fraunces', serif; font-style: italic; font-weight: 500; font-size: clamp(2.5rem, 5vw, 3.8rem); letter-spacing: -0.03em;">LCIC 캠퍼스 맵.</h2>
    </div>
    <div class="cm-frame r d3">
      <img class="cm-img" src="../orientation/assets/photos/campus-map.svg" alt="LCIC 캠퍼스 맵" decoding="async">
    </div>
  </div>
  <style>
    .campus-map-slide .slide-inner { min-height: 0; }
    .campus-map-slide .cm-frame { flex: 1; min-height: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; }
    .campus-map-slide .cm-frame > .xwrap { flex: 1; min-height: 0; width: 100%; display: flex; align-items: center; justify-content: center; }
    .campus-map-slide .cm-frame > .xbar { align-self: stretch; }
    @media (max-width: 700px) { html.flow .campus-map-slide .cm-frame > .xwrap { display: block; flex: none; } html.flow .campus-map-slide .cm-frame { display: block; } }
    .campus-map-slide .cm-img { display: block; max-width: 100%; max-height: 100%; width: auto; height: auto; aspect-ratio: 2 / 1; object-fit: contain; border-radius: 18px; box-shadow: 0 10px 30px rgba(14, 29, 46, 0.12); background: #faf4e4; }
    @media (min-width: 701px) { .campus-map-slide .cm-img { max-height: calc(100vh - 300px); max-height: calc(100dvh - 300px); } }
  </style>
</section>
`);
