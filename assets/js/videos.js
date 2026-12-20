// 기본 화면은 주별 목록이다. 직접 공유한 영상과 장면 주소도 유지한다.
const weeks = document.querySelectorAll('.fk-week');
const videos = document.querySelectorAll('.fk-film video');
function showTopic(scroll) {
  const target = document.getElementById(location.hash.slice(1));
  const current = target?.closest('.fk-film');
  for (const week of weeks) {
    week.hidden = Boolean(current && !week.contains(current));
    const list = week.querySelector('.fk-week-list');
    list.hidden = Boolean(current);
    for (const section of week.querySelectorAll('.fk-film')) {
      section.hidden = section !== current;
      if (section.hidden) section.querySelector('video').pause();
    }
    if (scroll && week.contains(target)) {
      const focus = current ? current.querySelector('h3') :
        Array.from(list.querySelectorAll('a')).find(a => a.hash === previous);
      focus?.focus({preventScroll: true});
      week.scrollIntoView({block: 'start'});
    }
  }
  previous = current ? '#' + current.id : '';
}
let previous = '';
showTopic(Boolean(location.hash));
window.addEventListener('hashchange', () => showTopic(true));
for (const video of videos) {
  video.addEventListener('play', () => {
    for (const other of videos) if (video !== other) other.pause();
  });
}
// 직접 누른 장면만 재생한다. 외부에서 들어온 링크는 시작 위치만 맞춘다.
for (const article of document.querySelectorAll('.fk-film')) {
  const video = article.querySelector('video');
  const chapters = article.querySelectorAll('[data-start]');

  function seek(link, play) {
    // iOS에서는 메타데이터를 읽은 다음에야 위치를 바꿀 수 있다.
    const start = Number(link.dataset.start);
    video.onloadedmetadata = null;
    if (video.readyState) {
      video.currentTime = start;
    } else {
      video.onloadedmetadata = () => { video.currentTime = start; };
      video.preload = 'metadata';
    }
    if (play) video.play().catch(() => video.focus());
    video.scrollIntoView({ block: 'nearest' });
  }

  for (const link of chapters) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      seek(link, true);
    });
  }
  function followHash() {
    const link = Array.from(chapters).find(a => a.id && '#' + a.id === location.hash);
    if (link) seek(link, false);
  }
  window.addEventListener('hashchange', followHash);
  if (document.readyState === 'complete') followHash();
  else window.addEventListener('load', followHash, { once: true });
}
