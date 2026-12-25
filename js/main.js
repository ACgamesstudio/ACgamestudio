(() => {
  const btn = document.getElementById('download-game');
  if (!btn) return;

  const downloadURL =
    'https://github.com/ACgamesstudio/ACgamestudio/releases/download/v1.0/LEGEND.OF.ARIO.zip';

  btn.href = downloadURL;
  btn.removeAttribute('download');
  btn.removeAttribute('target');
  btn.classList.remove('is-unavailable');

  btn.setAttribute('aria-label', 'Download Legend of Ario');
})();
