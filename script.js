const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Otwórz menu' : 'Zamknij menu');
  navigation?.classList.toggle('is-open', !isOpen);
});

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Otwórz menu');
    navigation.classList.remove('is-open');
  });
});

document.querySelectorAll('.faq-list details').forEach((item) => {
  item.addEventListener('toggle', () => {
    if (!item.open) return;
    document.querySelectorAll('.faq-list details').forEach((other) => {
      if (other !== item) other.open = false;
    });
  });
});

const downloadDialog = document.querySelector('#download-dialog');
const acceptTerms = document.querySelector('#terms-accept');
const confirmDownload = document.querySelector('#confirm-download');
let pendingDownloadUrl = '';

document.querySelectorAll('a[download]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    pendingDownloadUrl = link.href;
    if (downloadDialog instanceof HTMLDialogElement) downloadDialog.showModal();
  });
});

acceptTerms?.addEventListener('change', () => {
  if (confirmDownload instanceof HTMLButtonElement) confirmDownload.disabled = !acceptTerms.checked;
});

confirmDownload?.addEventListener('click', (event) => {
  event.preventDefault();
  if (!acceptTerms?.checked || !pendingDownloadUrl) return;
  downloadDialog?.close();
  window.location.assign(pendingDownloadUrl);
});
