/* ===== 진입 게이트 (비밀번호 화면) =====
   index.html 의 <body> 바로 아래에서 이 파일을 불러옵니다.
   게이트를 끄려면 index.html 에서 gate.js 를 불러오는 줄을 지우세요.
   ※ 브라우저에서 확인하는 방식이라 소스 보기로 비밀번호가 보입니다. */

/* ----- 여기만 고치면 됩니다 ----- */
var GATE_PASSWORD = "0201";                    // 비밀번호
var GATE_KEY      = "lcic-ot-2027-jan-v1-0201";     // 바꾸면 이미 들어온 사람도 다시 입력해야 합니다 (기수마다 바꾸기 권장)
var GATE_TITLE    = "LCIC 신입생 오리엔테이션";
var GATE_MESSAGE  = "전달받으신 비밀번호를 입력해 주세요.";
var GATE_ERROR    = "비밀번호가 올바르지 않습니다.";
var GATE_LOGO     = "../orientation/assets/brand/lcic-logo.png";
/* ----- 아래는 화면과 동작입니다 ----- */

(function(){
  // 이미 비밀번호를 맞게 넣은 탭이면 게이트를 만들지 않음 (탭을 닫으면 다시 물어봄)
  if (sessionStorage.getItem(GATE_KEY) === "1") return;

  var css =
    '#ot-gate{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;' +
      'background:linear-gradient(160deg,#0e1d2e 0%,#1f3556 100%);font-family:"Pretendard",-apple-system,sans-serif;}' +
    '#ot-gate .ot-card{width:min(92vw,400px);background:#fafbfc;border-radius:18px;padding:40px 34px 34px;' +
      'box-shadow:0 24px 60px rgba(0,0,0,.4);text-align:center;}' +
    '#ot-gate .ot-logo{height:54px;width:auto;margin-bottom:18px;}' +
    '#ot-gate h1{font-size:1.18rem;color:#0e1d2e;font-weight:800;margin-bottom:6px;letter-spacing:-.01em;}' +
    '#ot-gate p{font-size:.9rem;color:#5a6b80;margin-bottom:22px;line-height:1.5;}' +
    '#ot-gate form{display:flex;flex-direction:column;gap:12px;}' +
    '#ot-gate input{width:100%;padding:14px 16px;font-size:1.1rem;text-align:center;letter-spacing:.3em;' +
      'border:1.5px solid rgba(44,74,115,.25);border-radius:11px;background:#fff;color:#0e1d2e;outline:none;' +
      'transition:border-color .15s;}' +
    '#ot-gate input:focus{border-color:#2c4a73;}' +
    '#ot-gate button{width:100%;padding:13px;font-size:1rem;font-weight:700;color:#fff;background:#2c4a73;' +
      'border:none;border-radius:11px;cursor:pointer;transition:background .15s;}' +
    '#ot-gate button:hover{background:#1f3556;}' +
    '#ot-gate .ot-err{color:#b91c1c;font-size:.85rem;min-height:20px;margin-top:2px;}' +
    'body.ot-locked{overflow:hidden;height:100vh;}';

  var gate = document.createElement('div');
  gate.id = 'ot-gate';
  gate.setAttribute('role', 'dialog');
  gate.setAttribute('aria-modal', 'true');
  gate.setAttribute('aria-label', '비밀번호 입력');
  gate.innerHTML =
    '<style>' + css + '</style>' +
    '<div class="ot-card">' +
      '<img class="ot-logo" alt="LCIC">' +
      '<h1></h1><p></p>' +
      '<form id="ot-gate-form" autocomplete="off">' +
        '<input id="ot-gate-pw" type="password" inputmode="numeric" maxlength="12" placeholder="••••" aria-label="비밀번호">' +
        '<button type="submit">입장하기</button>' +
        '<div class="ot-err" id="ot-gate-err" role="alert"></div>' +
      '</form>' +
    '</div>';
  gate.querySelector('.ot-logo').src = GATE_LOGO;
  gate.querySelector('h1').textContent = GATE_TITLE;
  gate.querySelector('p').textContent = GATE_MESSAGE;

  // 이 스크립트 바로 앞(= body 맨 위)에 끼워 넣어, 슬라이드보다 먼저 화면을 덮는다
  var here = document.currentScript;
  here.parentNode.insertBefore(gate, here);
  document.body.classList.add('ot-locked');

  var form = gate.querySelector('#ot-gate-form'),
      pw   = gate.querySelector('#ot-gate-pw'),
      err  = gate.querySelector('#ot-gate-err');
  pw.focus();

  form.addEventListener('submit', function(e){
    e.preventDefault();
    if (pw.value.trim() === GATE_PASSWORD) {
      sessionStorage.setItem(GATE_KEY, '1');
      gate.remove();
      document.body.classList.remove('ot-locked');
    } else {
      err.textContent = GATE_ERROR; pw.value = ''; pw.focus();
    }
  });
})();
