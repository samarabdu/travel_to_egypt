let slideIndex = 0
const slides = document.querySelectorAll(".hero-slide")
const prevBtn = document.querySelector(".prev")
const nextBtn = document.querySelector(".next")

function showSlide(n) {
  slides.forEach((slide) => (slide.style.display = "none"))
  slides[n].style.display = "block"
}

function nextSlide() {
  slideIndex = (slideIndex + 1) % slides.length
  showSlide(slideIndex)
}

function prevSlideFunc() {
  slideIndex = (slideIndex - 1 + slides.length) % slides.length
  showSlide(slideIndex)
}

function autoSlide() {
  nextSlide()
  setTimeout(autoSlide, 4000)
}

// Keyboard navigation for slider
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") nextSlide()
  if (e.key === "ArrowLeft") prevSlideFunc()
})

// Slider button listeners
prevBtn.addEventListener("click", prevSlideFunc)
nextBtn.addEventListener("click", nextSlide)

// Initialize slider
showSlide(slideIndex)
autoSlide()

document.getElementById("menu-toggle").addEventListener("click", () => {
  document.getElementById("nav-menu").classList.toggle("show")
})
