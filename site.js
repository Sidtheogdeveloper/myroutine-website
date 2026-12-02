const previews = {
  strength: {
    caption: 'A focused workout, from warm-up to finish.',
    alt: 'MyRoutine strength workout screen with set logging',
  },
  cardio: {
    caption: 'Your route, pace, and effort in one view.',
    alt: 'MyRoutine GPS cardio session with route and activity metrics',
  },
  overview: {
    caption: 'Progress made visible, one week at a time.',
    alt: 'MyRoutine progress overview with trends and training history',
  },
  community: {
    caption: 'Training is better when you share the win.',
    alt: 'MyRoutine Community feed with shared workouts and milestones',
  },
};

const controls = [...document.querySelectorAll('[data-screen]')];
const image = document.querySelector('#preview-image');
const caption = document.querySelector('#preview-caption');
const count = document.querySelector('#preview-count');
const progress = document.querySelector('.preview-progress span');

for (const [index, control] of controls.entries()) {
  control.addEventListener('toggle', () => {
    if (!control.open || !image || !caption) return;
    controls.forEach((other) => {
      if (other !== control) other.open = false;
    });
    const preview = previews[control.dataset.screen];
    if (!preview) return;
    image.alt = preview.alt;
    image.src = `assets/${control.dataset.screen}.jpg`;
    caption.textContent = preview.caption;
    if (count) count.textContent = `0${index + 1} / 0${controls.length}`;
    if (progress) progress.style.width = `${((index + 1) / controls.length) * 100}%`;
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
