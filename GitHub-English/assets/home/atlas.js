const cover = document.querySelector('.mainshot');
const choices = document.querySelectorAll('.switcher button');
choices.forEach((button,index) => {
  button.onclick = () => {
    cover.src = button.querySelector('img').src;
    cover.alt = button.getAttribute('aria-label');
    cover.dataset.frame = index;
    choices.forEach(item => item.setAttribute('aria-pressed',String(button===item)));
  };
});
