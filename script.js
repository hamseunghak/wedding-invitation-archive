const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox.querySelector('img');
const count = lightbox.querySelector('.lightbox__count');
const photos = [...document.querySelectorAll('.photo')];
let currentIndex = 0;

function showPhoto(index) {
  currentIndex = (index + photos.length) % photos.length;
  const source = photos[currentIndex].querySelector('img');
  lightboxImage.src = source.src;
  lightboxImage.alt = source.alt;
  count.textContent = `${currentIndex + 1} / ${photos.length}`;
}

photos.forEach((photo, index) => {
  photo.addEventListener('click', () => {
    showPhoto(index);
    lightbox.showModal();
  });
});

lightbox.querySelector('.lightbox__close').addEventListener('click', () => lightbox.close());
lightbox.querySelector('.lightbox__prev').addEventListener('click', () => showPhoto(currentIndex - 1));
lightbox.querySelector('.lightbox__next').addEventListener('click', () => showPhoto(currentIndex + 1));
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') showPhoto(currentIndex - 1);
  if (event.key === 'ArrowRight') showPhoto(currentIndex + 1);
});
