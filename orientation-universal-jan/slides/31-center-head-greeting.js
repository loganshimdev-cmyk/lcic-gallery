/* 31쪽 · 아래 첫 줄과 마지막 줄은 건드리지 마세요. 그 사이 HTML만 고치면 됩니다. */
addSlide(`
<section class="slide profile-page" id="s15" data-slide="31">
  <span class="section-stamp">CELS · Greeting</span>
  <span class="page-marker"><span>Chapter X</span><span class="rule"></span><span class="pg">31</span></span>
  <div class="slide-inner">
    <div class="head">
      <div>
        <div class="kicker r d1">CELS Center Head · Greeting</div>
        <h2 class="r d2">센터장 인사말.</h2>
      </div>
      <p class="sub r d3">4주 과정 환영 메시지<br/>+ 경력 소개</p>
    </div>

    <!-- Mark Ryen Anderson: 16:9 speech video (left) + Info card (right) -->
    <div class="mark-layout" style="display: grid; grid-template-columns: minmax(0, 1.7fr) minmax(0, 1fr); gap: clamp(1.2rem, calc(2.4 * var(--vw)), 2rem); align-items: center; flex: 1; min-height: 0;">
      <!-- Video + custom controls -->
      <div class="mark-video-wrap r d4" style="display: flex; flex-direction: column; gap: 10px; min-width: 0;">
        <figure class="mark-video"
                style="margin: 0; position: relative; aspect-ratio: 16 / 9; background: #000; overflow: hidden; box-shadow: 0 16px 40px -16px rgba(15,23,42,0.35), 0 4px 12px rgba(15,23,42,0.08);">
          <video class="mark-video-el" muted playsinline preload="none"
                 style="width: 100%; height: 100%; object-fit: contain; background: #000; display: block; cursor: pointer;">
            <source src="../orientation/assets/videos/mark_speech.mp4" type="video/mp4">
          </video>
          <figcaption style="position: absolute; left: 12px; bottom: 12px; padding: 4px 10px; background: rgba(15,23,42,0.7); color: #fff; font-size: 0.72rem; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; border-radius: 2px; pointer-events: none;">Welcome Message · Mark Anderson</figcaption>
          <!-- Big center play overlay (visible until first play) -->
          <button type="button" class="mark-poster-play" aria-label="영상 재생"
                  style="position: absolute; inset: 0; background: rgba(15,23,42,0.45); border: 0; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: opacity 0.25s ease; z-index: 2;">
            <span style="display: inline-flex; align-items: center; justify-content: center; width: clamp(64px, calc(8 * var(--vw)), 96px); height: clamp(64px, calc(8 * var(--vw)), 96px); background: rgba(255,255,255,0.95); border-radius: 50%; box-shadow: 0 8px 28px rgba(0,0,0,0.35); color: var(--accent); font-size: clamp(1.8rem, calc(2.6 * var(--vw)), 2.6rem); padding-left: 6px;">▶</span>
          </button>
          <!-- State badge: shows current state in corner -->
          <div class="mark-state-badge" style="position: absolute; top: 12px; right: 12px; padding: 4px 10px; background: rgba(15,23,42,0.7); color: #fff; font-size: 0.7rem; font-weight: 700; letter-spacing: 0.04em; border-radius: 999px; pointer-events: none; backdrop-filter: blur(4px);">▶ 재생 대기</div>
        </figure>

        <!-- Time bar / Seek bar -->
        <div class="mark-timebar" role="group" aria-label="재생 시간 바">
          <span class="mt-time mt-current">0:00</span>
          <div class="mt-track" tabindex="0" role="slider" aria-label="재생 위치"
               aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
            <div class="mt-buffered"></div>
            <div class="mt-played"></div>
            <div class="mt-knob"></div>
          </div>
          <span class="mt-time mt-duration">0:00</span>
        </div>

        <!-- Custom playback controls -->
        <div class="mark-controls" role="group" aria-label="영상 컨트롤"
             style="display: flex; gap: 8px; align-items: stretch;">
          <button type="button" class="mc-btn mc-play" aria-label="재생 / 일시정지">
            <span class="mc-ico mc-ico-play">▶</span>
            <span class="mc-ico mc-ico-pause" style="display:none;">⏸</span>
            <span class="mc-lbl mc-lbl-play">재생</span>
            <span class="mc-lbl mc-lbl-pause" style="display:none;">일시정지</span>
          </button>
          <button type="button" class="mc-btn mc-restart" aria-label="다시 재생">
            <span class="mc-ico">↻</span><span class="mc-lbl">다시 재생</span>
          </button>
          <button type="button" class="mc-btn mc-stop" aria-label="정지">
            <span class="mc-ico">■</span><span class="mc-lbl">정지</span>
          </button>
          <button type="button" class="mc-btn mc-mute" aria-label="소리">
            <span class="mc-ico mc-ico-muted pic pic-volume-x"></span>
            <span class="mc-ico mc-ico-sound pic pic-volume-2" style="display:none;"></span>
            <span class="mc-lbl mc-lbl-muted">소리 켜기</span>
            <span class="mc-lbl mc-lbl-sound" style="display:none;">음소거</span>
          </button>
          <button type="button" class="mc-btn mc-fullscreen" aria-label="전체 화면">
            <span class="mc-ico mc-ico-enter pic pic-maximize"></span>
            <span class="mc-ico mc-ico-exit pic pic-minimize" style="display:none;"></span>
            <span class="mc-lbl mc-lbl-enter">전체 화면</span>
            <span class="mc-lbl mc-lbl-exit" style="display:none;">전체화면 종료</span>
          </button>
        </div>
      </div>

      <!-- Info card -->
      <div class="pcard r d5" style="margin: 0;">
        <div class="info" style="padding: clamp(1.2rem, calc(2 * var(--vw)), 1.8rem);">
          <div class="role">CELS 센터장</div>
          <div class="name">Mark Ryen<br/>Anderson</div>
          <ul class="deg">
            <li><b>M.Ed &amp; Ed.D</b> · American College of Education</li>
            <li><b>M.Edu</b> · Curriculum &amp; Instruction in Teaching English Learners</li>
            <li><b>Ed.D</b> · Instructional Technology · Second Language Instruction · International Education</li>
          </ul>
        </div>
      </div>
    </div>
  </div>

  <style>
    #s15 .mark-controls .mc-btn {
      flex: 1;
      display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      padding: 10px 12px;
      background: #fff;
      border: 1px solid rgba(15,23,42,0.12);
      border-radius: 8px;
      font-family: inherit;
      font-size: 0.82rem;
      font-weight: 700;
      color: #1f2937;
      cursor: pointer;
      transition: background 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease;
      box-shadow: 0 2px 6px -2px rgba(15,23,42,0.1);
    }
    #s15 .mark-controls .mc-btn:hover {
      background: #f3f4f6;
      transform: translateY(-1px);
      box-shadow: 0 4px 10px -3px rgba(15,23,42,0.18);
    }
    #s15 .mark-controls .mc-btn:active { transform: translateY(0); }
    #s15 .mark-controls .mc-ico { font-size: 0.95rem; line-height: 1; }
    #s15 .mark-controls .mc-play {
      background: var(--accent);
      color: #fff;
      border-color: var(--accent);
    }
    #s15 .mark-controls .mc-play:hover { background: var(--accent-deep); }

    /* Fullscreen — when video figure goes fullscreen, fill the whole screen with black */
    #s15 .mark-video:fullscreen {
      width: calc(100 * var(--vw)); height: calc(100 * var(--vh));
      aspect-ratio: auto;
      background: #000;
      display: flex; align-items: center; justify-content: center;
    }
    #s15 .mark-video:-webkit-full-screen {
      width: calc(100 * var(--vw)); height: calc(100 * var(--vh));
      background: #000;
    }
    #s15 .mark-video:fullscreen video { width: 100%; height: 100%; }

    /* Time bar / Seek bar */
    #s15 .mark-timebar {
      display: flex; align-items: center; gap: 10px;
      padding: 4px 2px;
      font-family: 'SF Mono', Consolas, monospace;
      font-size: 0.78rem;
      color: #475569;
      user-select: none;
    }
    #s15 .mt-time {
      flex-shrink: 0;
      min-width: 44px;
      font-variant-numeric: tabular-nums;
      font-weight: 700;
      text-align: center;
    }
    #s15 .mt-track {
      position: relative;
      flex: 1;
      height: 6px;
      background: #e5e7eb;
      border-radius: 999px;
      cursor: pointer;
      transition: height 0.15s ease;
    }
    #s15 .mt-track:hover, #s15 .mt-track:focus-visible { height: 10px; outline: none; }
    #s15 .mt-buffered {
      position: absolute; top: 0; left: 0; bottom: 0;
      background: rgba(15,23,42,0.18);
      border-radius: 999px;
      width: 0%;
      pointer-events: none;
    }
    #s15 .mt-played {
      position: absolute; top: 0; left: 0; bottom: 0;
      background: var(--accent);
      border-radius: 999px;
      width: 0%;
      pointer-events: none;
    }
    #s15 .mt-knob {
      position: absolute; top: 50%;
      left: 0%;
      transform: translate(-50%, -50%);
      width: 14px; height: 14px;
      background: #fff;
      border: 2px solid var(--accent);
      border-radius: 50%;
      box-shadow: 0 2px 6px rgba(15,23,42,0.2);
      pointer-events: none;
      transition: transform 0.15s ease;
    }
    #s15 .mt-track:hover .mt-knob,
    #s15 .mt-track:focus-visible .mt-knob,
    #s15 .mt-track.mt-dragging .mt-knob {
      transform: translate(-50%, -50%) scale(1.25);
    }
    #s15 .mt-track.mt-dragging { height: 10px; }

    @media (max-width: 900px) {
      #s15 .mark-layout { grid-template-columns: 1fr; }
    }
  </style>
  <script>
    (function(){
      var v = document.querySelector('#s15 .mark-video-el');
      if(!v) return;
      var badge = document.querySelector('#s15 .mark-state-badge');
      var btnPlay = document.querySelector('#s15 .mc-play');
      var btnRestart = document.querySelector('#s15 .mc-restart');
      var btnStop = document.querySelector('#s15 .mc-stop');
      var btnMute = document.querySelector('#s15 .mc-mute');
      var btnFs = document.querySelector('#s15 .mc-fullscreen');
      var figure = document.querySelector('#s15 .mark-video');
      var posterBtn = document.querySelector('#s15 .mark-poster-play');

      function setBadge(text){ if(badge) badge.textContent = text; }
      function syncPlayBtn(){
        var playIco = btnPlay.querySelector('.mc-ico-play');
        var pauseIco = btnPlay.querySelector('.mc-ico-pause');
        var playLbl = btnPlay.querySelector('.mc-lbl-play');
        var pauseLbl = btnPlay.querySelector('.mc-lbl-pause');
        var playing = !v.paused && !v.ended;
        playIco.style.display = playing ? 'none' : '';
        pauseIco.style.display = playing ? '' : 'none';
        playLbl.style.display = playing ? 'none' : '';
        pauseLbl.style.display = playing ? '' : 'none';
      }
      function syncMuteBtn(){
        var mIco = btnMute.querySelector('.mc-ico-muted');
        var sIco = btnMute.querySelector('.mc-ico-sound');
        var mLbl = btnMute.querySelector('.mc-lbl-muted');
        var sLbl = btnMute.querySelector('.mc-lbl-sound');
        mIco.style.display = v.muted ? '' : 'none';
        sIco.style.display = v.muted ? 'none' : '';
        mLbl.style.display = v.muted ? '' : 'none';
        sLbl.style.display = v.muted ? 'none' : '';
      }

      function hidePoster(){ if(posterBtn) posterBtn.style.display = 'none'; }
      function showPoster(){ if(posterBtn) posterBtn.style.display = 'flex'; }

      v.addEventListener('play',  function(){ setBadge('▶ 재생 중'); syncPlayBtn(); hidePoster(); });
      v.addEventListener('pause', function(){
        if(v.ended) return;
        setBadge('⏸ 일시정지'); syncPlayBtn();
      });
      v.addEventListener('ended', function(){ setBadge('↻ 클릭해서 다시 재생'); syncPlayBtn(); });
      v.addEventListener('volumechange', syncMuteBtn);

      if(posterBtn){
        posterBtn.addEventListener('click', function(e){
          e.stopPropagation();
          v.play();
        });
      }

      btnPlay.addEventListener('click', function(){
        if(v.paused || v.ended){ v.play(); } else { v.pause(); }
      });
      btnRestart.addEventListener('click', function(){
        v.currentTime = 0; v.play();
      });
      btnStop.addEventListener('click', function(){
        v.pause(); v.currentTime = 0;
        setBadge('■ 정지'); syncPlayBtn();
      });
      btnMute.addEventListener('click', function(){
        v.muted = !v.muted;
      });

      // ===== Fullscreen =====
      function isFs(){
        return document.fullscreenElement === figure
            || document.webkitFullscreenElement === figure
            || document.msFullscreenElement === figure;
      }
      function syncFsBtn(){
        var enterIco = btnFs.querySelector('.mc-ico-enter');
        var exitIco  = btnFs.querySelector('.mc-ico-exit');
        var enterLbl = btnFs.querySelector('.mc-lbl-enter');
        var exitLbl  = btnFs.querySelector('.mc-lbl-exit');
        var on = isFs();
        enterIco.style.display = on ? 'none' : '';
        exitIco.style.display  = on ? '' : 'none';
        enterLbl.style.display = on ? 'none' : '';
        exitLbl.style.display  = on ? '' : 'none';
      }
      btnFs.addEventListener('click', function(){
        if(isFs()){
          (document.exitFullscreen || document.webkitExitFullscreen || document.msExitFullscreen).call(document);
        } else {
          var req = figure.requestFullscreen || figure.webkitRequestFullscreen || figure.msRequestFullscreen;
          if(req){
            req.call(figure).catch(function(err){
              // iOS Safari fallback: fullscreen the <video> element instead
              if(v.webkitEnterFullscreen) v.webkitEnterFullscreen();
            });
          } else if(v.webkitEnterFullscreen){
            v.webkitEnterFullscreen();
          }
        }
      });
      document.addEventListener('fullscreenchange', syncFsBtn);
      document.addEventListener('webkitfullscreenchange', syncFsBtn);
      document.addEventListener('msfullscreenchange', syncFsBtn);

      // Click video itself = play/pause toggle
      v.addEventListener('click', function(){
        if(v.paused || v.ended){ v.play(); } else { v.pause(); }
      });

      // ===== Time bar / Seek bar =====
      var track = document.querySelector('#s15 .mt-track');
      var played = document.querySelector('#s15 .mt-played');
      var buffered = document.querySelector('#s15 .mt-buffered');
      var knob = document.querySelector('#s15 .mt-knob');
      var elCur = document.querySelector('#s15 .mt-current');
      var elDur = document.querySelector('#s15 .mt-duration');

      function fmt(s){
        if(!isFinite(s) || s < 0) s = 0;
        var m = Math.floor(s / 60);
        var sec = Math.floor(s % 60);
        return m + ':' + (sec < 10 ? '0' : '') + sec;
      }
      function updateProgress(){
        if(!v.duration || !isFinite(v.duration)) return;
        var pct = (v.currentTime / v.duration) * 100;
        played.style.width = pct + '%';
        knob.style.left = pct + '%';
        elCur.textContent = fmt(v.currentTime);
        track.setAttribute('aria-valuenow', Math.round(pct));
      }
      function updateBuffered(){
        if(!v.buffered.length || !v.duration) return;
        var end = v.buffered.end(v.buffered.length - 1);
        buffered.style.width = ((end / v.duration) * 100) + '%';
      }
      function updateDuration(){
        if(isFinite(v.duration)) elDur.textContent = fmt(v.duration);
      }

      v.addEventListener('timeupdate', updateProgress);
      v.addEventListener('progress', updateBuffered);
      v.addEventListener('loadedmetadata', function(){ updateDuration(); updateProgress(); });
      v.addEventListener('durationchange', updateDuration);
      if(v.readyState >= 1) { updateDuration(); updateProgress(); }

      // Click / drag to seek
      var dragging = false;
      function seekFromEvent(e){
        var rect = track.getBoundingClientRect();
        var clientX = (e.touches && e.touches[0]) ? e.touches[0].clientX : e.clientX;
        var ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
        if(isFinite(v.duration)) v.currentTime = ratio * v.duration;
      }
      track.addEventListener('mousedown', function(e){
        dragging = true;
        track.classList.add('mt-dragging');
        seekFromEvent(e);
      });
      document.addEventListener('mousemove', function(e){
        if(!dragging) return;
        seekFromEvent(e);
      });
      document.addEventListener('mouseup', function(){
        if(!dragging) return;
        dragging = false;
        track.classList.remove('mt-dragging');
      });
      // Touch support
      track.addEventListener('touchstart', function(e){
        dragging = true;
        track.classList.add('mt-dragging');
        seekFromEvent(e);
      });
      document.addEventListener('touchmove', function(e){
        if(!dragging) return;
        seekFromEvent(e);
      });
      document.addEventListener('touchend', function(){
        if(!dragging) return;
        dragging = false;
        track.classList.remove('mt-dragging');
      });
      // Keyboard: arrow keys to seek ±5s on focused track
      track.addEventListener('keydown', function(e){
        if(!isFinite(v.duration)) return;
        if(e.key === 'ArrowLeft')  { v.currentTime = Math.max(0, v.currentTime - 5); e.preventDefault(); }
        if(e.key === 'ArrowRight') { v.currentTime = Math.min(v.duration, v.currentTime + 5); e.preventDefault(); }
        if(e.key === 'Home')       { v.currentTime = 0; e.preventDefault(); }
        if(e.key === 'End')        { v.currentTime = v.duration; e.preventDefault(); }
      });

      // Init UI to current state
      syncPlayBtn();
      syncMuteBtn();
      syncFsBtn();
    })();
  </script>
</section>
`);
