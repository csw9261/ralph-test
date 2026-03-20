# Fix Plan — Ralph/Hook/Lint 검증 Todo 앱
> 생성일: 2026-03-20

## P1: Django Todo API (긴급 — 반드시 완료)
- [x] **Django 프로젝트 초기 설정** — django-api/ 구조 생성, 의존성 설치, DB 설정
- [x] **Todo 모델 구현** — id, title, completed, created_at 필드
- [x] **Todo CRUD API** — GET/POST /todos, GET/PUT/DELETE /todos/:id
- [x] **pytest 테스트 작성** — 각 엔드포인트 성공/실패/엣지케이스
- [x] **ruff 린트 통과** — ruff check, ruff format

## P2: Node.js 인증 API (중요)
- [x] **Node 프로젝트 초기 설정** — node-api/ 구조 생성, 의존성 설치
- [x] **User 모델 구현** — id, email, password(해시) 필드
- [x] **인증 API** — POST /auth/register, POST /auth/login, GET /auth/me
- [x] **Jest 테스트 작성** — 각 엔드포인트 성공/실패/엣지케이스
- [x] **ESLint 통과** — eslint 에러 없음

## P3: Frontend 개선 (구체적 기능 구현)
- [x] **프론트엔드 서버** — Node.js(3000)에서 frontend/ 디렉토리 정적 파일 서빙 추가. `http://172.25.158.128:3000` 으로 접근 가능하게
- [x] **회원가입** — 이메일/비밀번호 입력 → Node API POST /auth/register 호출 → 성공 시 자동 로그인
- [x] **로그인** — 이메일/비밀번호 입력 → Node API POST /auth/login 호출 → JWT 토큰 localStorage 저장 → Todo 화면으로 전환
- [x] **로그아웃** — localStorage 토큰 삭제 → 로그인 화면으로 전환
- [x] **Todo 목록** — 페이지 로드 시 Django API GET /todos/ 호출 → 화면에 렌더링. 완료 항목은 취소선 표시
- [x] **Todo 추가** — 입력창에 내용 입력 후 추가 버튼 또는 Enter → POST /todos/ 호출 → 목록 즉시 갱신
- [x] **Todo 완료 토글** — 체크박스 클릭 → PATCH /todos/:id/ {completed: true/false} 호출 → 취소선 즉시 반영
- [x] **Todo 삭제** — 삭제 버튼 클릭 → DELETE /todos/:id/ 호출 → 목록에서 즉시 제거
- [x] **에러 처리** — API 호출 실패 시 화면에 에러 메시지 표시. 비로그인 상태에서 Todo 접근 시 로그인 화면으로 이동

## P4: 버그 수정
- [ ] **API URL 문제 해결** — frontend/app.js에서 API 호출이 실패한다. 원인을 파악하고 수정하라
- [ ] **프론트엔드 동작 검증** — 회원가입, 로그인, Todo 추가/완료/삭제가 실제로 동작하는지 curl로 각 API 엔드포인트를 호출하여 검증하라

## 진행 로그
- 2026-03-20: P1 Django Todo API 완료 (pytest 15/15, ruff 통과)
- 2026-03-20: P2 Node.js 인증 API 완료 (jest 11/11, eslint 통과)
- 2026-03-20: P3 Frontend 완료 (index.html + app.js)
