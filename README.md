# ralph-test - 실패
Ralph Loop + Hook + Lint 설정 테스트 프로젝트 (Django REST + Node.js + Vanilla JS)

---

## 서버 구성

| 서버 | 포트 | 역할 |
|---|---|---|
| Django | 8000 | Todo CRUD API |
| Node.js | 3000 | 인증 API |
| Frontend | 5000 | 프론트엔드 |

---

## 서버 실행 방법

터미널 3개를 열어서 각각 실행한다.

### 터미널 1 — Django (Todo API)

```bash
cd ralph-test/django-api
.venv/bin/python3.10 manage.py runserver 0.0.0.0:8000
```

### 터미널 2 — Node.js (인증 API)

```bash
cd ralph-test/node-api
node index.js
```

### 터미널 3 — 프론트엔드

```bash
cd ralph-test/frontend
npx serve . -p 5000
```

### 접속 주소

```
프론트엔드:  http://<IP>:5000
Todo API:   http://<IP>:8000/todos/
인증 API:   http://<IP>:3000/auth/me
```

> WSL 환경이라면 `hostname -I` 명령어로 IP 확인

---

## 최초 설정 (처음 클론 시)

### Django 환경

```bash
cd ralph-test/django-api
/usr/local/bin/python3.10 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/python3.10 manage.py migrate
```

### Node.js 환경

```bash
cd ralph-test/node-api
npm install
```

---

## Ralph Loop 실행

```bash
cd ralph-test
bash scripts/ralph-loop.sh --max-iterations 10
```
---

## 이번 테스트에서 드러난 한계

### 테스트가 실패한 이유

| 원인 | 설명 |
|---|---|
| 단위 테스트 통과 ≠ 실제 동작 보장 | 서버 내부에서 돌아가는 테스트는 통과해도 실제 환경에서 동작하지 않을 수 있다 |
| fix_plan.md가 모호하면 구현도 모호해짐 | Ralph는 적힌 것만 한다. 모호하게 적으면 모호하게 만든다 |
| 실행 환경 정보 부재 | 실행 환경에 대한 정보가 없으면 Ralph가 알 수 없다 |

---

## 앞으로 보완할 것

- **fix_plan.md는 수락 조건까지 구체적으로 작성** — 기능 명세뿐 아니라 어떤 상태여야 완료인지 명시
- **단위 테스트 외 통합/E2E 테스트 명시** — 실제 환경에서의 동작 검증까지 포함
- **CLAUDE.md에 환경 정보, 팀 컨벤션, 실수 사례 누적** — Ralph가 같은 실수를 반복하지 않도록
- **Ralph 결과물은 반드시 PR 리뷰 후 머지** — 테스트 통과가 완료를 의미하지 않는다
- **반복 작업에만 Ralph를 활용** — 아키텍처 결정, 복잡한 비즈니스 로직은 사람이 직접
