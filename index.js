const slider = document.getElementById("slider");
let index = 0;
const slides = decodeURIComponent.querySelectorAll(".slide");
const totalSlides = slides.length;

function showSlide(i) {
    slider.style.transform = 'translateX(-${i * 100}%)';
}
function autoSlide() {
    index = (index + 1) % totalSlides;
    showSlide(index);
}
setInterval(autoSlide, 6000);

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Merci pour votre message ! Nous vous répondrons bientôt.");
  this.reset();
});