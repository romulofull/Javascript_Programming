document.addEventListener("DOMContentLoaded", () => {
  const prevBtn = document.querySelector(".carousel-btn.prev");
  const nextBtn = document.querySelector(".carousel-btn.next");
  const content = document.querySelector(".carousel-content");
  const autoplayCheckbox = document.getElementById("autoplay");


  let cardWidth = document.querySelector(".card").offsetWidth;
  let scrollPosition = 0;
  let autoplayInterval;

 


  function moveCarousel(direction) {
    const maxScroll = content.scrollWidth - content.parentElement.clientWidth;

    scrollPosition += direction * cardWidth;

    if (scrollPosition < 0) {
      scrollPosition = maxScroll; 
    } else if (scrollPosition > maxScroll) {
      scrollPosition = 0; 
    }

    content.style.transform = `translateX(-${scrollPosition}px)`;
  }


  prevBtn.addEventListener("click", () => moveCarousel(-1));
  nextBtn.addEventListener("click", () => moveCarousel(1));


  function startAutoplay() {
    autoplayInterval = setInterval(() => moveCarousel(1), 2000);
  }

  function stopAutoplay() {
    clearInterval(autoplayInterval);
  }

  autoplayCheckbox.addEventListener("change", () => {
    if (autoplayCheckbox.checked) {
      startAutoplay();
    } else {
      stopAutoplay();
    }
  });



 
  if (autoplayCheckbox.checked) {
    startAutoplay();
  }
});
