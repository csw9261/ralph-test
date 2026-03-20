# 프로젝트 구조 설명

## 디렉토리 구조

```
ralph-test/
├── CLAUDE.md                    # 프로젝트 개요 + Claude 작업 규칙
├── PROJECT_STRUCTURE.md         # 이 파일 — 구조 설명
├── .gitignore
│
├── .claude/
│   └── settings.json            # Claude Code 권한 + Hook 설정
│
├── .ralph/
│   ├── fix_plan.md              # Ralph 할 일 목록 (P1/P2/P3)
│   └── PROMPT.md                # Ralph 마스터 프롬프트
│
├── scripts/
│   ├── ralph-loop.sh            # Ralph 실행 스크립트
│   └── ralph-stop-hook.sh       # 완료 조건 검증 Hook
│
├── django-api/                  # (미생성) Django REST Framework Todo API
├── node-api/                    # (미생성) Node.js Express 인증 API
└── frontend/                    # (미생성) Vanilla JS + HTML 프론트엔드
```

---

## 각 파일/디렉토리 설명

### `CLAUDE.md`
Claude가 프로젝트 시작 시 자동으로 읽는 파일.
프로젝트 개요, 기술 스택, 작업 규칙, Ralph 설정 위치를 정의한다.
Claude는 이 파일을 기준으로 어떤 프로젝트인지, 어떻게 일해야 하는지 파악한다.

---

### `.claude/settings.json`
Claude Code의 동작 규칙을 정의하는 설정 파일.

| 항목 | 설명 |
|---|---|
| `permissions.allow` | Claude가 실행할 수 있는 명령어 목록 |
| `permissions.deny` | 절대 실행 못하게 막는 명령어 (rm -rf, force push 등) |
| `hooks.Stop` | Claude가 작업 완료 시 자동 실행되는 Hook 지정 |

---

### `.ralph/fix_plan.md`
Ralph가 읽는 **할 일 목록**. P1(긴급) → P2(중요) → P3(개선) 순서로 구성.

```markdown
- [ ] 미완료 항목    ← Ralph가 구현할 대상
- [x] 완료된 항목   ← 구현 + 테스트 통과 후 Ralph가 직접 표시
```

Ralph는 이 파일을 읽고 순서대로 구현하며, 완료된 항목은 `[x]`로 바꾸고 git commit한다.

---

### `.ralph/PROMPT.md`
`ralph-loop.sh` 실행 시 Claude에게 전달되는 **지시문**.
역할, 작업 순서, 완료 조건, 절대 금지 사항을 정의한다.

---

### `scripts/ralph-loop.sh`
Ralph를 실행하는 스크립트.

```bash
bash scripts/ralph-loop.sh                   # 기본 실행 (max 30회)
bash scripts/ralph-loop.sh --max-iterations 10   # 반복 횟수 지정
```

실행 시 자동으로 새 브랜치(`ralph/run-YYYYMMDD-HHMM`)를 생성하고 Claude 자율 개발을 시작한다.

---

### `scripts/ralph-stop-hook.sh`
Claude가 작업 완료를 시도할 때마다 자동 실행되는 **검증 스크립트**.
모든 조건을 통과해야만 Claude가 멈출 수 있다.

```
미완료 항목 있음? → block  (계속 작업하라)
Django 테스트 실패? → block
Django 린트 에러?  → block
Node 테스트 실패?  → block
Node 린트 에러?   → block
전부 통과?        → allow  (종료 허용)
max-iterations 초과? → allow (강제 종료)
```

---

### `django-api/` (미생성)
Django REST Framework 기반 Todo CRUD API.

| 엔드포인트 | 설명 |
|---|---|
| `GET /todos` | 전체 목록 조회 |
| `POST /todos` | 새 항목 생성 |
| `GET /todos/:id` | 단건 조회 |
| `PUT /todos/:id` | 수정 |
| `DELETE /todos/:id` | 삭제 |

- 테스트: `pytest`
- 린트: `ruff`

---

### `node-api/` (미생성)
Express 기반 User 인증 API.

| 엔드포인트 | 설명 |
|---|---|
| `POST /auth/register` | 회원가입 |
| `POST /auth/login` | 로그인 (JWT 반환) |
| `GET /auth/me` | 내 정보 조회 |

- 테스트: `Jest`
- 린트: `ESLint`

---

### `frontend/` (미생성)
Vanilla JS + HTML 프론트엔드.
Django API와 Node API를 fetch로 연동하는 Todo 앱 화면.

---

## 전체 실행 흐름

```
bash scripts/ralph-loop.sh
    │
    ├─ .ralph/PROMPT.md → Claude에게 전달
    ├─ 새 브랜치 생성 (ralph/run-YYYYMMDD-HHMM)
    │
    └─ Claude 루프 시작
           │
           ├─ fix_plan.md 읽기 → 미완료 항목 선택
           ├─ 테스트 먼저 작성 (TDD)
           ├─ 구현
           ├─ pytest / jest / ruff / eslint 실행
           ├─ 통과 → fix_plan.md [x] 표시 + git commit
           ├─ 완료 시도
           │
           └─ ralph-stop-hook.sh 실행
                  │
                  ├─ 미통과 → block → 루프 계속
                  └─ 전부 통과 → allow → 종료
```
