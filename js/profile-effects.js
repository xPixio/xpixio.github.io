const backgroundVideo = document.querySelector('.profile-background video');
const profileName = document.querySelector('#profile-name span');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const displayName = profileName.textContent;
const title = document.title;
const shuffleCharacters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
let animationFrame = 0;
let textTimer;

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

function updateProfileEffects() {
  clearInterval(textTimer);
  if (reducedMotion.matches) {
    backgroundVideo.pause();
    profileName.textContent = displayName;
    document.title = title;
    return;
  }

  if (!backgroundVideo.hasAttribute('src')) {
    backgroundVideo.src = backgroundVideo.dataset.src;
  }

  backgroundVideo.play().catch(() => {});
  animationFrame = 0;
  textTimer = setInterval(animateProfileText, 115);
}

reducedMotion.addEventListener('change', updateProfileEffects);
updateProfileEffects();
