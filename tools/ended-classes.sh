#!/usr/bin/env bash
# ai-class 일정에서 "지난 7일 안에 끝난(끝난 지 30분 이상)" 수업을 찾는다. /auto-preview 1단계가 맨 먼저 부른다.
# 수업마다 예약(ai-class after-class)이 수업 하나를 인자로 주지만, 인자 없이 부르면 예약이 빠진 수업까지 잡히도록 7일을 본다. 이미 글·PR이 있는 수업은 /auto-preview가 거른다.
# 일정은 ../ai-class/teams/<별칭 소문자>/<YYYY-MM-DD>.md 첫 줄에서 읽는다. (꼴: `# Doumy 9회차 (2026-12-06 일 16:00~18:00)`)
# 실행할 때마다 ai-class를 git pull --ff-only로 최신으로 맞춘다. 원래 폴더의 pull이 겹치지 않게 ~/.class-git.lock(lockf)을 잡는다.
# (실패하면 경고만 하고 로컬 일정으로 본다) AI_CLASS_NO_PULL=1이면 pull하지 않는다. ai-class 파일은 고치지 않는다.
#
# 사용법: tools/ended-classes.sh [AI_CLASS 경로, 기본 ../ai-class]
#   출력: 대상 수업마다 한 줄 `<팀 별칭> <YYYY-MM-DD> <시작>~<끝>` (끝난 시각 순). 대상이 없으면 아무것도 출력하지 않는다.
#   종료 코드: 0 정상(대상이 없어도 0), 1 ai-class 폴더나 data/teams.yaml이 없음
set -euo pipefail

cd "$(dirname "$0")/.."
AI_CLASS="${1:-../ai-class}"
TEAMS_FILE="data/teams.yaml"
[ -d "$AI_CLASS/teams" ] || { echo "❌ $AI_CLASS/teams 폴더가 없습니다. ai-class를 이 레포 옆에 클론하세요." >&2; exit 1; }
[ -f "$TEAMS_FILE" ] || { echo "❌ $TEAMS_FILE이 없습니다." >&2; exit 1; }

if [ -d "$AI_CLASS/.git" ] && [ -z "${AI_CLASS_NO_PULL:-}" ]; then
  if [ -x /usr/bin/lockf ]; then
    /usr/bin/lockf -t 120 "$HOME/.class-git.lock" git -C "$AI_CLASS" pull -q --ff-only >/dev/null 2>&1 || echo "⚠️  ai-class를 pull하지 못해(잠금 시간 초과 포함) 로컬 일정으로 봅니다." >&2
  else
    git -C "$AI_CLASS" pull -q --ff-only >/dev/null 2>&1 || echo "⚠️  ai-class를 pull하지 못해 로컬 일정으로 봅니다." >&2
  fi
fi

# 날짜·시각 → epoch (macOS date, 없으면 GNU date)
to_epoch() {
  date -j -f '%Y-%m-%d %H:%M' "$1" +%s 2>/dev/null || date -d "$1" +%s
}
day_offset() {
  date -v-"$1"d +%F 2>/dev/null || date -d "-$1 day" +%F
}

now=$(date +%s)
min_age=$((30 * 60))
max_age=$((7 * 24 * 60 * 60))

# active: true인 팀 별칭
names=$(awk '
  /^- id:/ { if (name != "" && active == "true") print name; name=""; active="" }
  /^[[:space:]]+name:/ { sub(/^[[:space:]]+name:[[:space:]]*/, ""); gsub(/"/, ""); name=$0 }
  /^[[:space:]]+active:/ { sub(/^[[:space:]]+active:[[:space:]]*/, ""); active=$0 }
  END { if (name != "" && active == "true") print name }
' "$TEAMS_FILE")

out=""
for name in $names; do
  dir="$AI_CLASS/teams/$(printf '%s' "$name" | tr '[:upper:]' '[:lower:]')"
  for i in 0 1 2 3 4 5 6 7; do
    d=$(day_offset "$i")
    f="$dir/$d.md"
    [ -f "$f" ] || continue
    # 첫 줄의 (YYYY-MM-DD 요일 HH:MM~HH:MM)
    line=$(head -1 "$f")
    times=$(printf '%s' "$line" | grep -oE '[0-9]{1,2}:[0-9]{2}~[0-9]{1,2}:[0-9]{2}' | head -1 || true)
    if [ -z "$times" ]; then
      echo "⚠️  $name $d: 일정 파일 첫 줄에서 수업 시각을 읽지 못했습니다." >&2
      continue
    fi
    end="${times#*~}"
    end_epoch=$(to_epoch "$d $end")
    age=$((now - end_epoch))
    if [ "$age" -ge "$min_age" ] && [ "$age" -lt "$max_age" ]; then
      out+="$end_epoch $name $d $times"$'\n'
    fi
  done
done

[ -n "$out" ] && printf '%s' "$out" | sort -n | cut -d' ' -f2-
exit 0
