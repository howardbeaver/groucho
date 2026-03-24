import './style.css';

const hero = document.getElementById('hero-video');
const heroSource = document.getElementById('hero-source');
const thumbs = document.querySelectorAll('.thumb');

function showFirstFrame() {
  hero.removeAttribute('poster');
  const paint = () => {
    hero.currentTime = 0;
  };
  if (hero.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
    paint();
  } else {
    hero.addEventListener('loadeddata', paint, { once: true });
  }
}

function selectVideo(button) {
  const src = button.dataset.videoSrc;
  if (!src || !hero || !heroSource) return;

  heroSource.src = src;
  hero.load();
  showFirstFrame();
  hero.play().catch(() => {});

  thumbs.forEach((t) => {
    const active = t === button;
    t.classList.toggle('is-active', active);
    t.setAttribute('aria-selected', active ? 'true' : 'false');
  });
}

thumbs.forEach((btn) => {
  btn.addEventListener('click', () => selectVideo(btn));
});

showFirstFrame();
