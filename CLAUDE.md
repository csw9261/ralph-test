# ralph-test — Claude Code 프로젝트 설정

## 프로젝트 개요
Ralph Loop + Hook + Lint 검증용 Todo 앱.
Django REST Framework(Python)와 Node.js(Express) 두 개의 백엔드 API,
Vanilla JS + HTML 프론트엔드로 구성.
한국어로 소통.

## 기술 스택
- **Django API** (`django-api/`) — Todo CRUD, Python 3.12+, Django REST Framework, pytest, ruff
- **Node API** (`node-api/`) — User 인증, Express, Jest, ESLint
- **Frontend** (`frontend/`) — Vanilla JS + HTML, Django/Node API 연동

## 작업 규칙
1. 코드 작성 전 반드시 기존 구조를 먼저 읽는다
2. 테스트를 먼저 작성한 뒤 구현한다 (TDD)
3. 한 번에 하나의 항목만 구현한다
4. 구현 완료 후 반드시 테스트 + 린트를 통과시킨다
5. 통과하면 fix_plan.md에 [x] 표시 후 git commit

## Ralph 설정
- 작업 목록: `.ralph/fix_plan.md`
- 마스터 프롬프트: `.ralph/PROMPT.md`
- Stop Hook: `scripts/ralph-stop-hook.sh`

## 완료 조건
- `django-api/`: pytest 전체 통과 + ruff 에러 없음
- `node-api/`: jest 전체 통과 + eslint 에러 없음
