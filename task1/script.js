// Sample image data with placeholder images
const images = [
  { id: 1, src: "https://picsum.photos/400/300?random=1", title: "Mountain Sunset", category: "nature" },
  { id: 2, src: "https://picsum.photos/400/300?random=2", title: "Modern Building", category: "architecture" },
  { id: 3, src: "https://picsum.photos/400/300?random=3", title: "Forest Path", category: "nature" },
  { id: 4, src: "https://picsum.photos/400/300?random=4", title: "City Skyline", category: "architecture" },
  { id: 5, src: "https://picsum.photos/400/300?random=5", title: "Portrait Study", category: "portrait" },
  { id: 6, src: "https://picsum.photos/400/300?random=6", title: "Ocean View", category: "landscape" },
  { id: 7, src: "https://picsum.photos/400/300?random=7", title: "Garden Flowers", category: "nature" },
  { id: 8, src: "https://picsum.photos/400/300?random=8", title: "Urban Architecture", category: "architecture" },
  { id: 9, src: "https://picsum.photos/400/300?random=9", title: "Desert Landscape", category: "landscape" },
  { id: 10, src: "https://picsum.photos/400/300?random=10", title: "Creative Portrait", category: "portrait" },
  { id: 11, src: "https://picsum.photos/400/300?random=11", title: "Autumn Forest", category: "nature" },
  { id: 12, src: "https://picsum.photos/400/300?random=12", title: "Mountain Range", category: "landscape" }
];

let currentImageIndex = 0;
let filteredImages = [...images];

// DOM elements
const gallery = document.getElementById('gallery');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxCategory = document.getElementById('lightbox-category');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const closeBtn = document.getElementById('close-btn');
const filterBtns = document.querySelectorAll('.filter-btn');

/** Initialize the image gallery */
function initGallery() {
  renderGallery();
  attachEventListeners();
}

/** Render gallery items */
function renderGallery() {
  gallery.innerHTML = '';
  filteredImages.forEach((image, index) => {
    const galleryItem = createGalleryItem(image, index);
    gallery.appendChild(galleryItem);
  });
}

/** Create gallery item */
function createGalleryItem(image, index) {
  const galleryItem = document.createElement('div');
  galleryItem.className = 'gallery-item';
  galleryItem.innerHTML = `
    <img src="${image.src}" alt="${image.title}" loading="lazy">
    <div class="image-overlay">
      <div class="image-title">${image.title}</div>
      <div class="image-category">${image.category}</div>
    </div>
  `;
  galleryItem.addEventListener('click', () => openLightbox(index));
  return galleryItem;
}

/** Open Lightbox */
function openLightbox(index) {
  currentImageIndex = index;
  updateLightbox();
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

/** Close Lightbox */
function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = 'auto';
}

/** Update Lightbox */
function updateLightbox() {
  const image = filteredImages[currentImageIndex];
  lightboxImg.src = image.src;
  lightboxImg.alt = image.title;
  lightboxTitle.textContent = image.title;
  lightboxCategory.textContent = image.category;
}

/** Navigate */
function navigatePrevious() {
  currentImageIndex = (currentImageIndex - 1 + filteredImages.length) % filteredImages.length;
  updateLightbox();
}
function navigateNext() {
  currentImageIndex = (currentImageIndex + 1) % filteredImages.length;
  updateLightbox();
}

/** Filter images */
function filterImages(category) {
  filteredImages = category === 'all' ? [...images] : images.filter(img => img.category === category);
  renderGallery();
  smoothScrollToGallery();
}

/** Filter button click */
function handleFilterClick(clickedBtn) {
  filterBtns.forEach(btn => btn.classList.remove('active'));
  clickedBtn.classList.add('active');
  filterImages(clickedBtn.dataset.filter);
}

/** Keyboard navigation */
function handleKeyboardNavigation(e) {
  if (!lightbox.classList.contains('active')) return;
  switch (e.key) {
    case 'Escape': closeLightbox(); break;
    case 'ArrowLeft': navigatePrevious(); break;
    case 'ArrowRight': navigateNext(); break;
  }
}

/** Touch/Swipe Navigation */
function setupTouchNavigation() {
  let startX = 0, endX = 0;
  const swipeThreshold = 50;

  lightbox.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
  });

  lightbox.addEventListener('touchend', (e) => {
    endX = e.changedTouches[0].clientX;
    const diff = startX - endX;
    if (Math.abs(diff) > swipeThreshold) {
      diff > 0 ? navigateNext() : navigatePrevious();
    }
  });
}

/** Attach events */
function attachEventListeners() {
  closeBtn.addEventListener('click', closeLightbox);
  prevBtn.addEventListener('click', navigatePrevious);
  nextBtn.addEventListener('click', navigateNext);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', handleKeyboardNavigation);
  filterBtns.forEach(btn => btn.addEventListener('click', () => handleFilterClick(btn)));
  setupTouchNavigation();
}

/** Preload images */
function preloadImages(imageArray) {
  imageArray.forEach(image => {
    const img = new Image();
    img.src = image.src;
  });
}

/** Smooth scroll */
function smoothScrollToGallery() {
  gallery.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  initGallery();
  preloadImages(images);
});

// Expose API
window.GalleryAPI = {
  openLightbox,
  closeLightbox,
  navigateNext,
  navigatePrevious,
  filterImages,
  getCurrentImage: () => filteredImages[currentImageIndex]
};
