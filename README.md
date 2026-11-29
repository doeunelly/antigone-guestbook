# 안티고네 배우 방명록

관객이 휴대폰으로 배우 사진을 눌러 ID카드에 메시지를 쓰면, 공연장 스크린에 ID카드가 컨베이어 벨트처럼 흘러갑니다.
서버 없이 정적 사이트(Vercel) + 글 저장소(Firebase Firestore)로 동작해요. 빌드 과정은 없습니다.

## 파일
- `index.html` 페이지 전부 (작성 화면 + 스크린 화면)
- `photos/` 배우 사진 16장 (보정 없이 잘라낸 원본 비율)
- `firebase-config.js` ← **여기에 내 Firebase 값을 넣어요**
- `backend.js` 저장소 연결부 (고칠 필요 없음)
- `firestore.rules` Firestore 보안 규칙 (콘솔에 붙여넣기)
- `vercel.json` 사진 캐시 설정

## 1. Firebase 준비 (무료 요금제로 시작 가능)
1. https://console.firebase.google.com 에서 프로젝트 만들기
2. 프로젝트 설정 → 내 앱 → **웹 앱(</>) 추가** → 나오는 `firebaseConfig` 값을 `firebase-config.js` 의 apiKey / authDomain / projectId / appId 에 붙여넣기
3. **Firestore Database** → 데이터베이스 만들기 (위치는 서울 asia-northeast3 권장)
4. Firestore → **규칙** 탭 → `firestore.rules` 내용을 붙여넣고, 관리자 이메일을 내 구글 계정으로 바꾼 뒤 **게시**
   - `firebase-config.js` 의 `adminEmails` 도 같은 이메일로 바꾸기
5. **Authentication** → 시작하기 → 로그인 방법 → **Google** 사용 설정 (관리자 로그인용)
6. 배포 후 Authentication → 설정 → **승인된 도메인**에 Vercel 주소(예: `내프로젝트.vercel.app`) 추가

## 2. GitHub에 올리기
```bash
cd 이_폴더
git init
git add .
git commit -m "안티고네 배우 방명록"
git branch -M main
git remote add origin https://github.com/내아이디/저장소이름.git
git push -u origin main
```

## 3. Vercel로 배포
1. https://vercel.com → **Add New… → Project** → 위 GitHub 저장소 Import
2. Framework Preset: **Other**, Build Command / Output Directory 는 비워 둔 채 **Deploy**
3. 이후 `git push` 할 때마다 자동으로 다시 배포돼요.

## 사용 주소
- 관객 (QR로 안내): `https://내프로젝트.vercel.app`
- 공연장 스크린: `https://내프로젝트.vercel.app/#screen` (F 키로 전체 화면)
- 관리자: `https://내프로젝트.vercel.app/?admin#screen` → 구글 로그인 후 글 삭제(카드에 마우스), 전체 초기화, 데모 버튼 사용

## 무료로 쓰기 (요금이 나오지 않게)
- Firebase는 **Spark(무료) 요금제 그대로** 쓰세요. 결제 정보(카드)를 등록하거나 **Blaze로 업그레이드하지 않으면** 요금이 청구되지 않아요. 무료 한도를 넘으면 청구되는 대신 그날 사용이 막혀요.
- Firestore 무료 한도(Spark): 쓰기 하루 2만 건, 읽기 하루 5만 건, 저장 1GiB (Firebase 요금 안내 기준, 바뀔 수 있어요).
- 이 프로젝트는 읽기를 아끼도록 만들어져 있어요. 관객 휴대폰은 글을 쓰기만 하고 목록은 읽지 않으며, 스크린 화면만 최근 5분 안의 글을 읽어요. 글 1건 = 쓰기 1건 + 스크린에서 읽기 1건 정도예요.
- Vercel은 **Hobby(무료)** 요금제로 배포하세요. 개인·비영리 용도 전용이고, 한도를 넘으면 청구 대신 일정 기간 제한돼요.
- GitHub 저장소는 무료 계정으로 충분해요.

## 참고
- 관객은 로그인 없이 글을 쓸 수 있어요. 대신 누구나 글을 올릴 수 있으니, 행사 전 테스트 글은 관리자 화면의 "전체 초기화"로 지워 주세요.
- 글은 올라온 지 5분 뒤 스크린에서 내려가지만 Firestore에는 남습니다. 공연 후 ID카드 JPG로 뽑아 배우에게 전달할 수 있어요.
- Firebase 요금·무료 한도는 Firebase 요금 안내에서 행사 규모에 맞는지 확인해 주세요.
