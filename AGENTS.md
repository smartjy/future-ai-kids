# future-ai-kids — 작업 규칙

학생들과 매주 진행하는 AI 수업 기록 블로그다. 전체 계획은 `PLAN.md`를 따른다.

## 이 레포는 퍼블릭이다
- 레포에 올라간 것은 전부 공개된다. 초안, PR 본문, 커밋 메시지, 히스토리, 지운 파일까지 포함한다.
- 수업 메모(`notes/`), 원본 영상, 실명 목록·명단(`.private/`)은 **커밋하지 않는다.** 둘 다 `.gitignore` 대상이다.
- 학생들 실명, 학교명, 반, 동네 이름은 글, PR, 커밋 메시지 어디에도 쓰지 않는다.
- 개인정보가 커밋된 것을 발견하면 추가 커밋으로 덮지 않는다. 즉시 작업을 멈추고 사람에게 보고한다. (히스토리 정리가 필요하다)
- `main`에 직접 push하거나 force push하지 않는다. 모든 변경은 브랜치와 PR로 한다.
- push하기 전에 항상 `/security-audit`로 그 브랜치의 변경(`main` 대비)을 보안 관점에서 검토받는다. 글만 바꾼 브랜치도 같다. 가이드 모드로 변경분만 보고 파일은 만들지 않는다. 저장소 전체 감사(전체 모드)는 사람이 요청할 때만 한다. 취약점이 나오면 고치고 커밋한 뒤 다시 실행하고, 결과(발견 없음 또는 고친 것)는 PR 본문 「검증」에 적는다. 보고서에 실명이나 비밀 정보를 옮기지 않는다.

## 개인정보 검사
- 커밋 전에 반드시 `tools/privacy-check.sh`를 실행한다. (pre-commit hook이 `content/`, `data/`를 자동 검사한다. hook은 `git config core.hooksPath .githooks`로 켠다)
  - `tools/privacy-check.sh [경로 ...]` — 기본 `content/`, 금지어는 `data/`도 함께 본다. 종료 코드 0 통과, 1 실패. git worktree에서는 메인 작업 폴더의 `.private/`를 읽는다(`tools/private-path.sh`). 금지어 파일이 없으면 로컬에서는 실패하고, CI에서만 금지어 검사를 건너뛴다.
  - 검사: 금지어(`.private/names.txt`, 로컬 전용), 사진 GPS, 크기(이미지 2MB, mp4/webm·GIF 3MB), 영상 오디오 트랙
  - GPS가 걸리면 `tools/strip-metadata.sh <글 폴더>`로 메타데이터를 지운다. 영상 크기·오디오는 `tools/clip.sh`로 다시 만든다.
  - hook을 `--no-verify`로 건너뛰지 않는다.
- 메모에 실명이 있으면 글에는 `.private/roster.yaml`의 가명으로 바꿔 쓰고, 바꾼 사실은 PR 설명에만 남긴다. 실명과 가명의 대응은 PR에도 쓰지 않는다.
- PR을 열기 전에 `privacy-reviewer` 서브 에이전트를 호출해 독립 검토를 받는다. (얼굴, 이름표, 교복·로고, 화면 속 계정명, 영상 프레임까지 본다) 「차단」이면 고친 뒤 다시 검토받는다.
  - 대상은 `content/`, `data/`, `static/` 또는 이미지·영상 파일이 바뀐 PR이다. 레이아웃·스타일·스크립트·도구·문서만 바꾼 PR은 `privacy-reviewer`를 부르지 않는다. 대신 메인 세션이 변경 diff·커밋 메시지·PR 본문을 `.private/names.txt` 금지어와 대조한다. (`tools/privacy-check.sh`는 `.css` 등 일부 파일을 금지어 검사에서 빼므로 diff를 직접 대조한다. 걸린 낱말은 출력하지 않는다) 걸리면 멈추고 사람에게 알린다.
- 개인정보 커밋을 발견하면 추가 커밋으로 덮지 말고 즉시 멈추고 사람에게 보고한다.
- 검사 테스트에는 가짜 데이터만 쓴다. 테스트 파일과 테스트용 `.private/`는 커밋하지 않고 지운다.

## 글쓰기 규칙
- 학생과 부모가 함께 읽는다. 해요체(「~했어요」)로, 따뜻하고 담백하게 쓴다. 과장하지 않는다.
- 글의 중심은 학생들이 한 일이다. 강의 내용(이번 주 주제)은 2~4개 짧은 단락으로 큰 흐름만 쓰고, 슬라이드 예시(옛날 물건, 인물, 연도 등)를 늘어놓지 않는다. 학생과 어른이 함께 공감할 수 있는 말로 쓴다.
- 메모에 학생별 이야기(누가 무엇을 했는지, 한 말, 있었던 일)가 없으면 개인별 이야기를 생략하고 PR 본문에 알린다.
- `archetypes/posts/index.md` 구조를 유지한다: 이번 주 주제 → 오늘의 수업 흐름 → 팀별 섹션 → 숙제 → 다음 주 예고
- 「학생들의 한마디」, 「숙제」, 「다음 주 예고」는 메모에 내용이 있을 때만 넣는다. 비어 있으면 섹션째 뺀다. (지어내지 않는다)
- 첫 섹션 제목은 「이번 주 주제」라는 문구가 아니라 그 주 주제 자체로 쓴다. (예: `## AI 시대, 나는 어떤 일을 하게 될까?`) 글 제목(`title`)은 「N주차 · <그 주에 만든 것>」으로 두어 섹션 제목과 겹치지 않게 한다.
- 예약 실행은 같은 날짜에도 팀마다 글·브랜치·PR을 따로 만든다. 수동 작성에서도 함께 쓰라는 요청이 있을 때만 참여한 팀을 한 글에 담는다. 쉰 팀은 섹션과 front matter `teams`에서 뺀다.
- 주차는 팀별로 센다. `NN`은 `content/posts/*/index.md` 중 front matter `teams`에 그 팀이 들어간 글 수에 1을 더한 두 자리 번호다. (예: Doumy가 두 번 수업했으면 Doumy의 다음 글은 `03`) 한 글에 들어갈 팀들의 주차가 서로 다르면 멈추고 사람에게 묻는다. 제목의 「N주차」와 폴더의 `week-NN`도 이 번호를 쓴다. 같은 날짜와 주차로 다른 팀의 폴더와 겹치면 덮어쓰지 않고 멈춰 알린다.
- 팀 이름은 `data/teams.yaml`의 별칭(`name`)만 쓴다.
- 팀이 별칭을 바꾸면 `data/teams.yaml`의 `name`, 지난 글의 front matter `teams`·`made` 키·본문 속 별칭(조사도 맞춘다), `.claude/` 문서의 예시를 함께 고친다. `naver.md`는 네이버 중단 중이라 그대로 둔다.
- front matter `made`에 참여한 팀마다 그 주에 만든 것을 짧게 쓴다. (예: `Doumy: "게임 DOUMY"`) 홈 화면의 팀 카드와 주차별 기록판에 나온다. 메모에 근거가 있어야 하고, 쉰 팀은 넣지 않는다. 학생 이름(가명 포함)·학교·장소는 넣지 않는다.
- 글에서는 Claude 같은 AI 제품·서비스 이름을 쓰지 않고 「AI」라고 쓴다. 태그에도 넣지 않는다.
- 글 초안과 `naver.md`는 `post-writer` 서브 에이전트에 맡긴다. 브랜치·커밋·윤문은 메인 세션이 한다.
- 커밋하기 전에 `fact-checker` 서브 에이전트로 글의 문장이 메모·원본 사진·영상과 맞는지 검증받는다. 근거 없는 문장, 메모와 다른 사실, 부풀린 표현은 고치거나 뺀다. 윤문 뒤에도 다시 검증받는다.
- 그다음 `content-reviewer` 서브 에이전트로 글 내용(구조, front matter, 호칭, 메모와의 사실 일치, 톤, 미디어, 요약본, 빌드)을 검토받는다. 「수정 필요」면 고친 뒤 다시 검토받는다.
- 학생은 「<가명>」으로 부른다. 「연구원」을 붙이지 않고, 여럿을 가리킬 때는 「학생들」이라고 쓴다. 가명은 성은 실명 그대로, 이름은 초성이 같은 다른 이름이고 `.private/roster.yaml`(로컬 전용, 팀 `id`별 `real`·`pseudonym`·`role`)에만 있다. 사람이 정하면 성 없이 이름만 쓸 수 있다. 한 팀 안에서는 형식을 하나로 맞춘다. 명단에 없는 학생이 나오면 가명을 지어 쓰지 말고 사람에게 묻는다. 사람이 원하면 후보를 제안할 수 있지만, 사람이 고른 것만 쓴다. 실명과 너무 비슷한 이름은 후보에서 뺀다.
- 새 학생이 생기면 `.private/roster.yaml`에 실명·가명을 넣고, 실명(성+이름, 두 글자 이상 이름)을 `.private/names.txt`에도 넣는다. 가명이 금지어에 걸리지 않는지 확인한다.
  - `real`에도 성+이름 전체를 넣는다. `tools/commit-guard.sh`는 `real` 값도 금지어로 쓰므로, 한 글자 이름만 넣으면 그 글자가 들어간 낱말까지 모두 걸려 커밋이 막힌다. 성을 모르면 사람에게 묻는다.
  - 가명이 흔한 낱말과 같으면(예: 「하늘」) 글에서는 「하늘이」, 「하늘은」처럼 이름인 게 드러나게 쓴다.
  - 팀 페이지(`/teams/`)는 `data/teams.yaml`의 `leader`·`members`를 보여 준다. 새 학생이나 리더가 바뀌면 여기에도 가명으로 고친다. 실명은 넣지 않는다.
- 새 글은 `hugo new content posts/YYYY-MM-DD-week-NN`(끝에 `/index.md`를 붙이지 않는다)로 만든다. draft는 쓰지 않는다. 글은 처음부터 `draft: false`다. (아키타입 기본값) 검토를 모두 통과하면 바로 커밋하고 PR을 한 번 연다. PR 본문에 글 미리 보기(`tools/pr-preview.py`)를 넣는다. 글 폴더에 `index.md`와 `naver.md`가 함께 생긴다. `/index.md`까지 쓰면 번들 아키타입이 적용되지 않아 제목이 틀리고 `naver.md`도 생기지 않는다.

## 네이버 블로그 요약본
> **지금은 중단.** 네이버 블로그는 운영하지 않는다. 사람이 다시 운영하자고 하기 전까지 `naver.md`를 쓰거나 고치지 않고, 네이버 관련 단계는 모두 건너뛴다. (`hugo new`가 만드는 빈 `naver.md`는 그대로 둔다)
- 다시 운영할 때의 세부 규칙(요약본 형식, 링크, 이미지, 발행 순서)은 `.claude/references/naver.md`에 있다.

## 주간 글쓰기 (/weekly-post)

- 모든 팀의 수업 기록은 글로 발행한다. 선생님이 특정 수업에 영상을 따로 요청한 경우에만 그 요청 범위에서 녹화하거나 첨부한다. 녹화본이 있거나 이전 주에 보강 영상을 올렸어도 자동으로 넣지 않는다.
- 글 안의 게임 클립과 영상 탭 게시를 구분한다. 글에 클립을 요청한 경우 영상 탭에 함께 등록하지 않는다. 영상 탭에 게시해 달라는 요청을 받으면 `content/videos/index.md`의 `weeks`에 월요일부터 일요일까지 한 주당 한 항목만 둔다. `date`는 그 주 수업 자료의 기준일이다. 뉴스·이론·퀴즈는 주마다 한 번만 연결하고 요청받은 팀 영상만 `summaries`에 넣는다. 각 영상의 `id`는 날짜를 포함한 고유 주소로 유지하고 보강 영상은 `label`에 팀 별칭과 보강을 표시한다.
- 매주 글은 `/weekly-post [YYYY-MM-DD]`로 쓴다. 브랜치·PR·발행은 `.claude/commands/weekly-post.md`, 글을 쓰고 검토하는 단계는 `.claude/references/post-review.md`, 게임 녹화는 `.claude/skills/record-game/SKILL.md`에 있다.
- 브랜치는 `main`에서 `post/<팀 별칭 소문자>-week-NN`(예: `post/wanted-week-02`)으로 만든다.
- 메모는 `notes/YYYY-MM-DD/` 폴더에 `class.md`(공통: 강의 주제, 수업 흐름, 다음 주 예고)와 팀마다 `<team-id>.md`(예: `team1.md`)로 둔다. 쉰 팀은 파일을 만들지 않는다. 미디어 원본은 `notes/YYYY-MM-DD/media/`에 두고 파일 이름 앞에 팀 id(공통이면 `class-`)를 붙인다. 메모 예시는 `notes.example/2026-10-24/`에 있다.
- 실명과 가명의 대응은 `.private/roster.yaml`에만 둔다. 다른 파일(글, 주석, scratchpad, 커밋 메시지, PR 본문)에는 남기지 않는다.
- 윤문과 `fact-checker`·`content-reviewer`·`privacy-reviewer`를 거치면 바로 PR을 열고 PR 본문에 글 미리 보기(`tools/pr-preview.py`: 그림·영상을 PR 브랜치 주소로 바꾼 글)를 넣는다. 로컬 `hugo server` 미리 보기는 띄우지 않는다. 사람이 PR 본문을 보고 고칠 점을 말하면(세션이나 PR 댓글) 같은 PR 브랜치에 고쳐 올리고(고친 범위만큼 다시 검토), 괜찮으면 사람이 머지해 바로 발행된다.
- 수업이 끝나고 30분 뒤 ai-class의 `after-class` 예약(일정은 ai-class `teams/schedule.md`)이 오락실 게임 PR을 만든 뒤 `/auto-preview <날짜> <팀>`으로 그 수업의 이 과정을 자동으로 돌려 미리 보기가 든 PR을 만들어 둔다. 인자 없이 부르면 지난 7일 안에 끝났고 아직 글이 없는 수업을 모두 찾는다. 사람이 보고 머지하면 발행된다. 인자 없이 돌 때는 `tools/ended-classes.sh`가 ai-class를 pull해 날짜 파일에서 읽으므로, 일정이 달·주마다 바뀌어도 ai-class에 날짜 파일만 올리면 된다. 파일로 받은 게임은 같은 폴더의 `notes-<날짜>.md`에서, AI 앱으로 받은 게임은 본인의 「수업 정리 <팀 별칭> <YYYY-MM-DD>」 아티팩트에서 수업 정리를 가져온다. 자세한 순서는 `.claude/skills/auto-preview/SKILL.md`에 있다.

## 월간 AI 프로그램 일정 (/monthly-programs)
- 매달 첫 월요일에 예약 작업이 `/monthly-programs`로 초·중·고 AI 캠프·교육·대회 일정을 확인해 `data/events.yaml`(달력)을 PR로 고치고 학생·부모 안내문을 만든다. 순서는 `.claude/skills/monthly-programs/SKILL.md`에 있다.

## 문체 다듬기 (humanize-korean)
- 초안 작성 직후에 `/humanize-korean`을 실행해 AI 티를 없앤다. 미리 보기 뒤 문장을 많이 고쳤으면 다시 실행한다. 네이버 요약본도 같다.
- front matter, shortcode, 이미지 경로, 링크, 팀 별칭, 가명 호칭은 바꾸지 않는다. 문체(해요체)도 바꾸지 않는다. (윤문은 문체를 그대로 두므로 초안부터 해요체로 쓴다) 윤문 뒤 `git diff`로 확인하고 깨졌으면 되돌린다.
- 스킬이 만드는 `_workspace/`는 커밋하지 않는다.

## 영상 규칙
- 얼굴이 나오지 않는 영상만 쓴다. (위에서 내려다본 손·화면 구도, 화면 녹화)
- blur는 보조 수단이다. 얼굴이 움직이며 나오는 장면은 쓰지 않는다.
- 소리는 항상 제거한다. (`tools/clip.sh`가 `-an`으로 뺀다)
- 화면 속 계정 이름, 알림, 프로필 사진, 이름표, 유리·모니터 반사를 확인한다.
- 4초 이하는 GIF, 그보다 길면 MP4를 쓴다. 쓰지 않는 결과물은 지운다.
- 원본 영상은 `notes/` 또는 레포 밖에만 둔다. 글 폴더에는 `tools/clip.sh` 결과물(mp4/gif/jpg)만 넣는다.
- 본문에는 `{{< clip src="app-demo.mp4" alt="퀴즈 앱이 점수를 올리는 장면" >}}`로 넣는다. `alt`는 필수다.

```sh
# 좌표 잡기: 시작 프레임만 레포 밖 임시 폴더에 저장 (원본 크기도 출력)
./tools/clip.sh "notes/1주차 수업.mp4" 01:05 6 content/posts/2026-10-24-week-02 app-demo --preview
# 결과물 만들기: crop 먼저, blur 좌표는 crop 뒤 화면 기준
./tools/clip.sh "notes/1주차 수업.mp4" 01:05 6 content/posts/2026-10-24-week-02 app-demo --crop 1280:600:0:120 --blur 200:80:1000:20
```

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
