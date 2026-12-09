/* =========================================================
   Mini project page — screenshot lightbox
   Click a slide thumbnail to open it full size in a <dialog>.
   Keyboard: ← and → change slide, Esc closes.
   ========================================================= */

const thumbs = document.querySelectorAll(".mp-thumb");
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lb-img");
const lbCaption = document.getElementById("lb-caption");
let currentIndex = 0;

function showSlide(index) {
  // wrap around: after the last slide comes the first one
  currentIndex = (index + thumbs.length) % thumbs.length;

  const img = thumbs[currentIndex].querySelector("img");
  lbImg.src = img.src;
  lbImg.alt = img.alt;
  lbCaption.textContent = "Slide " + (currentIndex + 1) + " of " + thumbs.length + " — " + img.alt.replace(/^Slide \d+: /, "");
}

thumbs.forEach(function (thumb) {
  thumb.addEventListener("click", function () {
    showSlide(Number(thumb.dataset.index));
    lightbox.showModal();
  });
});

document.getElementById("lb-prev").addEventListener("click", function () {
  showSlide(currentIndex - 1);
});

document.getElementById("lb-next").addEventListener("click", function () {
  showSlide(currentIndex + 1);
});

document.getElementById("lb-close").addEventListener("click", function () {
  lightbox.close();
});

// clicking the dark backdrop (outside the picture) closes the viewer
lightbox.addEventListener("click", function (event) {
  if (event.target === lightbox) {
    lightbox.close();
  }
});

document.addEventListener("keydown", function (event) {
  if (!lightbox.open) return;
  if (event.key === "ArrowLeft") showSlide(currentIndex - 1);
  if (event.key === "ArrowRight") showSlide(currentIndex + 1);
});
