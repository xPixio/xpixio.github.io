const backgroundVideo = document.querySelector('.profile-background video');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function updateBackground() {
  if (reducedMotion.matches) {
    backgroundVideo.pause();
    return;
  }

  if (!backgroundVideo.hasAttribute('src')) {
    backgroundVideo.src = backgroundVideo.dataset.src;
  }

  backgroundVideo.play().catch(() => {});
}

reducedMotion.addEventListener('change', updateBackground);
updateBackground();
