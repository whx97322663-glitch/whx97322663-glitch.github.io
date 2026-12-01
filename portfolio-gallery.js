const dialog = document.querySelector('#image-dialog');
const viewport = dialog.querySelector('.dialog-image');
const zoom = dialog.querySelector('.dialog-zoom');
const image = viewport.querySelector('img');

function resetZoom() {
  viewport.removeAttribute('data-zoomed');
  viewport.removeAttribute('tabindex');
  viewport.scrollTo(0, 0);
  zoom.textContent = '查看细节';
  zoom.setAttribute('aria-pressed', 'false');
}

function showControl() {
  zoom.hidden = !dialog.open || image.naturalWidth <= viewport.clientWidth;
  if (zoom.hidden) resetZoom();
}

image.addEventListener('load', showControl);
image.addEventListener('error', () => { zoom.hidden = true; });
addEventListener('resize', showControl);

zoom.addEventListener('click', () => {
  if (viewport.hasAttribute('data-zoomed')) {
    resetZoom();
    return;
  }

  viewport.setAttribute('data-zoomed', '');
  viewport.tabIndex = 0;
  zoom.textContent = '适合屏幕';
  zoom.setAttribute('aria-pressed', 'true');
});

for (const trigger of document.querySelectorAll('[data-image]')) {
  trigger.addEventListener('click', showControl);
}

dialog.addEventListener('close', () => {
  resetZoom();
  zoom.hidden = true;
});
