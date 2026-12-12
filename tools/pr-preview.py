#!/usr/bin/env python3
"""글 폴더(index.md)를 PR 본문에 붙일 「미리 보기」 마크다운으로 바꾼다.

PR 화면에서 글을 블로그처럼 읽고 확인한 뒤 머지할 수 있게 한다. (로컬 hugo server를 띄우지 않는다)
- 그림·영상 주소는 PR 브랜치의 raw 주소로 바꾼다. 이 레포는 퍼블릭이라 PR에서 바로 보인다.
- {{< clip src="x.mp4" alt="..." >}}는 같은 이름의 .jpg(포스터)를 누르면 영상이 열리는 그림으로 바꾼다.
- front matter의 제목·요약·대표 이미지를 맨 위에 보여 준다.

사용법: tools/pr-preview.py <글 폴더> <PR 브랜치> [레포 owner/name]
  출력: 표준 출력에 마크다운. PR 본문 파일 끝에 이어 붙인다.
  레포를 주지 않으면 git remote origin에서 읽는다.
"""
import re
import subprocess
import sys
from pathlib import Path
from urllib.parse import quote

LIMIT = 60000  # GitHub PR 본문 한도(65536자)보다 여유 있게


def repo_from_remote():
    url = subprocess.run(["git", "remote", "get-url", "origin"], capture_output=True, text=True).stdout.strip()
    m = re.search(r"github\.com[:/](.+?)(?:\.git)?$", url)
    if not m:
        sys.exit("❌ origin에서 GitHub 레포를 읽지 못했습니다. 세 번째 인자로 owner/name을 주세요.")
    return m.group(1)


def front_matter(text):
    m = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    if not m:
        return {}, text
    fm, body = m.group(1), text[m.end():]
    def get(key, block=fm):
        mm = re.search(rf'^\s*{key}:\s*"(.*)"\s*$', block, re.M)
        return mm.group(1) if mm else ""
    cover = re.search(r"^cover:\n((?:[ \t]+.*\n?)+)", fm, re.M)
    return {
        "title": get("title"),
        "summary": get("summary"),
        "cover": get("image", cover.group(1)) if cover else "",
        "cover_alt": get("alt", cover.group(1)) if cover else "",
    }, body


def main():
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    post = Path(sys.argv[1])
    branch = sys.argv[2]
    repo = sys.argv[3] if len(sys.argv) > 3 else repo_from_remote()
    md = post / "index.md"
    if not md.is_file():
        sys.exit(f"❌ {md}가 없습니다.")
    rel = post.resolve().relative_to(Path(subprocess.run(
        ["git", "rev-parse", "--show-toplevel"], capture_output=True, text=True, cwd=post).stdout.strip()).resolve())
    base = f"https://raw.githubusercontent.com/{repo}/{quote(branch)}/{quote(str(rel))}/"

    def url(name):
        return base + quote(name)

    fm, body = front_matter(md.read_text(encoding="utf-8"))

    def clip(m):
        attrs = dict(re.findall(r'(\w+)="([^"]*)"', m.group(1)))
        src, alt = attrs.get("src", ""), attrs.get("alt", "")
        cap = attrs.get("caption", "")
        stem, ext = Path(src).stem, Path(src).suffix.lower()
        if ext == ".gif":
            out = f"![{alt}]({url(src)})"
        elif (post / f"{stem}.jpg").is_file():
            out = f"[![{alt}]({url(stem + '.jpg')})]({url(src)})\n\n▶ 그림을 누르면 영상(`{src}`)이 열려요. 블로그에서는 자동 재생돼요."
        else:
            out = f"▶ [영상 `{src}` 보기]({url(src)}) — {alt}"
        return out + (f"\n\n*{cap}*" if cap else "")

    body = re.sub(r"\{\{<\s*clip\s+(.*?)\s*>\}\}", clip, body)
    # 글 폴더 안 그림: ![alt](name.jpg) → raw 주소 (http로 시작하는 주소는 그대로)
    body = re.sub(r"(!\[[^\]]*\]\()(?!https?://)([^)\s]+)(\))", lambda m: m.group(1) + url(m.group(2)) + m.group(3), body)
    # 남은 shortcode는 보이게만 표시
    body = re.sub(r"\{\{<(.*?)>\}\}", lambda m: f"`{{{{<{m.group(1)}>}}}}`", body)
    # 본문 제목(##)을 한 단계 내려 PR의 「미리 보기」 제목 아래에 들어가게 한다
    body = re.sub(r"^(#{2,5}) ", r"#\1 ", body, flags=re.M)

    out = ["## 미리 보기", "",
           f"> `{rel}/index.md`를 PR 화면에서 읽기 좋게 옮긴 거예요. 머지하면 이 내용이 블로그에 바로 발행돼요. 글자 모양과 영상 자동 재생은 블로그에서 달라요.",
           "", f"### {fm.get('title', '')}", ""]
    if fm.get("summary"):
        out += [f"*{fm['summary']}*", ""]
    if fm.get("cover"):
        out += [f"![{fm.get('cover_alt', '')}]({url(fm['cover'])})", ""]
    out.append(body.strip())
    text = "\n".join(out) + "\n"
    if len(text) > LIMIT:
        text = text[:LIMIT] + f"\n\n…(PR 본문 한도 때문에 잘랐어요. 나머지는 `Files changed`에서 `{rel}/index.md`를 보세요)\n"
    sys.stdout.write(text)


if __name__ == "__main__":
    main()
