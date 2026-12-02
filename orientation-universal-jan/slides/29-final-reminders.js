/* 29쪽 · 아래 첫 줄과 마지막 줄은 건드리지 마세요. 그 사이 HTML만 고치면 됩니다. */
addSlide(`
<section class="slide" id="s-top5" data-slide="29" style="background: var(--paper-warm);">
  <span class="section-stamp">Final Reminders</span>
  <span class="page-marker"><span>Chapter X</span><span class="rule"></span><span class="pg">29</span></span>
  <div class="slide-inner" style="gap: clamp(1rem, calc(2 * var(--vh)), 1.6rem);">
    <div style="display: flex; justify-content: space-between; align-items: end; padding-bottom: 12px; border-bottom: 3px solid var(--ink);">
      <div>
        <div class="kicker r d1">Top 5 · 꼭 기억하세요</div>
        <h2 class="r d2" style="font-family: 'Fraunces', serif; font-style: italic; font-weight: 500; font-size: clamp(2.8rem, calc(5 * var(--vw)), 4.4rem); letter-spacing: -0.03em;">주요 공지.</h2>
      </div>
      <span class="r d3" style="font-size: 0.85rem; color: var(--text-dim); letter-spacing: 0.15em; text-transform: uppercase; font-weight: 600;">기억해 두세요</span>
    </div>

    <div style="display: grid; grid-template-columns: 1.55fr 1fr; gap: clamp(1.6rem, calc(3.2 * var(--vw)), 3rem); flex: 1; min-height: 0; align-items: stretch;">

      <!-- 좌측: 텍스트 나열식 5개 항목 -->
      <ol style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; justify-content: space-around;">
        <li class="r d3" style="display: grid; grid-template-columns: clamp(60px, calc(6 * var(--vw)), 88px) 1fr; gap: clamp(1rem, calc(1.8 * var(--vw)), 1.6rem); align-items: baseline; padding: clamp(0.6rem, calc(1 * var(--vh)), 0.9rem) 0; border-top: 1px solid var(--rule-strong);">
          <span style="font-family: 'Fraunces', serif; font-style: italic; font-weight: 500; font-size: clamp(2.2rem, calc(3.6 * var(--vw)), 3rem); color: var(--accent); line-height: 1;">01</span>
          <div>
            <h3 style="font-size: clamp(1.4rem, calc(2.2 * var(--vw)), 1.9rem); font-weight: 800; letter-spacing: -0.025em; color: var(--ink); line-height: 1.1;">출석률 80% 이상</h3>
            <p style="font-size: clamp(0.95rem, calc(1.2 * var(--vw)), 1.1rem); color: var(--text-dim); line-height: 1.55; margin-top: 6px;">결석 사유는 담당 선생님께 즉시 보고.</p>
          </div>
        </li>

        <li class="r d4" style="display: grid; grid-template-columns: clamp(60px, calc(6 * var(--vw)), 88px) 1fr; gap: clamp(1rem, calc(1.8 * var(--vw)), 1.6rem); align-items: baseline; padding: clamp(0.6rem, calc(1 * var(--vh)), 0.9rem) 0; border-top: 1px solid var(--rule-strong);">
          <span style="font-family: 'Fraunces', serif; font-style: italic; font-weight: 500; font-size: clamp(2.2rem, calc(3.6 * var(--vw)), 3rem); color: var(--accent); line-height: 1;">02</span>
          <div>
            <h3 style="font-size: clamp(1.4rem, calc(2.2 * var(--vw)), 1.9rem); font-weight: 800; letter-spacing: -0.025em; color: var(--ink); line-height: 1.1;">통금 22:00</h3>
            <p style="font-size: clamp(0.95rem, calc(1.2 * var(--vw)), 1.1rem); color: var(--text-dim); line-height: 1.55; margin-top: 6px;">밤 10시 이전 입실 필수. 외박은 금요일·토요일 밤만 가능(평일·일요일 밤 불가). 지정 여행사 예약 후 그 주 목요일까지 신청해 승인받아야 합니다.</p>
          </div>
        </li>

        <li class="r d5" style="display: grid; grid-template-columns: clamp(60px, calc(6 * var(--vw)), 88px) 1fr; gap: clamp(1rem, calc(1.8 * var(--vw)), 1.6rem); align-items: baseline; padding: clamp(0.6rem, calc(1 * var(--vh)), 0.9rem) 0; border-top: 1px solid var(--rule-strong);">
          <span style="font-family: 'Fraunces', serif; font-style: italic; font-weight: 500; font-size: clamp(2.2rem, calc(3.6 * var(--vw)), 3rem); color: var(--warning); line-height: 1;">03</span>
          <div>
            <h3 style="font-size: clamp(1.4rem, calc(2.2 * var(--vw)), 1.9rem); font-weight: 800; letter-spacing: -0.025em; color: var(--warning); line-height: 1.1;">금지 행위</h3>
            <p style="font-size: clamp(0.95rem, calc(1.2 * var(--vw)), 1.1rem); color: var(--text-dim); line-height: 1.55; margin-top: 6px;">음주 · 흡연 · 이성 출입 — 1회 적발 경고 / 2회 즉시 퇴교.</p>
          </div>
        </li>

        <li class="r d6" style="display: grid; grid-template-columns: clamp(60px, calc(6 * var(--vw)), 88px) 1fr; gap: clamp(1rem, calc(1.8 * var(--vw)), 1.6rem); align-items: baseline; padding: clamp(0.6rem, calc(1 * var(--vh)), 0.9rem) 0; border-top: 1px solid var(--rule-strong);">
          <span style="font-family: 'Fraunces', serif; font-style: italic; font-weight: 500; font-size: clamp(2.2rem, calc(3.6 * var(--vw)), 3rem); color: var(--accent); line-height: 1;">04</span>
          <div>
            <h3 style="font-size: clamp(1.4rem, calc(2.2 * var(--vw)), 1.9rem); font-weight: 800; letter-spacing: -0.025em; color: var(--ink); line-height: 1.1;">비상 연락처 저장</h3>
            <p style="font-size: clamp(0.95rem, calc(1.2 * var(--vw)), 1.1rem); color: var(--text-dim); line-height: 1.55; margin-top: 6px;">한국인 매니저 · House Parents 번호를 미리 저장해 두세요.</p>
          </div>
        </li>

        <li class="r d7" style="display: grid; grid-template-columns: clamp(60px, calc(6 * var(--vw)), 88px) 1fr; gap: clamp(1rem, calc(1.8 * var(--vw)), 1.6rem); align-items: baseline; padding: clamp(0.6rem, calc(1 * var(--vh)), 0.9rem) 0; border-top: 1px solid var(--rule-strong); border-bottom: 1px solid var(--rule-strong);">
          <span style="font-family: 'Fraunces', serif; font-style: italic; font-weight: 500; font-size: clamp(2.2rem, calc(3.6 * var(--vw)), 3rem); color: var(--accent); line-height: 1;">05</span>
          <div>
            <h3 style="font-size: clamp(1.4rem, calc(2.2 * var(--vw)), 1.9rem); font-weight: 800; letter-spacing: -0.025em; color: var(--ink); line-height: 1.1;">즐겨라!</h3>
            <p style="font-size: clamp(0.95rem, calc(1.2 * var(--vw)), 1.1rem); color: var(--text-dim); line-height: 1.55; margin-top: 6px;">4주는 짧습니다. 영어로 도전하고, 친구를 만들고, 적극 참여하세요.</p>
          </div>
        </li>
      </ol>

      <!-- 우측: 비상 연락처 2개 카드 -->
      <aside style="display: flex; flex-direction: column; gap: clamp(0.9rem, calc(1.6 * var(--vh)), 1.3rem); min-height: 0;">
        <!-- 한국인 매니저 (다크 어큰트) -->
        <div class="r d4" style="background: linear-gradient(135deg, var(--accent) 0%, var(--accent-deep) 100%); color: #fff; padding: clamp(1.3rem, calc(2.2 * var(--vw)), 1.8rem); display: flex; flex-direction: column; gap: 8px; flex: 1; box-shadow: 0 14px 36px -12px rgba(44,74,115,0.4); position: relative; overflow: hidden;">
          <div style="display: flex; align-items: center; gap: 10px;">
            <span class="pic pic-phone pic-light" style="font-size: clamp(1.3rem, calc(1.7 * var(--vw)), 1.6rem);"></span>
            <div style="font-size: 0.72rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--accent-light); font-weight: 800;">Korean Manager</div>
          </div>
          <h4 style="font-family: 'Fraunces', serif; font-style: italic; font-weight: 500; font-size: clamp(1.4rem, calc(1.95 * var(--vw)), 1.7rem); line-height: 1; color: #fff; margin-top: 4px;">윤병현</h4>
          <div style="height: 1px; background: rgba(255,255,255,0.18); margin: 6px 0;"></div>
          <div style="font-size: clamp(1.25rem, calc(1.7 * var(--vw)), 1.5rem); font-weight: 800; color: #fff; font-variant-numeric: tabular-nums; letter-spacing: -0.01em; white-space: nowrap;">+63 947 428 4774</div>
          <div style="font-size: clamp(0.88rem, calc(1.05 * var(--vw)), 1rem); color: rgba(255,255,255,0.85); font-variant-numeric: tabular-nums;">한국 · <b style="color:#fff;">+82 10 6427 4385</b></div>
          <div style="font-size: clamp(0.88rem, calc(1.05 * var(--vw)), 1rem); color: rgba(255,255,255,0.85);">카카오톡 · <b style="color:#fff;">mightymosses</b></div>
        </div>

        <!-- House Parents (라이트) -->
        <div class="r d5" style="background: #fff; border: 1px solid var(--rule-strong); padding: clamp(1.3rem, calc(2.2 * var(--vw)), 1.8rem); display: flex; flex-direction: column; gap: 8px; flex: 1; box-shadow: 0 10px 28px -14px rgba(15,23,42,0.18); position: relative;">
          <div style="display: flex; align-items: center; gap: 10px;">
            <span class="pic pic-home" style="font-size: clamp(1.3rem, calc(1.7 * var(--vw)), 1.6rem);"></span>
            <div style="font-size: 0.72rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--accent); font-weight: 800;">House Parents</div>
          </div>
          <h4 style="font-family: 'Fraunces', serif; font-style: italic; font-weight: 500; font-size: clamp(1.4rem, calc(1.95 * var(--vw)), 1.7rem); line-height: 1; color: var(--ink); margin-top: 4px;">기숙사 담당</h4>
          <div style="height: 1px; background: var(--rule-strong); margin: 6px 0;"></div>
          <div style="font-size: clamp(1.25rem, calc(1.7 * var(--vw)), 1.5rem); font-weight: 800; color: var(--accent); font-variant-numeric: tabular-nums; letter-spacing: -0.01em;">+63 917 706 6062</div>
          <div style="font-size: clamp(0.88rem, calc(1.05 * var(--vw)), 1rem); color: var(--text-dim);">기숙사 생활 · 시설 문의</div>
        </div>
      </aside>
    </div>

  </div>
</section>
`);
