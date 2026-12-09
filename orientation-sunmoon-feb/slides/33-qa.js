/* 33쪽 · 아래 첫 줄과 마지막 줄은 건드리지 마세요. 그 사이 HTML만 고치면 됩니다. */
addSlide(`
<section class="slide" id="s-qa" data-slide="33">
  <span class="section-stamp">Q &amp; A</span>
  <span class="page-marker"><span>Chapter X</span><span class="rule"></span><span class="pg">33</span></span>
  <div class="slide-inner" style="justify-content: center; align-items: center; text-align: center; gap: clamp(1.5rem, calc(3 * var(--vh)), 2.5rem);">
    <div class="r d1" style="font-family: 'Fraunces', serif; font-style: italic; font-size: clamp(8rem, calc(28 * var(--vw)), 24rem); font-weight: 500; letter-spacing: -0.06em; line-height: 0.85; color: var(--accent);">Q&amp;A</div>
    <div class="r d3" style="height: 3px; background: var(--accent); width: 80px;" class="line-draw"></div>
    <h2 class="r d4" style="font-family: 'Fraunces', serif; font-style: italic; font-size: clamp(1.8rem, calc(3 * var(--vw)), 2.6rem); font-weight: 500; letter-spacing: -0.02em; color: var(--text);">궁금한 점이 있으신가요?</h2>
    <p class="lead r d5" style="font-size: clamp(0.95rem, calc(1.2 * var(--vw)), 1.1rem); max-width: 580px; margin: 0 auto;">손을 들고 자유롭게 질문해 주세요. 발표가 끝난 후에도 언제든 연락 가능합니다.</p>

    <!-- 한국인 매니저 · 윤병현 연락 배너 -->
    <div class="r d6" style="background: linear-gradient(135deg, var(--accent) 0%, var(--accent-deep) 100%); color: #fff; padding: clamp(1.4rem, calc(2.4 * var(--vw)), 2rem) clamp(1.6rem, calc(2.8 * var(--vw)), 2.4rem); display: flex; align-items: center; gap: clamp(1.4rem, calc(2.4 * var(--vw)), 2.2rem); box-shadow: 0 14px 36px -10px rgba(44,74,115,0.35); border-radius: 4px; margin-top: 1.5rem; max-width: 1080px; width: 100%;">
      <div style="display: flex; align-items: center; gap: 12px; flex-shrink: 0; text-align: left;">
        <span style="font-size: clamp(1.8rem, calc(2.4 * var(--vw)), 2.2rem); line-height: 1;" class="pic pic-phone pic-light"></span>
        <div>
          <div style="font-size: 0.72rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--accent-light); font-weight: 800;">긴급 연락 · Emergency</div>
          <div style="font-family: 'Fraunces', serif; font-style: italic; font-size: clamp(1.2rem, calc(1.7 * var(--vw)), 1.5rem); font-weight: 600; line-height: 1.1; margin-top: 2px;">한국인 매니저 · 윤병현</div>
        </div>
      </div>
      <div style="width: 1px; height: 64px; background: rgba(255,255,255,0.2); flex-shrink: 0;"></div>
      <div style="flex: 1; display: grid; grid-template-columns: auto auto; gap: 10px clamp(1rem, calc(2 * var(--vw)), 1.8rem); align-items: center; text-align: left;">
        <div>
          <div style="font-size: 0.64rem; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(255,255,255,0.65); font-weight: 700;">Cebu</div>
          <div style="font-size: clamp(1.05rem, calc(1.4 * var(--vw)), 1.2rem); color: #fff; font-weight: 700; font-variant-numeric: tabular-nums; white-space: nowrap; margin-top: 2px;">+63 947 428 4774</div>
        </div>
        <div>
          <div style="font-size: 0.64rem; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(255,255,255,0.65); font-weight: 700;">Korea</div>
          <div style="font-size: clamp(1.05rem, calc(1.4 * var(--vw)), 1.2rem); color: #fff; font-weight: 700; font-variant-numeric: tabular-nums; white-space: nowrap; margin-top: 2px;">+82 10 6427 4385</div>
        </div>
        <div>
          <div style="font-size: 0.64rem; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(255,255,255,0.65); font-weight: 700;">Email</div>
          <div style="font-size: clamp(0.95rem, calc(1.2 * var(--vw)), 1.05rem); color: #fff; font-weight: 700; margin-top: 2px; white-space: nowrap;">byung-hyun.yoon@lcic.edu.ph</div>
        </div>
        <div>
          <div style="font-size: 0.64rem; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(255,255,255,0.65); font-weight: 700;">KakaoTalk</div>
          <div style="font-size: clamp(1.05rem, calc(1.4 * var(--vw)), 1.2rem); color: #fff; font-weight: 700; margin-top: 2px;">mightymosses</div>
        </div>
      </div>
      <div style="display: flex; flex-direction: column; align-items: center; gap: 4px; flex-shrink: 0;">
        <img loading="lazy" decoding="async" src="../orientation/assets/photos/contact/kakao_qr_yoon.jpg" alt="KakaoTalk QR" style="width: clamp(86px, calc(10 * var(--vw)), 116px); height: clamp(86px, calc(10 * var(--vw)), 116px); background: #fff; padding: 5px; border-radius: 4px; object-fit: contain; display: block;" />
        <div style="font-size: 0.64rem; color: rgba(255,255,255,0.78); letter-spacing: 0.08em; font-weight: 700;">QR · 카카오톡 친구추가</div>
      </div>
    </div>

    <!-- 도움 링크: FAQ · 생활백서 (클릭하면 새 탭) -->
    <div class="qa-links r d7">
      <a class="qa-link" href="https://lcic-campus.com/faq.html" target="_blank" rel="noopener">
        <span class="qa-ico">❓</span>
        <span class="qa-txt"><small>FAQ</small><b>자주 묻는 질문 보기</b></span>
        <span class="qa-arrow">↗</span>
      </a>
      <a class="qa-link" href="https://lcic-campus.com/life-guide.html" target="_blank" rel="noopener">
        <span class="qa-ico">📘</span>
        <span class="qa-txt"><small>Life Guide</small><b>LCIC 생활백서 보기</b></span>
        <span class="qa-arrow">↗</span>
      </a>
    </div>
  </div>
  <style>
    #s-qa .slide-inner > .r.d1:first-child { font-size: min(clamp(8rem, 28vw, 24rem), 30vh) !important; }
    #s-qa .qa-links { display: flex; gap: clamp(0.8rem, 1.6vw, 1.4rem); justify-content: center; flex-wrap: wrap; width: 100%; max-width: 1080px; }
    #s-qa .qa-link { flex: 1 1 260px; display: flex; align-items: center; gap: 0.9rem; text-decoration: none; background: #fff; border: 1px solid rgba(44,74,115,0.18); border-left: 4px solid var(--accent); padding: 0.85rem 1.2rem; border-radius: 4px; color: var(--text); text-align: left; box-shadow: 0 10px 24px -14px rgba(44,74,115,0.35); transition: transform .2s, box-shadow .2s, background .2s; position: relative; z-index: 5; }
    #s-qa .qa-link:hover { transform: translateY(-2px); box-shadow: 0 16px 30px -14px rgba(44,74,115,0.5); background: #f5f8fd; }
    #s-qa .qa-ico { font-size: 1.6rem; line-height: 1; }
    #s-qa .qa-txt { display: flex; flex-direction: column; flex: 1; }
    #s-qa .qa-txt small { font-size: 0.66rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--accent-mid); font-weight: 800; }
    #s-qa .qa-txt b { font-family: 'Fraunces', 'Pretendard', serif; font-style: italic; font-weight: 600; font-size: clamp(1.05rem, 1.5vw, 1.3rem); color: var(--accent-deep); }
    #s-qa .qa-arrow { font-size: 1.2rem; color: var(--accent); font-weight: 800; }
    @media (max-width: 760px) {
      #s-qa .slide-inner { gap: 1rem !important; }
      #s-qa .slide-inner > .r.d6 { flex-direction: column; align-items: flex-start !important; gap: 0.9rem !important; padding: 1.1rem 1.2rem !important; margin-top: 0.4rem !important; }
      #s-qa .slide-inner > .r.d6 > div[style*="width: 1px"] { display: none !important; }
      #s-qa .slide-inner > .r.d6 > div:nth-child(3) { grid-template-columns: 1fr 1fr !important; width: 100%; }
      #s-qa .slide-inner > .r.d6 > div:nth-child(3) > div > div:last-child { white-space: nowrap !important; font-size: 0.86rem !important; }
      #s-qa .slide-inner > .r.d6 > div:nth-child(3) > div:nth-child(3) { grid-column: 1 / -1; }
      #s-qa .slide-inner > .r.d6 > div:last-child { display: none !important; }
      #s-qa .qa-link { flex-basis: 100%; padding: 0.6rem 0.9rem; }
    }
    @media (max-height: 500px) {
      #s-qa .slide-inner { gap: 0.5rem !important; padding-top: 2.6rem !important; }
      #s-qa .slide-inner > .r.d1:first-child { font-size: 22vh !important; }
      #s-qa .slide-inner > .r.d3, #s-qa .slide-inner > p.lead { display: none !important; }
      #s-qa .slide-inner > h2 { font-size: 1.3rem !important; }
      #s-qa .slide-inner > .r.d6 { padding: 0.7rem 1rem !important; margin-top: 0 !important; gap: 1rem !important; }
      #s-qa .slide-inner > .r.d6 > div:last-child { display: none !important; }
      #s-qa .qa-link { padding: 0.45rem 0.9rem; }
      #s-qa .qa-ico { font-size: 1.2rem; }
    }
  </style>
</section>
`);
