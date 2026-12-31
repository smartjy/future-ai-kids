# future-ai-kids — 작업 규칙

학생·부모가 함께 읽는 AI 수업 기록 블로그다. 전체 계획은 `PLAN.md`를 따른다.

## 이 레포는 퍼블릭이다
- 초안·브랜치·PR·커밋·삭제 이력까지 공개된다. 실명·학교·반·동네·비밀 정보는 어디에도 쓰지 않는다. `notes/`, `.private/`, `_workspace/`와 원본 영상은 커밋하지 않는다.
- 개인정보가 커밋되거나 올라갔으면 즉시 멈추고 사람에게 알린다. 추가 커밋으로 덮지 않는다.
- 모든 변경은 브랜치와 PR로 한다. 매 push 전 글만 고친 경우도 `/security-audit` 가이드 모드로 main 대비 변경만 검사한다. 보고서 파일은 만들지 않는다. 전체 감사는 요청할 때만 한다. 취약점은 수정·커밋 후 재검사하고 PR 「검증」에 결과만 적는다.

## 개인정보 검사
- 매 커밋 전 `tools/privacy-check.sh [경로 ...]`를 실행한다. `git config core.hooksPath .githooks`로 훅을 켜고 우회하지 않는다. 기본 `content/`, 금지어는 `data/`도 검사한다. 실패하면 중단한다.
- `tools/private-path.sh`가 원래 폴더의 `.private/names.txt`를 찾는다. 없으면 로컬은 실패하고 CI에서만 금지어 검사를 생략한다. 시험은 가짜 데이터만 쓰고 테스트 파일·명단은 커밋 없이 지운다.
- 사진 GPS는 `tools/strip-metadata.sh <글 폴더>`로 제거한다. 이미지 2MB, MP4·WebM·GIF 3MB 이하로 맞추고 영상 크기·오디오 문제는 `tools/clip.sh`로 고친다.
- `content/`, `data/`, `static/` 또는 이미지·영상 변경은 PR 전 `privacy-reviewer`가 얼굴·이름표·교복·로고·계정·영상 프레임까지 독립 검토한다. 차단이면 고친 뒤 통과할 때까지 재검토한다.
- 그 외 문서·도구·화면 변경만 있으면 메인이 diff·커밋 메시지·PR 본문을 금지어와 직접 대조한다. 일부 확장자는 자동 검사에서 빠진다. 걸리면 낱말을 출력하지 말고 멈춰 알린다.

## 글쓰기 규칙
- 학생이 한 일을 중심으로 따뜻하고 담백한 해요체로 쓴다. 강의는 짧은 2~4단락으로 흐름만 설명한다. 과장·예시 나열을 피하고 제품·서비스 이름은 본문과 태그 모두 「AI」로 쓴다.
- `archetypes/posts/index.md` 순서를 지킨다. 첫 절은 실제 주제를 제목으로 쓰고 오늘의 수업 흐름 → 팀별 활동 → 숙제 → 다음 주 예고로 잇는다. 한마디·숙제·예고는 근거가 있을 때만 넣는다. 개인 이야기가 없으면 생략하고 PR에 알린다.
- 기본은 팀별 글·브랜치·PR이다. 함께 쓰라는 수동 요청만 합친다. 참여한 팀만 `data/teams.yaml`의 별칭으로 본문과 `teams`에 넣는다. `made`에는 각 팀이 만든 것을 메모에 근거해 짧게 적고 가명 포함 학생 이름·학교·장소는 뺀다.
- 제목은 「N주차 · 만든 것」이다. 팀별 기존 글 수에 1을 더한 번호를 두 자리로 폴더에 쓴다. 주차가 다른 팀의 합본이나 같은 날짜·주차의 폴더 충돌은 멈춰 묻는다.
- 별칭 변경 시 `data/teams.yaml`의 `name`, 지난 글의 `teams`·`made`·본문과 조사, `.claude/`의 예시를 함께 고친다.
- 학생은 「<가명>」, 여럿은 「학생들」로 쓴다. 「연구원」은 붙이지 않는다. 성 생략은 사람이 정하고 팀 안에서 통일한다. 보통명사와 같은 가명은 조사로 이름임을 드러낸다.
- 실명·가명 대응은 `.private/roster.yaml`의 팀 id별 `real`·`pseudonym`·`role`에만 둔다. 명단에 없거나 성이 불명확하면 묻는다. 요청 시 같은 성·같은 초성의 다른 이름 중 실명과 너무 비슷하지 않은 후보만 제안하고 사람이 정한 가명만 쓴다.
- 신규 학생은 `real`에 성명을 모두 적고 `.private/names.txt`에 성명과 두 글자 이상 이름을 등록한다. `tools/commit-guard.sh`도 `real`을 차단하므로 한 글자 이름만 넣지 않는다. 가명도 금지어와 대조한다. 학생·리더가 바뀌면 공개 `leader`·`members`에는 가명만 반영한다.

## 주간 글쓰기 (/weekly-post)
- `/weekly-post [YYYY-MM-DD]`는 `.claude/commands/weekly-post.md`를 따른다. `notes/YYYY-MM-DD/`에 공통 `class.md`, 참여 팀별 `<team-id>.md`, 원본 `media/`를 둔다. 미디어 이름은 팀 id 또는 `class-`로 시작한다.
- `.claude/references/post-review.md` 순서로 `post-writer` 초안, 메인 윤문·검사, `fact-checker` 사실 검증, `content-reviewer` 내용·빌드 검토, 개인정보 검토를 거친다. 오류를 고치고 재검토한다. 메인이 브랜치·커밋을 담당한다.
- `draft: false`로 만들고 검토 통과 후 글마다 미리 보기를 담은 PR 하나를 연다. 수정은 같은 열린 PR에서 재검토한다. 리뷰 승인 뒤 사람이 병합한다.
- `/auto-preview <날짜> <팀>` 절차는 `.claude/skills/auto-preview/SKILL.md`, 실제 예약 상태는 ai-class의 `automation.md`를 따른다. 인자가 없으면 최근 7일 내 종료된 미작성 수업을 찾는다.

## 네이버 블로그 요약본
중단 중이다. 재개 요청 전에는 빈 `naver.md`도 그대로 두고 관련 단계를 건너뛴다. 재개 시 `post-writer`와 `.claude/references/naver.md`를 따른다.

## 월간 AI 프로그램 일정 (/monthly-programs)
캠프·교육·대회 일정, `data/events.yaml`과 안내문은 `.claude/skills/monthly-programs/SKILL.md`를 따른다. 예약 상태는 ai-class의 `automation.md`에서 확인한다.

## 문체 다듬기 (humanize-korean)
초안 직후와 큰 수정 뒤 `/humanize-korean`을 실행하고 사실을 재검증한다. 해요체·별칭·가명·front matter·shortcode·경로·링크를 유지한다. `git diff`로 확인하고 깨진 부분을 복구한다.

## 영상 규칙
- 기본은 글이다. 해당 수업에 별도 요청한 범위만 녹화·첨부한다. 게임 녹화는 `.claude/skills/record-game/SKILL.md`를 따른다.
- 손·화면 위주로 얼굴 없는 장면만 쓴다. 움직이는 얼굴은 제외하고 흐림은 보조로만 쓴다. 계정명·알림·프로필·이름표·유리와 모니터 반사를 확인한다.
- 원본은 `notes/`나 저장소 밖에 둔다. 글에는 `tools/clip.sh`로 만든 무음 결과만 넣고 미사용 결과물은 지운다. 4초 이하는 GIF, 더 길면 MP4다. `--preview`로 좌표를 확인하고 crop 후 좌표로 blur를 적용한다. `{{< clip src="파일" alt="장면 설명" >}}`의 설명은 필수다.
- 글 클립과 영상 탭은 별도다. 탭 게시 요청 시 `content/videos/index.md`의 `weeks`는 월~일 한 항목, `date`는 자료 기준일로 둔다. 뉴스·이론·퀴즈는 주 1회만 연결한다. `summaries`에는 요청 팀만 넣고 `id`는 날짜 포함 고유 주소, 보강 `label`은 팀 별칭과 보강 표시를 쓴다.

## 작업 폴더 (Projects 공통 규칙)

이 저장소는 여러 저장소를 모아 둔 Projects 폴더(`<root>`) 안에 있다. 아래는 `<root>/AGENTS.md`의 요약이고, 서로 다르면 `<root>/AGENTS.md`를 따른다.

```
<root>/
├── 00-orchestrator/              여러 저장소에 작업을 배분하는 허브
├── 10-infrastructure/            인프라
├── 20-apps/                      앱
├── 30-games/                     게임
├── 40-class/                     AI 수업 (수업 자료, 블로그, 오락실)
├── 50-crafting/                  도구 (읽기 전용)
├── 90-external/                  외부 저장소 (수정하지 않음)
├── _workspace/<repo>/<branch>    git worktree만 둔다
├── _scratch/<YYYYMMDD>-<slug>/   일회성 산출물
├── _runs/                        자동 작업 실행 기록
└── _archive/                     보관
```

- 이 저장소 위치: `<root>/40-class/future-ai-kids`. 그룹 폴더의 번호는 표시 순서다.
- 원본 저장소 폴더는 `main`에 두고 직접 커밋하지 않는다. 작업은 worktree의 브랜치에서 하고 PR로 병합한다. `main`에 직접 push하거나 force-push하지 않는다.
- git worktree는 저장소 밖 `<root>/_workspace/future-ai-kids/<브랜치>`에 만든다. 브랜치 이름의 `/`는 `-`로 바꿔 폴더 이름으로 쓴다. 저장소 폴더에서: `git worktree add ../../_workspace/future-ai-kids/<type>-<name> -b <type>/<name> origin/main`. 저장소 안(`.claude/worktrees/` 등)에는 만들지 않는다.
- 저장소 밖으로 나가는 일회성 산출물(스크린샷, 영상, 실험)은 `<root>/_scratch/<YYYYMMDD>-<slug>/`에 둔다.
- 오케스트레이터 작업(`00-orchestrator/scripts/dispatch.sh`가 실행, 환경 변수 `ORCH_DISPATCH=1`): 작업 프롬프트가 사람의 지시다. 그 범위 안의 파일 수정·커밋·push·PR 생성은 승인된 것으로 보고 묻지 않는다. 범위 밖 결정이나 사람 확인이 필요하면 진행하지 말고 멈춘 뒤 결과 JSON의 `status`를 `blocked`로, 물을 것을 `open_questions`에 적는다. PR을 병합하거나 자동 병합을 켜지 않는다.
- PR이 머지되면 그 worktree를 `git worktree remove`로 지우고 로컬 브랜치도 지운다.
- 규칙 파일: 공통 규칙은 `AGENTS.md`에 쓴다. `CLAUDE.md`는 `@AGENTS.md`를 불러오기만 한다.

## 빌드 확인
- `hugo --gc --minify --printPathWarnings`가 경고 없이 끝나야 한다.
- 로컬에서 직접 볼 때만 `hugo server`. 글 확인은 PR 본문 「미리 보기」(`tools/pr-preview.py`)로 한다.
