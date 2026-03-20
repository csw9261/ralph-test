#!/usr/bin/env bash
# Ralph Loop 실행
# 사용법:
#   bash scripts/ralph-loop.sh                        # 기본 (max 30)
#   bash scripts/ralph-loop.sh --max-iterations 10
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$PROJECT_DIR"

# 파라미터
MAX_ITERATIONS=30
while [[ $# -gt 0 ]]; do
  case "$1" in
    --max-iterations) MAX_ITERATIONS="$2"; shift 2 ;;
    *) echo "알 수 없는 옵션: $1"; exit 1 ;;
  esac
done

export RALPH_MAX_ITERATIONS="$MAX_ITERATIONS"

echo "=== Ralph Loop 시작: $(date '+%Y-%m-%d %H:%M:%S') ==="
echo "  max-iterations: $MAX_ITERATIONS"

# 필수 파일 확인
for f in .ralph/PROMPT.md .ralph/fix_plan.md .claude/settings.json; do
  [ ! -f "$f" ] && echo "필수 파일 없음: $f" && exit 1
done

# 브랜치 생성
BRANCH="ralph/run-$(date +%Y%m%d-%H%M)"
git checkout -b "$BRANCH" 2>/dev/null || git checkout "$BRANCH"

# iteration 카운터 초기화
rm -f .ralph/.iteration_count

# Claude 자율 루프 실행
claude -p "$(cat .ralph/PROMPT.md)" --dangerously-skip-permissions

echo "=== Ralph Loop 종료: $(date '+%Y-%m-%d %H:%M:%S') ==="
git log --oneline -10 2>/dev/null || true
