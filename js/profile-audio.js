const music = document.querySelector('#profile-music');
const soundToggle = document.querySelector('.sound-toggle');
const playbackFallback = new AbortController();
const audioContext = new AudioContext();
const volume = audioContext.createGain();
const fadeDuration = 2.5;

volume.gain.value = 0;
audioContext.createMediaElementSource(music).connect(volume).connect(audioContext.destination);

function updateSoundToggle() {
  const playing = !music.paused;
  const label = playing ? 'Wstrzymaj muzykę' : 'Wznów muzykę';

  soundToggle.dataset.playing = String(playing);
  soundToggle.setAttribute('aria-label', label);
  soundToggle.title = label;
}

function startMusic() {
  if (audioContext.state !== 'running') {
    audioContext.resume().catch(() => {});
  }

  music.play().catch(error => {
    if (error.name !== 'NotAllowedError') playbackFallback.abort();
  });
}

function stopFallbackWhenAudible() {
  if (audioContext.state === 'running' && !music.paused) {
    playbackFallback.abort();
  }
}

audioContext.addEventListener('statechange', stopFallbackWhenAudible);
music.addEventListener('playing', () => {
  const now = audioContext.currentTime;
  const currentVolume = volume.gain.value;
  volume.gain.cancelScheduledValues(now);
  volume.gain.setValueAtTime(currentVolume, now);
  volume.gain.linearRampToValueAtTime(1, now + fadeDuration);

  stopFallbackWhenAudible();
  updateSoundToggle();
  soundToggle.hidden = false;
});
music.addEventListener('pause', () => {
  const now = audioContext.currentTime;
  volume.gain.cancelScheduledValues(now);
  volume.gain.setValueAtTime(0, now);
  updateSoundToggle();
});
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
