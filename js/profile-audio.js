const music = document.querySelector('#profile-music');
const soundControls = document.querySelector('.sound-controls');
const soundToggle = document.querySelector('.sound-toggle');
const volumeSlider = document.querySelector('#music-volume');
const volumeValue = document.querySelector('.volume-value');
const playbackFallback = new AbortController();
const audioContext = new AudioContext();
const fadeGain = audioContext.createGain();
const userGain = audioContext.createGain();
const fadeDuration = 1.2;
const volumeStorageKey = 'xpixio.musicVolume';

try {
  const savedVolume = JSON.parse(localStorage.getItem(volumeStorageKey));
  if (Number.isInteger(savedVolume) && savedVolume >= 0 && savedVolume <= 100) {
    volumeSlider.value = savedVolume;
  }
} catch {
  // The slider still works when browser storage is unavailable.
}

fadeGain.gain.value = 0;
userGain.gain.value = volumeSlider.valueAsNumber / 100;
updateVolumeDisplay();
audioContext.createMediaElementSource(music).connect(fadeGain).connect(userGain).connect(audioContext.destination);
soundControls.hidden = false;

function updateVolumeDisplay() {
  const percentage = `${volumeSlider.value}%`;
  volumeSlider.style.setProperty('--volume', percentage);
  volumeValue.textContent = percentage;
}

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

function startMusicOnInteraction(event) {
  if (event.type === 'keydown' && event.key !== 'Enter' && event.key !== ' ') return;
  if (event.target instanceof Element && event.target.closest('a, button, input')) return;

  startMusic();
}

audioContext.addEventListener('statechange', stopFallbackWhenAudible);
music.addEventListener('playing', () => {
  const now = audioContext.currentTime;
  const currentVolume = fadeGain.gain.value;
  fadeGain.gain.cancelScheduledValues(now);
  fadeGain.gain.setValueAtTime(currentVolume, now);
  fadeGain.gain.linearRampToValueAtTime(1, now + fadeDuration);

  stopFallbackWhenAudible();
  updateSoundToggle();
});
music.addEventListener('pause', () => {
  const now = audioContext.currentTime;
  fadeGain.gain.cancelScheduledValues(now);
  fadeGain.gain.setValueAtTime(0, now);
  updateSoundToggle();
});
music.addEventListener('error', () => {
  playbackFallback.abort();
  soundControls.hidden = true;
});

soundToggle.addEventListener('click', () => {
  if (music.paused) startMusic();
  else music.pause();
});

volumeSlider.addEventListener('input', () => {
  updateVolumeDisplay();
  userGain.gain.setTargetAtTime(volumeSlider.valueAsNumber / 100, audioContext.currentTime, 0.02);

  try {
    localStorage.setItem(volumeStorageKey, volumeSlider.value);
  } catch {
    // Keep the selected volume for this visit.
  }
});

window.addEventListener('click', startMusicOnInteraction, { signal: playbackFallback.signal });
window.addEventListener('keydown', startMusicOnInteraction, { signal: playbackFallback.signal });
startMusic();
