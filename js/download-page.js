(() => {
  const cfg = window.AC_CONFIG || {};
  const $ = id => document.getElementById(id);

  /* ---- Buttons ---- */
  const dl = $('download-btn'), dn = $('donate-btn'), note = $('side-note');
  let timer;
  const say = msg => { note.textContent = msg; note.hidden = false; clearTimeout(timer); timer = setTimeout(() => { note.hidden = true; }, 3500); };
  if (cfg.downloadUrl) dl.href = cfg.downloadUrl;
  else dl.addEventListener('click', e => { e.preventDefault(); say('Download link is not set yet.'); });
  if (cfg.donateUrl) { dn.href = cfg.donateUrl; dn.target = '_blank'; dn.rel = 'noopener noreferrer'; }
  else dn.addEventListener('click', e => { e.preventDefault(); say('Donation link coming soon.'); });

  /* ---- Media: media/videos/trailer.mp4 + media/images/1..8.jpg ---- */
  const IMAGE_COUNT = 8;
  const IMG_EXT = ['jpg', 'JPG', 'jpeg', 'JPEG', 'png', 'PNG', 'webp', 'WEBP'];
  const VID_EXT = ['mp4', 'MP4', 'webm', 'WEBM', 'mov', 'MOV', 'm4v'];

  // Finds which file exists for a name (tries each extension). Resolves to the path or null; never hangs.
  const probe = (base, exts, kind) => new Promise(resolve => {
    let i = 0, done = false, el, t;
    const finish = v => { if (done) return; done = true; clearTimeout(t); resolve(v); };
    const tryNext = () => {
      if (done) return;
      clearTimeout(t);
      if (i >= exts.length) return finish(null);
      const src = `${base}.${exts[i++]}`;
      el = kind === 'video' ? document.createElement('video') : new Image();
      el.onerror = tryNext;
      if (kind === 'video') { el.preload = 'metadata'; el.onloadedmetadata = () => finish(src); }
      else el.onload = () => finish(src);
      t = setTimeout(() => { if (kind === 'video') finish(src); else tryNext(); }, 4000); // slow video: still use it
      el.src = src;
    };
    tryNext();
  });

  const jobs = [probe('media/videos/trailer', VID_EXT, 'video').then(src => src && { type: 'video', src })];
  for (let n = 1; n <= IMAGE_COUNT; n++) jobs.push(probe(`media/images/${n}`, IMG_EXT, 'image').then(src => src && { type: 'image', src }));
  Promise.all(jobs).then(list => init(list.filter(Boolean)));

  function init(items) {
    if (!items.length) return; // nothing uploaded yet: the default artwork stays in the viewer
    const stage = $('stage'), thumbs = $('thumbs'), prev = $('prev'), next = $('next');
    let current = 0;

    const show = i => {
      current = (i + items.length) % items.length;
      const it = items[current];
      let el;
      if (it.type === 'video') {
        el = document.createElement('video');
        el.controls = true; el.playsInline = true; el.preload = 'metadata'; el.src = it.src;
      } else {
        el = new Image(); el.src = it.src; el.alt = 'Legend of Ario screenshot';
      }
      stage.replaceChildren(el); // removing the old video also stops it
      [...thumbs.children].forEach((t, k) => t.setAttribute('aria-current', String(k === current)));
    };

    items.forEach((it, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'thumb';
      b.setAttribute('aria-label', it.type === 'video' ? 'Show the video' : 'Show screenshot');
      let m;
      if (it.type === 'video') {
        m = document.createElement('video'); m.src = it.src + '#t=0.5'; m.muted = true; m.preload = 'metadata';
      } else {
        m = new Image(); m.src = it.src; m.alt = ''; m.loading = 'lazy';
      }
      b.append(m);
      if (it.type === 'video') {
        const p = document.createElement('span'); p.className = 'play';
        p.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
        b.append(p);
      }
      b.addEventListener('click', () => show(i));
      thumbs.append(b);
    });

    if (items.length > 1) {
      prev.hidden = next.hidden = false;
      prev.addEventListener('click', () => show(current - 1));
      next.addEventListener('click', () => show(current + 1));
      addEventListener('keydown', e => {
        if (e.target.closest && e.target.closest('video')) return;
        if (e.key === 'ArrowLeft') show(current - 1);
        if (e.key === 'ArrowRight') show(current + 1);
      });
    }
    show(0);
  }
})();
