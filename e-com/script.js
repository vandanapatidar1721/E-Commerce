const list = document.querySelector(".navlist");
const hamburger = document.querySelector(".hamburger");
const icon = hamburger.querySelector("i");

hamburger.addEventListener("click", () => {
  icon.classList.toggle("fa-bars");
  icon.classList.toggle("fa-x");
  list.classList.toggle("navlist-active");
});
