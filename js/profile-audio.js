const music = document.querySelector('#profile-music');
const soundToggle = document.querySelector('.sound-toggle');
const playbackFallback = new AbortController();

function updateSoundToggle() {
  const playing = !music.paused;
  const label = playing ? 'Wstrzymaj muzykę' : 'Wznów muzykę';

  soundToggle.dataset.playing = String(playing);
  soundToggle.setAttribute('aria-label', label);
  soundToggle.title = label;
}

function startMusic() {
  music.play().catch(error => {
    if (error.name !== 'NotAllowedError') playbackFallback.abort();
  });
}

music.addEventListener('playing', () => {
  playbackFallback.abort();
  updateSoundToggle();
  soundToggle.hidden = false;
});
music.addEventListener('pause', updateSoundToggle);
music.addEventListener('error', () => {
  playbackFallback.abort();
  soundToggle.hidden = true;
});

soundToggle.addEventListener('click', () => {
  if (music.paused) startMusic();
  else music.pause();
});

window.addEventListener('click', startMusic, { signal: playbackFallback.signal });
window.addEventListener('keydown', startMusic, { signal: playbackFallback.signal });
startMusic();
