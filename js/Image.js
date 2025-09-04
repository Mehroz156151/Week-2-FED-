const cards = document.querySelectorAll('.image img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.querySelector('.lightbox-img');
const closeBtn = document.querySelector('.close');
const filterBtns = document.querySelectorAll('.filters button');

let currentIndex = 0;

// Lightbox
cards.forEach((img, index) => {
  img.addEventListener('click', () => {
    lightbox.classList.add('show');
    lightboxImg.src = img.src;
    currentIndex = index;
  });
});

closeBtn.addEventListener('click', () => {
  lightbox.classList.remove('show');
});

// Filter logic — keep layout intact
filterBtns.forEach(button => {
  button.addEventListener('click', () => {
    filterBtns.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    const filter = button.getAttribute('data-filter');
    const allElements = document.querySelectorAll('h2, .gallery, .detail');

    let currentCategory = '';

    allElements.forEach(el => {
      if (el.tagName === 'H2') {
        const text = el.textContent.toLowerCase();
        if (text.includes('animal')) currentCategory = 'animals';
        else if (text.includes('bird')) currentCategory = 'birds';
        else if (text.includes('fish')) currentCategory = 'fish';

        el.style.display = (filter === 'all' || filter === currentCategory) ? 'block' : 'none';
      } else {
        el.style.display = (filter === 'all' || filter === currentCategory) ? 'grid' : 'none';
        // Restore grid layout for gallery
        if (el.classList.contains('gallery') && (filter === 'all' || filter === currentCategory)) {
          el.style.display = 'grid';
        }
      }
    });
  });
});
