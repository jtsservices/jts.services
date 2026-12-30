const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
  navigation?.classList.toggle('is-open', !isOpen);
});

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Open menu');
    navigation.classList.remove('is-open');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

const gallery = document.querySelector('#work-gallery');
const galleryControls = document.querySelector('.work-controls');
const previousPhoto = galleryControls.querySelector('[data-gallery-prev]');
const nextPhoto = galleryControls.querySelector('[data-gallery-next]');

function updateGalleryControls() {
  const end = gallery.scrollWidth - gallery.clientWidth;
  previousPhoto.setAttribute('aria-disabled', String(gallery.scrollLeft <= 1));
  nextPhoto.setAttribute('aria-disabled', String(gallery.scrollLeft >= end - 1));
}

function moveGallery(event, direction) {
  if (event.currentTarget.getAttribute('aria-disabled') === 'true') return;

  const [first, second] = gallery.children;
  const step = second.offsetLeft - first.offsetLeft;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  gallery.scrollBy({ left: direction * step, behavior: reducedMotion ? 'instant' : 'smooth' });
}

previousPhoto.addEventListener('click', (event) => moveGallery(event, -1));
nextPhoto.addEventListener('click', (event) => moveGallery(event, 1));
gallery.addEventListener('scroll', updateGalleryControls, { passive: true });
new ResizeObserver(updateGalleryControls).observe(gallery);
galleryControls.hidden = false;
updateGalleryControls();
