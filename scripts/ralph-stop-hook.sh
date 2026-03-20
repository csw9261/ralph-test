#!/usr/bin/env bash
# Ralph Loop Stop Hook — 완료 조건 검증
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
FIX_PLAN="$PROJECT_DIR/.ralph/fix_plan.md"
STATE_FILE="$PROJECT_DIR/.ralph/.iteration_count"

# ── iteration 카운터 ──
if [ -f "$STATE_FILE" ]; then
  COUNT=$(cat "$STATE_FILE")
else
  COUNT=0
fi
COUNT=$((COUNT + 1))
echo "$COUNT" > "$STATE_FILE"

# max-iterations 확인
MAX_ITER="${RALPH_MAX_ITERATIONS:-30}"
if [ "$COUNT" -gt "$MAX_ITER" ]; then
  echo "{\"decision\": \"allow\", \"reason\": \"max-iterations($MAX_ITER) 도달. 강제 종료.\"}"
  exit 0
fi

# ── 우선순위별 미완료 항목 확인 (P1 → P2 → P3) ──
for PRIORITY in "P1" "P2" "P3"; do
  NEXT_SECTION=""
  case "$PRIORITY" in
    P1) NEXT_SECTION="## P2:" ;;
    P2) NEXT_SECTION="## P3:" ;;
    P3) NEXT_SECTION="## 진행 로그" ;;
  esac

  INCOMPLETE=$(sed -n "/^## ${PRIORITY}:/,/^${NEXT_SECTION}/p" "$FIX_PLAN" 2>/dev/null \
    | grep -c '^\- \[ \]' || true)

  if [ "$INCOMPLETE" -gt 0 ]; then
    echo "{\"decision\": \"block\", \"reason\": \"[iteration ${COUNT}/${MAX_ITER}] ${PRIORITY}에 미완료 항목 ${INCOMPLETE}개. 계속 작업하라.\"}"
    exit 0
  fi
done

# ── Django 테스트 확인 ──
if [ -d "$PROJECT_DIR/django-api" ]; then
  cd "$PROJECT_DIR/django-api"
  TEST_RESULT=$(.venv/bin/python3.10 -m pytest --tb=no -q 2>&1 | tail -1 || true)
  if echo "$TEST_RESULT" | grep -q "failed"; then
    echo "{\"decision\": \"block\", \"reason\": \"[iteration ${COUNT}/${MAX_ITER}] Django 테스트 실패: $TEST_RESULT\"}"
    exit 0
  fi
fi

# ── Django 린트 확인 ──
if [ -d "$PROJECT_DIR/django-api" ]; then
  cd "$PROJECT_DIR/django-api"
  LINT_RESULT=$(.venv/bin/ruff check . 2>&1 | tail -1 || true)
  if echo "$LINT_RESULT" | grep -qE "Found [0-9]+ error"; then
    echo "{\"decision\": \"block\", \"reason\": \"[iteration ${COUNT}/${MAX_ITER}] Django 린트 에러: $LINT_RESULT\"}"
    exit 0
  fi
fi

# ── Node.js 테스트 확인 ──
if [ -d "$PROJECT_DIR/node-api" ]; then
  cd "$PROJECT_DIR/node-api"
  NODE_TEST=$(npx jest --passWithNoTests 2>&1 | tail -1 || true)
  if echo "$NODE_TEST" | grep -q "failed"; then
    echo "{\"decision\": \"block\", \"reason\": \"[iteration ${COUNT}/${MAX_ITER}] Node 테스트 실패: $NODE_TEST\"}"
    exit 0
  fi
fi

# ── Node.js 린트 확인 ──
if [ -d "$PROJECT_DIR/node-api" ]; then
  cd "$PROJECT_DIR/node-api"
  NODE_LINT=$(npx eslint . 2>&1 | tail -1 || true)
  if echo "$NODE_LINT" | grep -qE "[0-9]+ error"; then
    echo "{\"decision\": \"block\", \"reason\": \"[iteration ${COUNT}/${MAX_ITER}] Node 린트 에러: $NODE_LINT\"}"
    exit 0
  fi
fi

# ── 모든 조건 충족 → 종료 허용 ──
rm -f "$STATE_FILE"
echo "{\"decision\": \"allow\", \"reason\": \"[iteration ${COUNT}] 전체 완료.\"}"
exit 0
