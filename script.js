// Menu: gets a dark background when the page scrolls
const menu = document.querySelector('.menu');

window.addEventListener('scroll', function () {
  if (window.scrollY > 50) {
    menu.classList.add('scrolled');
  } else {
    menu.classList.remove('scrolled');
  }
});

// Window (modal) with the text and credits of each project
const modal = document.getElementById('modal');
const modalPhoto = modal.querySelector('.modal-photo');
const modalTitle = modal.querySelector('.modal-title');
const modalText = modal.querySelector('.modal-text');
const closeButton = modal.querySelector('.modal-close');

// Turns every @username into a link to Instagram
function linkInstagramHandles(html) {
  return html.replace(
    /@([\w.]*\w)/g,
    '<a href="https://www.instagram.com/$1/" target="_blank" rel="noopener">@$1</a>'
  );
}

function openModal(photo) {
  const project = photo.closest('.project');
  const info = project.querySelector('.project-info');

  modalPhoto.src = photo.src;
  modalPhoto.alt = photo.alt;
  modalTitle.textContent = project.querySelector('.project-title').textContent;
  modalText.innerHTML = linkInstagramHandles(info.innerHTML);

  modal.classList.add('open');
  document.body.classList.add('locked');
}

function closeModal() {
  modal.classList.remove('open');
  document.body.classList.remove('locked');
}

// Clicking a gallery photo opens the window
const photos = document.querySelectorAll('.gallery img');
for (let i = 0; i < photos.length; i++) {
  photos[i].addEventListener('click', function () {
    openModal(photos[i]);
  });
}

// Close: X button, click on the dark background, or the Esc key
closeButton.addEventListener('click', closeModal);

modal.addEventListener('click', function (event) {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape') {
    closeModal();
  }
});

// Photo strip: moves by itself, and stops while the visitor is using it
const strip = document.querySelector('.photo-strip');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let paused = false;

strip.addEventListener('mouseenter', function () {
  paused = true;
});

strip.addEventListener('mouseleave', function () {
  paused = false;
});

strip.addEventListener('touchstart', function () {
  paused = true;
});

strip.addEventListener('touchend', function () {
  paused = false;
});

// Every 20 milliseconds, move 1 pixel to the right
if (!reducedMotion) {
  setInterval(function () {
    if (paused) {
      return;
    }

    strip.scrollLeft += 1;

    // The photos are written twice: after the first copy, go back to the start
    if (strip.scrollLeft >= strip.scrollWidth / 2) {
      strip.scrollLeft = 0;
    }
  }, 20);
}
