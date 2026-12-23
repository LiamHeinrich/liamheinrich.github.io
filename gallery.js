
const photos = [...document.querySelectorAll('[data-photo]')];
const dialog = document.querySelector('dialog');
const full = dialog.querySelector('img');
let current = 0, trigger;
function show(index) {
  current = (index + photos.length) % photos.length;
  const link = photos[current];
  full.alt = link.querySelector('img').alt;
  full.src = link.href;
  dialog.querySelector('[data-count]').textContent = `${current + 1} of ${photos.length}`;
}
for (const [index, link] of photos.entries()) {
  link.addEventListener('click', (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || typeof dialog.showModal !== 'function') return;
    event.preventDefault();
    trigger = link;
    show(index);
    dialog.showModal();
  });
}
dialog.querySelector('[data-prev]').addEventListener('click', () => show(current - 1));
dialog.querySelector('[data-next]').addEventListener('click', () => show(current + 1));
dialog.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    show(current + (event.key === 'ArrowRight' ? 1 : -1));
  }
});
dialog.addEventListener('close', () => {
  full.removeAttribute('src');
  trigger?.focus();
});

/* Touch-friendly navigation and click-outside dismissal. */
let startX = 0, startY = 0;
full.addEventListener('touchstart', event => {
  const touch = event.changedTouches[0];
  startX = touch.clientX; startY = touch.clientY;
}, {passive:true});
full.addEventListener('touchend', event => {
  const touch = event.changedTouches[0], dx = touch.clientX-startX, dy = touch.clientY-startY;
  if (Math.abs(dx)>60 && Math.abs(dx)>Math.abs(dy)*1.5) show(current+(dx<0?1:-1));
}, {passive:true});
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX<bounds.left || event.clientX>bounds.right || event.clientY<bounds.top || event.clientY>bounds.bottom) dialog.close();
});
