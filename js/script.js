let slideIndex = 0;
const slides = document.querySelectorAll(".slides");

function mostrarSlide(n) {
  slides.forEach(slide => slide.classList.remove("ativo"));
  slides[n].classList.add("ativo");
}

document.querySelector(".next").addEventListener("click", () => {
  slideIndex = (slideIndex + 1) % slides.length;
  mostrarSlide(slideIndex);
});

document.querySelector(".prev").addEventListener("click", () => {
  slideIndex = (slideIndex - 1 + slides.length) % slides.length;
  mostrarSlide(slideIndex);
});

// troca automática a cada 5 segundos
/*setInterval(() => {
  slideIndex = (slideIndex + 1) % slides.length;
  mostrarSlide(slideIndex);
}, 5000);
*/
