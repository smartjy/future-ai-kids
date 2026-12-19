// 날짜마다 하나씩 보여 준다. JS가 꺼져 있으면 앵커로 모든 구간을 읽을 수 있다.
const days = document.querySelectorAll('.fk-day');
const videos = document.querySelectorAll('.fk-film video');
function showTopic(scroll) {
  const target = document.getElementById(location.hash.slice(1));
  for (const day of days) {
    const sections = day.querySelectorAll('.fk-film');
    const current = (day.contains(target) && target.closest('.fk-film')) || sections[0];
    for (const section of sections) {
      section.hidden = section !== current;
      if (section.hidden) section.querySelector('video').pause();
    }
    for (const link of day.querySelectorAll('.fk-topics a')) {
      if (link.hash === '#' + current.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
    if (scroll && day.contains(target)) day.scrollIntoView({block:'start'});
  }
}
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
