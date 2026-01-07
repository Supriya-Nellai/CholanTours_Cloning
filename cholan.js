/*sliding up transition*/
const slides = document.querySelector(".slides");
const totalSlides = slides.children.length;
let index = 0;
function showSlide(i) {
  const slideHeight = document.querySelector(".slider").clientHeight;
  index = (i + totalSlides) % totalSlides;
  slides.style.transform = `translateY(${-index * slideHeight}px)`;
}
function nextSlide() {
  showSlide(index + 1);
}
setInterval(nextSlide, 6000);

/*logo slider*/
const track = document.getElementById("logoTrack");
const slide = document.querySelectorAll(".logo-slide");
const slideWidth = slide[0].offsetWidth;
let val = 0;
function moveSlider() {
  val++;
  if (val > slide.length - 4) {
    val = 0;
  }
  track.style.transform = `translateX(${-val * slideWidth}px)`;
}
setInterval(moveSlider, 6000);
