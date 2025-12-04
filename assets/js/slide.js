const slidesContainer = document.querySelector('.slides');
const slides = document.querySelectorAll('.slide');
const nextBtn = document.querySelector('.control.next');
const prevBtn = document.querySelector('.control.prev');

let currentIndex = 0;

const slideWidth = slides[0].offsetWidth + 30; // 30 = gap

function updateSlidePosition() {
  slidesContainer.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
}

nextBtn.addEventListener('click', () => {
  if (currentIndex < slides.length - 1) {
    currentIndex++;
    updateSlidePosition();
  }
});

prevBtn.addEventListener('click', () => {
  if (currentIndex > 0) {
    currentIndex--;
    updateSlidePosition();
  }
});
