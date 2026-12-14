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

// Photo strip: moves by itself, but can also be dragged with the mouse or finger
const strip = document.querySelector('.photo-strip');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (strip && !reducedMotion) {
  const speed = 40;        // pixels per second (bigger = faster)
  let position = 0;        // current position, can hold decimals
  let lastTime = null;
  let isDragging = false;
  let startX = 0;
  let startScroll = 0;
  let pausedUntil = 0;     // while the clock is before this value, the strip does not move

  function pause(milliseconds) {
    pausedUntil = performance.now() + milliseconds;
  }

  // Runs on every frame of the screen
  function step(now) {
    if (lastTime === null) {
      lastTime = now;
    }
    const elapsed = Math.min(now - lastTime, 50);
    lastTime = now;

    // The photos are duplicated: past the halfway point, jump back to the start
    const half = strip.scrollWidth / 2;

    if (isDragging || now < pausedUntil) {
      // The person is moving it: just follow their position
      position = strip.scrollLeft;
      if (position >= half) {
        position -= half;
        strip.scrollLeft = position;
      }
    } else {
      position += speed * elapsed / 1000;
      if (position >= half) {
        position -= half;
      }
      strip.scrollLeft = position;
    }

    requestAnimationFrame(step);
  }

  requestAnimationFrame(step);

  // Mouse: drag the strip
  strip.addEventListener('pointerdown', function (event) {
    if (event.pointerType !== 'mouse') {
      return;
    }
    isDragging = true;
    startX = event.clientX;
    startScroll = strip.scrollLeft;
    strip.classList.add('dragging');
    strip.setPointerCapture(event.pointerId);
  });

  strip.addEventListener('pointermove', function (event) {
    if (isDragging) {
      strip.scrollLeft = startScroll - (event.clientX - startX);
    }
  });

  function release() {
    if (!isDragging) {
      return;
    }
    isDragging = false;
    strip.classList.remove('dragging');
    pause(2500);
  }

  strip.addEventListener('pointerup', release);
  strip.addEventListener('pointercancel', release);

  // Finger on a phone: the browser scrolls by itself, we only pause the movement
  strip.addEventListener('touchstart', function () {
    pause(60000);
  }, { passive: true });

  strip.addEventListener('touchend', function () {
    pause(2500);
  });

  // Touchpad or Shift + mouse wheel
  strip.addEventListener('wheel', function (event) {
    if (event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
      pause(2500);
    }
  }, { passive: true });

  // Stops the browser from "dragging the image" like a file
  strip.addEventListener('dragstart', function (event) {
    event.preventDefault();
  });
}