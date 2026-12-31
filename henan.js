const viewer = document.querySelector('#viewer');
const photo = viewer.querySelector('img');
const count = viewer.querySelector('span');
const caption = viewer.querySelector('p');
const [prev, next] = viewer.querySelectorAll('.hn-controls button');
let group = [];
let index = 0;
function display(offset) {
  index = (index + offset + group.length) % group.length;
  photo.src = group[index].href;
  photo.alt = group[index].querySelector('img').alt;
  caption.textContent = photo.alt;
  count.textContent = (index + 1) + ' / ' + group.length;
}
for (const gallery of document.querySelectorAll('.hn-gallery')) {
  const details = gallery.querySelector('details');
  const summary = details.querySelector('summary');
  const original = summary.textContent;
  details.addEventListener('toggle', () => {
    summary.textContent = details.open ? 'Show fewer photos' : original;
  });
  const photos = [...gallery.querySelectorAll('a')];
  photos.forEach((link, i) => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || !viewer.showModal) return;
    event.preventDefault();
    group = photos;
    index = i;
    display(0);
    viewer.showModal();
  }));
}
prev.onclick = () => display(-1);
next.onclick = () => display(1);
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') display(-1);
  if (event.key === 'ArrowRight') display(1);
});
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});
const media = [...document.querySelectorAll('audio,video')];
media.forEach(el => el.addEventListener('play', () => {
  for (const other of media) if (other !== el) other.pause();
}));
document.querySelector('.hn-extra').addEventListener('toggle', event => {
  if (!event.target.open) event.target.querySelector('video').pause();
});
