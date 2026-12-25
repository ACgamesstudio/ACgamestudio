/* AC Studio: direct download link for Legend of Ario. */
(() => {
  const btn = document.getElementById('download-game');
  if (!btn) return;
  btn.href = 'https://github.com/ACgamesstudio/ACgamestudio/releases/download/v1.0/LEGEND.OF.ARIO.zip';
  btn.removeAttribute('download');
  btn.removeAttribute('target');
  btn.setAttribute('aria-label', 'Download Legend of Ario');
})();
