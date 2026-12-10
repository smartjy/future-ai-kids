# shellcheck shell=bash
# .private/ 아래 파일의 경로를 찾는다. tools/privacy-check.sh, tools/commit-guard.sh 가 source 한다.
#
#   private_path <파일 이름>   예: private_path names.txt
#
# .private/ 는 git 에 없어서 메인 작업 폴더에만 있다. git worktree 에서 돌리면
# 메인 작업 폴더(git common dir 의 상위 폴더)의 .private/ 를 읽는다. 복사하지 않는다.
# 어디에도 없으면 현재 폴더 기준 .private/<파일 이름> 을 그대로 돌려준다(호출한 쪽이 없음을 처리한다).
# macOS 기본 bash 3.2에서도 돌아가게 작성했다.
private_path() {
  local name="$1" common main
  if [ -e ".private/$name" ]; then
    printf '%s\n' ".private/$name"
    return
  fi
  common="$(git rev-parse --path-format=absolute --git-common-dir 2>/dev/null || true)"
  if [ -n "$common" ]; then
    main="$(dirname "$common")"
    if [ -e "$main/.private/$name" ]; then
      printf '%s\n' "$main/.private/$name"
      return
    fi
  fi
  printf '%s\n' ".private/$name"
}

# 금지어 파일이 없을 때 검사를 건너뛰어도 되는가. CI(GitHub Actions 는 CI=true)에서만 그렇다.
# 로컬에서 건너뛰면 실명이 걸러지지 않은 채 커밋될 수 있으므로 실패로 처리한다.
private_skip_ok() {
  [ -n "${CI:-}" ]
}
