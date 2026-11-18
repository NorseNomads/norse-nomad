/* Small progressive-enhancement viewer. Images remain usable without JS. */
(() => {
  const style = document.createElement('style');
  style.textContent = '[data-enlarge]{cursor:zoom-in}[data-enlarge]:focus-visible{outline:3px solid #b5d8f4;outline-offset:5px}.image-viewer{width:min(1200px,96vw);max-width:96vw;max-height:94vh;padding:18px;background:#0c2030;color:#eaf2fa;border:1px solid #89a9bf;border-radius:10px}.image-viewer::backdrop{background:#02070ded}.image-viewer img{display:block;max-width:100%;max-height:72vh;width:auto;height:auto;margin:16px auto;object-fit:contain}.image-viewer p{font:14px/1.6 Arial,sans-serif;max-width:900px;margin:12px auto}.image-viewer button{display:block;margin-left:auto;padding:10px 16px;background:#d3e5f2;color:#102433;border:0;border-radius:5px;font-weight:bold;cursor:pointer}.image-viewer a{color:#c2e1f7}.image-viewer :focus-visible{outline:3px solid white;outline-offset:4px}';
  document.head.append(style);
  const dialog = document.createElement('dialog');
  dialog.className = 'image-viewer';
  dialog.setAttribute('aria-label', 'Enlarged photograph');
  const close = document.createElement('button');
  close.type = 'button'; close.textContent = 'Close image ✕';
  const picture = document.createElement('img');
  const caption = document.createElement('p');
  const original = document.createElement('a');
  original.textContent = 'Open original image ↗'; original.target = '_blank'; original.rel = 'noopener noreferrer';
  dialog.append(close, picture, caption, original);
  document.body.append(dialog);
  let trigger;
  function open(image) {
    if (dialog.open || !image.src) return;
    trigger = image;
    picture.src = image.currentSrc || image.src;
    picture.alt = image.alt;
    original.href = picture.src;
    caption.textContent = image.closest('figure')?.querySelector('figcaption')?.textContent || image.alt;
    dialog.showModal(); close.focus();
  }
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) { const r=dialog.getBoundingClientRect(); if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) dialog.close(); } });
  dialog.addEventListener('close', () => { picture.removeAttribute('src'); trigger?.focus(); });
  document.addEventListener('click', e => { const image=e.target.closest?.('[data-enlarge]'); if(image) open(image); });
  document.addEventListener('keydown', e => { if((e.key==='Enter'||e.key===' ')&&e.target.matches?.('[data-enlarge]')) { e.preventDefault(); open(e.target); } });
  function prepare() {
    document.querySelectorAll('main figure img:not([data-enlarge]),.ref-article img:not([data-enlarge]),.evidence-gallery img:not([data-enlarge])').forEach(image => {
      if (image.closest('a,button,dialog') || !image.alt) return;
      image.dataset.enlarge=''; image.tabIndex=0; image.setAttribute('role','button');
      image.setAttribute('aria-label','Enlarge image: '+image.alt);
      image.setAttribute('aria-haspopup','dialog');
      image.title='Select to enlarge';
    });
  }
  prepare();
  new MutationObserver(prepare).observe(document.body,{childList:true,subtree:true});
})();
