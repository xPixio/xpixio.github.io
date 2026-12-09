const backgroundVideo = document.querySelector('.profile-background video');
const profileName = document.querySelector('#profile-name span');
const motionToggle = document.querySelector('.motion-toggle');
const staticAvatarSources = document.querySelectorAll('.profile-avatar source');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const compactViewport = matchMedia('(max-width: 700px), (max-height: 500px)');
const displayName = profileName.textContent;
const title = document.title;
const shuffleCharacters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
let animationFrame = 0;
let textTimer;
let motionPaused = false;
const motionStorageKey = 'xpixio.reduceMotion';

try {
  motionPaused = localStorage.getItem(motionStorageKey) === 'true';
} catch {
  // The control is still available for the current visit.
}

function animateProfileText() {
  const revealed = Math.floor(animationFrame / 2);

  if (revealed <= displayName.length) {
    const scrambled = Array.from({ length: displayName.length - revealed }, () =>
      shuffleCharacters[Math.floor(Math.random() * shuffleCharacters.length)]
    ).join('');
    profileName.textContent = displayName.slice(0, revealed) + scrambled;
    document.title = title.slice(0, Math.min(title.length, revealed + 1));
  }

  animationFrame = (animationFrame + 1) % 56;
}

function updateBackground() {
  if (motionPaused || reducedMotion.matches || document.hidden) {
    backgroundVideo.pause();
    return;
  }

  if (!backgroundVideo.hasAttribute('src')) {
    backgroundVideo.src = compactViewport.matches ? backgroundVideo.dataset.compactSrc : backgroundVideo.dataset.src;
  }

  backgroundVideo.play().catch(() => {});
}

function updateProfileEffects() {
  clearInterval(textTimer);
  const motionDisabled = motionPaused || reducedMotion.matches;
  document.documentElement.toggleAttribute('data-motion-paused', motionDisabled);
  motionToggle.hidden = reducedMotion.matches;
  motionToggle.setAttribute('aria-pressed', String(motionDisabled));
  for (const source of staticAvatarSources) {
    source.media = motionDisabled ? 'all' : '(prefers-reduced-motion: reduce)';
  }
  updateBackground();

  if (motionDisabled) {
    document.documentElement.setAttribute('data-profile-entered', '');
    profileName.textContent = displayName;
    document.title = title;
    return;
  }

  animationFrame = 0;
  textTimer = setInterval(animateProfileText, 115);
}

motionToggle.addEventListener('click', () => {
  motionPaused = !motionPaused;
  try {
    localStorage.setItem(motionStorageKey, String(motionPaused));
  } catch {
    // Apply the control without saving when browser storage is unavailable.
  }
  updateProfileEffects();
});

document.body.addEventListener('animationend', event => {
  if (event.animationName === 'profile-fade-in') {
    document.documentElement.setAttribute('data-profile-entered', '');
  }
});

document.addEventListener('visibilitychange', updateBackground);
reducedMotion.addEventListener('change', updateProfileEffects);
updateProfileEffects();
