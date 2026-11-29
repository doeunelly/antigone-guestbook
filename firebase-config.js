/* Firebase 콘솔 > 프로젝트 설정 > 내 앱(웹)에 나오는 값이에요.
   이 값은 공개되어도 괜찮은 값이에요. 보안은 firestore.rules 가 지켜줍니다. */
window.APP_CONFIG = {
  firebase: {
    apiKey: 'AIzaSyCpDh1RLzmQEDZxyv-edIuZhgpoknVDFhI',
    authDomain: 'antigone-d08e2.firebaseapp.com',
    projectId: 'antigone-d08e2',
    appId: '1:966256975846:web:5c20e8a9355d0d78c18027'
  },
  /* 글 삭제·전체 초기화·데모 버튼을 쓸 수 있는 관리자 구글 계정 (firestore.rules 의 이메일과 같게) */
  adminEmails: ['doeun0658@gmail.com']
};
