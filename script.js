// ===== Mobile menu toggle =====
const menuBtn = document.getElementById("menuBtn");
const nav = document.querySelector(".nav");
if (menuBtn) {
  menuBtn.addEventListener("click", () => nav.classList.toggle("open"));
}
// Close menu when a link is clicked
document.querySelectorAll(".nav a").forEach(a => {
  a.addEventListener("click", () => nav.classList.remove("open"));
});

// ===== Scroll reveal animation =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      // Animate skill bars when revealed
      const fill = entry.target.querySelector(".fill");
      if (fill && fill.dataset.width) {
        fill.style.width = fill.dataset.width + "%";
      }
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// ===== Header shadow on scroll =====
const header = document.querySelector(".header");
window.addEventListener("scroll", () => {
  if (window.scrollY > 30) {
    header.style.boxShadow = "0 4px 20px rgba(0,0,0,0.4)";
  } else {
    header.style.boxShadow = "none";
  }
});

// ===== Typed effect on hero subtitle =====
const words = ["Web Designer", "AI Enthusiast", "UI Developer"];
const target = document.querySelector(".hero h2 span");
let wi = 0, ci = 0, deleting = false;

function type() {
  if (!target) return;
  const word = words[wi];
  if (deleting) {
    target.textContent = word.substring(0, ci--);
    if (ci < 0) { deleting = false; wi = (wi + 1) % words.length; setTimeout(type, 300); return; }
  } else {
    target.textContent = word.substring(0, ci++);
    if (ci > word.length) { deleting = true; setTimeout(type, 1500); return; }
  }
  setTimeout(type, deleting ? 50 : 100);
}
type();

console.log("✨ Portfolio loaded — Hi, I am Dhruv!");
