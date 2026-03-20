# Fix Plan — Ralph/Hook/Lint 검증 Todo 앱
> 생성일: 2026-03-20

## P1: Django Todo API (긴급 — 반드시 완료)
- [x] **Django 프로젝트 초기 설정** — django-api/ 구조 생성, 의존성 설치, DB 설정
- [x] **Todo 모델 구현** — id, title, completed, created_at 필드
- [x] **Todo CRUD API** — GET/POST /todos, GET/PUT/DELETE /todos/:id
- [x] **pytest 테스트 작성** — 각 엔드포인트 성공/실패/엣지케이스
- [x] **ruff 린트 통과** — ruff check, ruff format

## P2: Node.js 인증 API (중요)
- [ ] **Node 프로젝트 초기 설정** — node-api/ 구조 생성, 의존성 설치
- [ ] **User 모델 구현** — id, email, password(해시) 필드
- [ ] **인증 API** — POST /auth/register, POST /auth/login, GET /auth/me
- [ ] **Jest 테스트 작성** — 각 엔드포인트 성공/실패/엣지케이스
- [ ] **ESLint 통과** — eslint 에러 없음

## P3: Frontend 연동 (시간 되면)
- [ ] **HTML 기본 구조** — index.html, Todo 목록/추가/삭제 UI
- [ ] **Django API 연동** — fetch로 Todo CRUD 연동
- [ ] **Node API 연동** — 로그인/회원가입 폼 연동

## 진행 로그
(Ralph가 자동으로 기록)
