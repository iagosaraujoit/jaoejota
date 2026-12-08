const menu = document.querySelector('.menu');

window.addEventListener('scroll', function () {
  if (window.scrollY > 50) {
    menu.classList.add('rolou');
  } else {
    menu.classList.remove('rolou');
  }
});