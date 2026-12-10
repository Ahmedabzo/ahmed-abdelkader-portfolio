const totalPages = 65;
const slideImage = document.querySelector("#full-slide-image");
const slideCount = document.querySelector("#full-slide-count");
const scrubber = document.querySelector("#portfolio-scrubber");
const previousButton = document.querySelector("#portfolio-prev");
const nextButton = document.querySelector("#portfolio-next");
const pad = (number) => String(number).padStart(2, "0");
const pageImageSource = (page) => page === 23 ? "assets/pages/page-23-replacement.jpg" : `assets/pages/page-${pad(page)}.jpg`;
let currentPage = 1;

function preloadPage(page) {
  const image = new Image();
  image.src = pageImageSource(page);
}

function showPage(page) {
  currentPage = ((page - 1 + totalPages) % totalPages) + 1;
  slideImage.alt = `Portfolio page ${currentPage} of ${totalPages}`;
  slideCount.textContent = `${pad(currentPage)} / ${pad(totalPages)}`;
  scrubber.value = currentPage;
  slideImage.classList.add("is-changing");
  slideImage.onload = () => slideImage.classList.remove("is-changing");
  slideImage.src = pageImageSource(currentPage);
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
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (cursorGlow && finePointer && !reducedMotion) {
  const interactiveSelector = "a, button, [role='button'], input, select, textarea";
  let pointerX = 0;
  let pointerY = 0;
  let cursorX = 0;
  let cursorY = 0;
  let pointerFrame = 0;
  let clickTimer = 0;
  let hasPointerPosition = false;
  const moveRing = () => {
    const deltaX = pointerX - cursorX;
    const deltaY = pointerY - cursorY;
    cursorX += deltaX * .18;
    cursorY += deltaY * .18;
    cursorGlow.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
    cursorGlow.classList.add("is-active");
    if (Math.abs(deltaX) > .25 || Math.abs(deltaY) > .25) pointerFrame = requestAnimationFrame(moveRing);
    else {
      cursorX = pointerX;
      cursorY = pointerY;
      cursorGlow.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
      pointerFrame = 0;
    }
  };
  window.addEventListener("pointermove", (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (!hasPointerPosition) {
      cursorX = pointerX;
      cursorY = pointerY;
      hasPointerPosition = true;
    }
    const overControl = event.target instanceof Element && event.target.closest(interactiveSelector);
    cursorGlow.classList.toggle("is-over-control", Boolean(overControl));
    if (!pointerFrame) pointerFrame = requestAnimationFrame(moveRing);
  }, { passive: true });
  window.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || !(event.target instanceof Element) || !event.target.closest(interactiveSelector)) return;
    cursorGlow.classList.remove("is-clicking");
    void cursorGlow.offsetWidth;
    cursorGlow.classList.add("is-clicking");
    window.clearTimeout(clickTimer);
    clickTimer = window.setTimeout(() => cursorGlow.classList.remove("is-clicking"), 780);
  });
  document.documentElement.addEventListener("pointerleave", () => cursorGlow.classList.remove("is-active", "is-over-control", "is-clicking"));
}
