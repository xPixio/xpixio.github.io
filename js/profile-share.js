const profileShare = document.querySelector('.profile-share');
const shareButton = document.querySelector('.share-button');
const shareLabel = shareButton.querySelector('span');
const shareAddress = document.querySelector('.share-address');
const shareStatus = document.querySelector('.share-status');
let shareFeedbackTimer;

shareAddress.value = document.querySelector('link[rel="canonical"]').href;
profileShare.hidden = false;

shareButton.addEventListener('click', async () => {
  clearTimeout(shareFeedbackTimer);
  shareStatus.textContent = '';

  try {
    await navigator.clipboard.writeText(shareAddress.value);
    shareAddress.hidden = true;
    shareLabel.textContent = 'Skopiowano';
    shareStatus.textContent = 'Adres profilu skopiowany.';
    shareFeedbackTimer = setTimeout(() => {
      shareLabel.textContent = 'Kopiuj link';
    }, 2200);
  } catch {
    shareLabel.textContent = 'Kopiuj link';
    shareAddress.hidden = false;
    shareAddress.focus();
    shareAddress.select();
    shareStatus.textContent = 'Adres zaznaczony do ręcznego skopiowania.';
  }
});
