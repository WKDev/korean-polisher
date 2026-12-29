#!/usr/bin/env bash
# 지시서와 묶음별 파일 목록을 합쳐 Codex로 윤문한다.
#   run-codex.sh <저장소> <지시서.md> <묶음.txt> [묶음.txt ...]
# 묶음은 동시에 돈다. 결과는 묶음 파일 옆에 <묶음>.out.md, <묶음>.log로 남는다.
# CODEX_ARGS로 옵션을 더한다. 예: CODEX_ARGS='-m gpt-6.3-astra'
set -uo pipefail
[ $# -ge 3 ] || { sed -n '2,5p' "$0"; exit 2; }
repo=$1 brief=$2; shift 2
dup=$(cat "$@" | tr -d '\r' | sed '/^[[:space:]]*$/d' | sort | uniq -d)
[ -z "$dup" ] || { echo "두 묶음에 겹친 줄이 있습니다:"; echo "$dup"; exit 1; }
pids=()
for scope in "$@"; do
  base=${scope%.txt}
  # shellcheck disable=SC2086
  cat "$brief" "$scope" | codex exec ${CODEX_ARGS:-} -C "$repo" -s workspace-write \
    -o "$base.out.md" - > "$base.log" 2>&1 &
  pids+=("$!")
done
status=0; i=0
for scope in "$@"; do
  if wait "${pids[$i]}"; then echo "완료: $scope"; else echo "실패: $scope (${scope%.txt}.log 확인)"; status=1; fi
  i=$((i + 1))
done
exit $status
