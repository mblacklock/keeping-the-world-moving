const slides = Array.from(document.querySelectorAll('.slide'));
const previous = document.querySelector('#previous');
const next = document.querySelector('#next');
const position = document.querySelector('#position');
const fullscreen = document.querySelector('#fullscreen');
let index = 0;

function show(requested) {
  index = Math.max(0, Math.min(slides.length - 1, requested));
  for (const [number, slide] of slides.entries()) {
    slide.classList.toggle('current', number === index);
  }
  position.textContent = `${index + 1} / ${slides.length}`;
  previous.disabled = index === 0;
  next.disabled = index === slides.length - 1;
}

async function toggleFullscreen() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.body.requestFullscreen();
  } catch {
    position.textContent = `${index + 1} / ${slides.length} · Full screen unavailable`;
  }
}

previous.addEventListener('click', () => show(index - 1));
next.addEventListener('click', () => show(index + 1));
fullscreen.addEventListener('click', toggleFullscreen);
fullscreen.disabled = !document.fullscreenEnabled;
document.addEventListener('fullscreenchange', () => {
  fullscreen.textContent = document.fullscreenElement ? 'Exit full screen' : 'Full screen';
});

document.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) return;
  if (event.target.closest('a, button') && event.key === ' ') return;
  switch (event.key) {
    case 'ArrowRight':
    case 'PageDown':
    case ' ': show(index + 1); break;
    case 'ArrowLeft':
    case 'PageUp': show(index - 1); break;
    case 'Home': show(0); break;
    case 'End': show(slides.length - 1); break;
    case 'f':
    case 'F': toggleFullscreen(); break;
    default: return;
  }
  event.preventDefault();
});

show(0);
document.body.classList.add('ready');
