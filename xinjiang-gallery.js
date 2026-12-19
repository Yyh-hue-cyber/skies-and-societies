const dialog = document.querySelector('#photo-dialog');
const largeImage = dialog.querySelector('img');
let trigger;
document.querySelectorAll('.photo').forEach(button => {
  button.addEventListener('click', () => {
    trigger = button;
    const source = button.querySelector('img');
    largeImage.src = source.src;
    largeImage.alt = source.alt;
    dialog.querySelector('p').textContent = source.alt;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
  });
});
dialog.querySelector('.close-photo').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});
dialog.addEventListener('close', () => {
  document.body.style.overflow = '';
  trigger?.focus();
});
