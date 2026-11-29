/* claude.ai 안에서 쓰던 저장소(db, user)를 Firebase Firestore 로 대신 연결해 주는 얇은 연결부예요.
   페이지 코드는 그대로이고, 아래에서 같은 모양의 db / user 를 돌려줍니다. */
(function () {
  'use strict';
  var cfg = window.APP_CONFIG || {};
  var fbCfg = cfg.firebase || {};
  var fb = null;
  try {
    if (window.firebase && fbCfg.projectId) { firebase.initializeApp(fbCfg); fb = firebase; }
  } catch (e) { fb = null; }

  var authUser = null;
  var authReady = fb ? new Promise(function (res) {
    var done = false;
    var t = setTimeout(function () { if (!done) { done = true; res(null); } }, 6000);
    fb.auth().onAuthStateChanged(function (u) { authUser = u; if (!done) { done = true; clearTimeout(t); res(u); } });
  }) : Promise.resolve(null);

  /* 주소 뒤에 ?admin 을 붙여 열면 관리자 구글 로그인이 시작돼요. */
  if (fb && /[?&]admin(=|&|$)/.test(location.search)) {
    authReady.then(function (u) {
      if (!u) {
        /* 팝업은 버튼을 직접 눌러야 열려서, 로그인 버튼을 화면에 띄워요. */
        var b = document.createElement('button');
        b.textContent = '관리자 구글 로그인';
        b.style.cssText = 'position:fixed;left:50%;top:40%;transform:translateX(-50%);z-index:99999;padding:16px 28px;font-size:18px;font-weight:700;border:0;border-radius:12px;background:#fff;color:#111;cursor:pointer;box-shadow:0 4px 24px rgba(0,0,0,.5)';
        b.onclick = function () {
          fb.auth().signInWithPopup(new fb.auth.GoogleAuthProvider())
            .then(function () { location.reload(); })
            .catch(function (e) { alert('로그인 실패: ' + (e && e.code ? e.code : e)); });
        };
        document.body.appendChild(b);
      }
    });
  }

  function isAdmin() {
    var email = authUser && authUser.emailVerified && authUser.email;
    return !!email && (cfg.adminEmails || []).indexOf(email) >= 0;
  }

  window.claude = {
    use: async function (name) {
      if (!fb) return null;
      if (name === 'db') return fb.firestore();
      if (name === 'user') {
        await authReady;
        return {
          canEdit: async function () { return isAdmin(); },
          isOwner: async function () { return isAdmin(); },
          can: async function () { return true; },
          id: async function () { return authUser ? authUser.uid : 'guest'; }
        };
      }
      return null;
    }
  };
})();
