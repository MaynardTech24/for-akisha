const gallery = document.getElementById('galleryGrid');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
const music = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
const musicLabel = document.getElementById('musicLabel');

const photos = Array.from({ length: 43 }, (_, i) => `akipic${i + 1}.jpg`);
let currentPhoto = 0;

// Create all 43 photo cards. Files should be beside index.html.
photos.forEach((file, index) => {
  const button = document.createElement('button');
  button.className = 'photo-card';
  button.type = 'button';
  button.setAttribute('aria-label', `View Akisha photo ${index + 1}`);
  const img = document.createElement('img');
  img.src = file;
  img.alt = `Akisha photo ${index + 1}`;
  img.loading = 'lazy';
  img.onerror = () => {
    // If your pictures are PNG files, change the filename extension in this project to .png.
    img.style.opacity = '.25';
    img.alt = `Missing image: ${file}`;
  };
  const caption = document.createElement('span');
  caption.textContent = `little moment no. ${String(index + 1).padStart(2, '0')} ♡`;
  button.append(img, caption);
  button.addEventListener('click', () => openPhoto(index));
  gallery.appendChild(button);
});

function openPhoto(index) {
  currentPhoto = (index + photos.length) % photos.length;
  lightboxImage.src = photos[currentPhoto];
  lightboxCaption.textContent = `A little moment with Akisha · ${currentPhoto + 1} / ${photos.length}`;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
}
function closePhoto() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
}
document.getElementById('lightboxClose').addEventListener('click', closePhoto);
document.getElementById('prevPhoto').addEventListener('click', () => openPhoto(currentPhoto - 1));
document.getElementById('nextPhoto').addEventListener('click', () => openPhoto(currentPhoto + 1));
lightbox.addEventListener('click', e => { if (e.target === lightbox) closePhoto(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closePhoto();
  if (lightbox.classList.contains('open') && e.key === 'ArrowLeft') openPhoto(currentPhoto - 1);
  if (lightbox.classList.contains('open') && e.key === 'ArrowRight') openPhoto(currentPhoto + 1);
});

async function startMusic() {
  try {
    await music.play();
    musicToggle.classList.add('playing');
    musicLabel.textContent = 'Music is playing';
  } catch (error) {
    musicLabel.textContent = 'Tap to play our song';
    musicToggle.classList.remove('playing');
  }
}
musicToggle.addEventListener('click', async () => {
  if (music.paused) {
    await startMusic();
  } else {
    music.pause();
    musicToggle.classList.remove('playing');
    musicLabel.textContent = 'Play our song';
  }
});

// Try autoplay when the page opens; browsers may require a user tap first.
window.addEventListener('load', startMusic);
