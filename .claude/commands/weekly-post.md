---
description: 수업 메모로 이번 주 기록 글을 쓰고, 검토를 통과하면 draft false로 PR을 열어 PR 본문에 글 미리 보기를 넣고, 머지 뒤 발행을 확인한다
argument-hint: "[수업 날짜 YYYY-MM-DD]"
allowed-tools: Read, Grep, Glob, Edit, Write, Skill, Agent, Bash(git status:*), Bash(git diff:*), Bash(git log:*), Bash(git branch:*), Bash(git switch:*), Bash(git checkout:*), Bash(git fetch:*), Bash(git worktree:*), Bash(git pull:*), Bash(git add:*), Bash(git commit:*), Bash(git push:*), Bash(gh pr create:*), Bash(gh pr view:*), Bash(hugo:*), Bash(ls:*), Bash(cp:*), Bash(mkdir:*), Bash(file:*), Bash(ffprobe:*), Bash(./tools/privacy-check.sh:*), Bash(./tools/strip-metadata.sh:*), Bash(./tools/clip.sh:*), Bash(./tools/frames.sh:*), Bash(./tools/humanize-body.sh:*), Bash(gh run list:*)
---

# /weekly-post — 주간 수업 기록 글쓰기

공개 저장소다. `AGENTS.md`의 개인정보·글쓰기·검토 규칙을 지키고 실명과 원본을 공개하지 않는다.

## 1. 수업 정보 확인

- 수업 날짜는 `$ARGUMENTS`(YYYY-MM-DD)를 쓰고 없으면 묻는다. `data/teams.yaml`에서 active인 팀의 별칭과 id로 참여 팀을 확인한다.
- `notes/YYYY-MM-DD/`의 공통·팀별 메모와 참여 팀을 대조한다. 불일치하면 묻는다. `class.md`가 없으면 메모로 첫 제목을 정해 「사람이 정할 것」에 표시한다.
- 붙여 준 녹음 요약은 `summary-<도구>.md`에 보관한다. 요약만 있으면 팀을 확인해 머리에 적는다. 한 팀의 AI 앱 대화 정리는 출처를 밝혀 `<team-id>.md`에 저장한다. 앱 저장소를 뒤지지 않는다. 행동 주체가 모호하면 확인한다.
- 원본은 비공개 `media/`에 둔다. 음성 녹음은 넣지 않는다. 영상 요청이 없으면 영상·게임 링크를 묻지 않는다. 녹화 요청 시 해당 팀 원본이 없으면 4단계에서 `/record-game`을 따른다.

주차는 `content/posts/*/index.md`의 `teams`에 해당 팀이 있는 글 수에 1을 더한 두 자리 NN이다. 팀마다 worktree를 나눈다. 합본 요청에 팀별 주차가 다르거나 날짜·주차가 같아 폴더가 겹치면 멈춰 묻는다.

## 2. 브랜치 만들기

메인 작업 폴더는 `main`에 두고 브랜치를 바꾸지 않는다(예약 작업도 이 폴더를 읽는다). 글은 worktree에서 쓴다.

```bash
/usr/bin/lockf -t 120 ~/.class-git.lock git fetch origin main   # 예약(auto-preview)에서는 run.sh가 받아 두니 하지 않는다
git worktree add ../../_workspace/future-ai-kids/post-<팀 별칭 소문자>-week-NN -b post/<팀 별칭 소문자>-week-NN origin/main   # 예: post/wanted-week-02
cd ../../_workspace/future-ai-kids/post-<팀 별칭 소문자>-week-NN
```

- 메인 작업 폴더에 커밋하지 않은 변경이 있으면 멈추고 사람에게 묻는다.
- `main`에서는 절대 커밋하지 않는다. 이후 모든 커밋은 이 worktree의 브랜치에서 한다. `notes/<날짜>/`(git 제외)도 이 worktree 안에 둔다. `tools/privacy-check.sh`는 worktree에서도 메인 작업 폴더의 `.private/`를 읽는다.
- PR이 머지되면 `git worktree remove`로 지우고 로컬 브랜치도 지운다.

## 3. 글 폴더 만들기

```bash
hugo new content posts/YYYY-MM-DD-week-NN
```

- `content/posts/YYYY-MM-DD-week-NN/index.md`가 `draft: false`로 생긴다. draft는 쓰지 않으니 `true`로 바꾸지 않는다. 번들 아키타입이면 같은 폴더에 `naver.md`도 함께 생긴다.
- front matter `date`는 수업 날짜(`YYYY-MM-DDT10:00:00+09:00` 꼴)로 고친다.

## 4. 수업 글 작성과 검토

`.claude/references/post-review.md`의 순서대로 작성하고 검토한다.

- 사진과 별도로 요청받은 영상, `post-writer` 초안, `/humanize-korean` 윤문(`tools/humanize-body.sh`), `tools/privacy-check.sh`, `fact-checker`, `content-reviewer`, `privacy-reviewer`를 차례로 거친다.
- 네이버 요약본(`naver.md`)은 지금 중단 상태라 건너뛴다. 다시 운영하면 `post-writer`에 작업 `요약본`을 맡기고 `AGENTS.md` 「네이버 블로그 요약본」 규칙을 따른다.
- 별도 초안 승인 없이 검토를 마치면 5단계로 간다.

## 5. 커밋하고 PR 열기

```bash
git add content/posts/YYYY-MM-DD-week-NN
git status   # notes/, .private/, _workspace/, 원본 영상, 다른 팀의 커밋하지 않은 글 폴더가 섞이지 않았는지 확인
git commit -m "<팀 별칭> NN주차 수업 기록"
```

- 한국어 커밋 메시지와 PR에 개인정보를 넣지 않는다. 세 검토 통과와 Hugo 무경고를 확인하고 매 push 전 `AGENTS.md`의 `/security-audit` 절차를 지킨다.
- PR 본문은 커밋하지 않는 임시 파일에 쓴다. 요약·참여 팀·검증 결과·남은 권장 사항·생략 이유를 적는다. 개인정보 처리 내역은 바꾼 수와 방식만 쓴다.
- 미디어는 파일명·장면·길이·메타데이터 제거와 편집 과정, 없으면 이유를 적는다. 녹화 경위와 고른 행동, 브라우저 UI·계정·소리 미노출, 게임 얼굴이 코드로 그린 캐릭터인지 확인해 기록한다.
- 검토 후 별도 초안 승인 없이 글별 PR 하나를 연다. 본문 끝에는 브랜치 미디어 주소가 포함된 미리 보기를 붙인다.

```bash
git push -u origin post/<팀 별칭 소문자>-week-NN
python3 tools/pr-preview.py content/posts/YYYY-MM-DD-week-NN post/<팀 별칭 소문자>-week-NN >> <본문>
gh pr create --base main --head post/<팀 별칭 소문자>-week-NN --title "<팀 별칭> NN주차 수업 기록" --body-file <본문>
```

## 6. PR 알리고 고치기

- 로컬 서버 없이 PR 링크를 알리고 기다린다. 세션·댓글의 수정 요청은 같은 열린 PR에서 처리한다.
- `.claude/references/post-review.md` 9단계에 따라 수정 범위만 재검토한다. 커밋 후 7단계 2번과 매 push 전 보안 검사를 지킨다. 미리 보기를 다시 생성해 `gh pr edit <번호> --body-file <본문>`으로 갱신하고 변경점과 링크를 알린다.

## 7. 머지와 발행 확인

1. **머지는 리뷰어 승인을 받은 뒤 사람이 한다.** (회사 규칙: 리뷰어 승인을 받은 PR로만 반영) 머지 방식은 「Create a merge commit」. `main`에 직접 push하지 않고, force push하지 않는다. 머지하면 글이 바로 발행된다.
2. PR을 연 뒤에 고칠 것이 생기면 **push하기 전에 `gh pr view <번호> --json state`로 PR이 아직 열려 있는지 본다.** 이미 머지됐으면 그 브랜치에 push해도 `main`에 반영되지 않는다. `main`에서 새 브랜치를 만들어 고친 커밋을 옮기고(`git cherry-pick`) 새 PR을 연다. push한 뒤에는 `gh pr view <번호> --json commits`로 커밋이 PR에 들어갔는지 확인하고 나서 사람에게 머지를 부탁한다.
3. 머지된 뒤 `gh run list`로 배포가 성공했는지, 글 주소가 열리는지(HTTP 200) 확인해 알린다.

## 멈춰야 할 때

- **개인정보(실명, 학교·반·동네, 얼굴이 나온 사진·영상, 메모 원본)가 커밋되거나 push된 것을 발견하면** 즉시 모든 작업을 멈추고 사람에게 알린다. 추가 커밋으로 지우거나 덮지 않는다. (퍼블릭 레포는 히스토리에 남으므로 사람이 히스토리 정리를 판단해야 한다)
- `main` 브랜치에 있는 상태에서 커밋해야 하는 상황이 되면 멈춘다.
- 메모가 없거나, 팀 구분이 불분명하거나, `data/teams.yaml`에 없는 팀이 메모에 나오면 추측하지 말고 묻는다.
- `tools/privacy-check.sh`, `tools/clip.sh`, `post-writer`, `fact-checker`, `content-reviewer`, `privacy-reviewer`가 없거나 실행되지 않으면 검사를 건너뛰지 말고 사람에게 알린다.
