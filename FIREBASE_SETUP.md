# 선택형 Firebase 동기화 설정
기존 로컬/PWA 학습은 그대로 유지합니다. 기본값은 비활성입니다. 공개 웹 설정만 사용하며 서비스 계정 JSON, 비밀번호, OAuth client secret, Admin SDK 키를 GitHub에 올리지 마세요.

1. https://console.firebase.google.com/ 에서 운영자 소유 프로젝트를 만들고 웹 앱을 등록합니다.
2. Authentication > Sign-in method > Google을 사용 설정하고 지원 이메일을 설정합니다. Settings > Authorized domains에 rjsdud24.github.io를 추가합니다.
3. Cloud Firestore Standard를 프로덕션 모드로 생성합니다. 기존 프로젝트라면 기존 규칙을 지우지 말고 studyNoteUsers 경로 규칙을 병합합니다. `firestore.rules` 내용을 Firestore Rules에 게시합니다. 공개 읽기/쓰기 테스트 규칙은 사용하지 않습니다.
4. 프로젝트 설정 > 웹 앱에서 제공하는 firebaseConfig 객체를 `firebase-config.json`의 firebaseConfig 값에 넣고 enabled를 true로 변경합니다. Firebase 웹 구성 값만 넣습니다. 규칙이 배포되기 전에는 활성화하지 않습니다.
5. GitHub Pages 배포가 완료되면 Chrome에서 사이트를 열고 기록 탭의 기기 동기화 버튼을 사용합니다. 팝업 로그인이 제한되는 PWA에서는 일반 Chrome에서 시도합니다.

## 테스트
- 로그인하지 않고 비행기 모드에서 기존 기능이 작동하는지 확인.
- 테스트 계정 A로 첫 기기에서 동기화, 빈 두 번째 기기에서 동일 계정 동기화.
- 서로 다른 메모를 수정해 병합되는지, 같은 항목을 수정해 충돌이 표시되는지 확인.
- 계정 B로 A의 UID 문서를 읽거나 수정할 수 없는지 Firestore Rules Playground에서 검증.
- 동기화 중 오프라인 전환 시 기존 기기 기록이 남는지 확인.
- 동기화 데이터는 학습 기록/설정의 허용 목록만 포함. PDF, 인증 정보는 제외. 계정별 UID 경로. 동기화 전 로컬 기록을 별도 백업 권장.
- 단일 스냅샷의 UTF-8 용량 제한 600KB. 컴활 기록과 일별 타이머 기록은 각 저장 키 단위로 충돌 처리. 서로 다른 계정을 한 브라우저에서 섞어 사용하지 않도록 첫 동기화 계정에 연결.
- 초기 버전은 수동 동기화. 동기화 전에 타이머 정지 및 입력 완료 권장. 서버에서 읽어온 기록 적용 시 페이지를 다시 로드합니다.
- 운영자가 Firebase 콘솔에서 데이터에 접근할 수 있으므로 사용자에게 클라우드 저장 및 개인정보 처리 사실을 고지해야 합니다. 사용자별 규칙은 다른 일반 사용자 접근을 막지만 종단간 암호화는 아닙니다.
- 사용량 및 요금은 Firebase 콘솔에서 확인합니다.