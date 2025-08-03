const typewriterText = "Hi, I'm Jatin. I build awesome websites.";
let index = 0;

function typeEffect() {
  const element = document.querySelector(".typewriter");
  if (index < typewriterText.length) {
    element.innerHTML += typewriterText.charAt(index);
    index++;
    setTimeout(typeEffect, 70);
  }
}
typeEffect();

// Scroll to top button
const scrollTopBtn = document.getElementById("scrollTopBtn");
window.onscroll = function () {
  scrollTopBtn.style.display = window.scrollY > 300 ? "block" : "none";
};
scrollTopBtn.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });

// Theme toggle
const toggle = document.getElementById("theme-toggle");
toggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  toggle.textContent = document.body.classList.contains("light-mode") ? "🌞" : "🌗";
});

// Mobile menu toggle
const menuBtn = document.getElementById("menu-toggle");
menuBtn.onclick = () => {
  const sidebar = document.getElementById("sidebar");
  sidebar.style.display = sidebar.style.display === "block" ? "none" : "block";
};
