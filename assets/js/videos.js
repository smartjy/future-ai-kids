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
