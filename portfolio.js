const totalPages = 65;
const slideImage = document.querySelector("#full-slide-image");
const slideCount = document.querySelector("#full-slide-count");
const scrubber = document.querySelector("#portfolio-scrubber");
const previousButton = document.querySelector("#portfolio-prev");
const nextButton = document.querySelector("#portfolio-next");
const pad = (number) => String(number).padStart(2, "0");
let currentPage = 1;

function preloadPage(page) {
  const image = new Image();
  image.src = `assets/pages/page-${pad(page)}.jpg`;
}

function showPage(page) {
  currentPage = ((page - 1 + totalPages) % totalPages) + 1;
  slideImage.alt = `Portfolio page ${currentPage} of ${totalPages}`;
  slideCount.textContent = `${pad(currentPage)} / ${pad(totalPages)}`;
  scrubber.value = currentPage;
  slideImage.classList.add("is-changing");
  slideImage.onload = () => slideImage.classList.remove("is-changing");
  slideImage.src = `assets/pages/page-${pad(currentPage)}.jpg`;
  preloadPage((currentPage % totalPages) + 1);
  preloadPage(((currentPage - 2 + totalPages) % totalPages) + 1);
}

previousButton.addEventListener("click", () => showPage(currentPage - 1));
nextButton.addEventListener("click", () => showPage(currentPage + 1));
scrubber.addEventListener("input", () => showPage(Number(scrubber.value)));
document.addEventListener("keydown", (event) => {
  if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return;
  if (event.key === "ArrowLeft") showPage(currentPage - 1);
  if (event.key === "ArrowRight") showPage(currentPage + 1);
});

let touchStartX = 0;
slideImage.addEventListener("touchstart", (event) => { touchStartX = event.changedTouches[0].clientX; }, { passive: true });
slideImage.addEventListener("touchend", (event) => {
  const distance = event.changedTouches[0].clientX - touchStartX;
  if (Math.abs(distance) > 55) showPage(currentPage + (distance < 0 ? 1 : -1));
}, { passive: true });

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  primaryNav.classList.toggle("is-open", open);
});
primaryNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  menuToggle.setAttribute("aria-expanded", "false");
  primaryNav.classList.remove("is-open");
}));

const cursorGlow = document.querySelector(".cursor-glow");
if (!matchMedia("(pointer: coarse)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  window.addEventListener("pointermove", (event) => {
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
    cursorGlow.classList.add("is-active");
  }, { passive: true });
  document.addEventListener("pointerleave", () => cursorGlow.classList.remove("is-active"));
}
