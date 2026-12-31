const links = [...document.querySelectorAll('figure a')];
const viewer = document.querySelector('dialog');
const photo = viewer.querySelector('img');
const [prev, closeButton, next] = viewer.querySelectorAll('button');
let current = 0;
function show(index) {
  current = (index + links.length) % links.length;
  viewer.classList.remove('zoom');
  photo.src = links[current].href;
  photo.alt = links[current].querySelector('img').alt;
  if (!viewer.open) viewer.showModal();
}
links.forEach((link, index) => link.onclick = event => {
  if (!viewer.showModal || event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  show(index);
});
prev.onclick = () => show(current - 1);
next.onclick = () => show(current + 1);
closeButton.onclick = () => viewer.close();
photo.onclick = event => {
  const x = event.offsetX / photo.clientWidth, y = event.offsetY / photo.clientHeight;
  if (viewer.classList.toggle('zoom')) {
    viewer.scrollTo(x * photo.clientWidth - viewer.clientWidth / 2, y * photo.clientHeight - viewer.clientHeight / 2);
  }
};
viewer.onkeydown = event => {
  if (event.key === 'ArrowLeft') prev.click();
  if (event.key === 'ArrowRight') next.click();
};
