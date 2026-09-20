const navLinks = document.getElementById("navLinks");
const menuToggle = document.getElementById("menuToggle");
const themeToggle = document.getElementById("themeToggle");

menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "light") document.documentElement.dataset.theme = "light";

function updateThemeIcon() {
  themeToggle.textContent = document.documentElement.dataset.theme === "light" ? "☀" : "☾";
}
updateThemeIcon();

themeToggle.addEventListener("click", () => {
  if (document.documentElement.dataset.theme === "light") {
    delete document.documentElement.dataset.theme;
    localStorage.setItem("portfolio-theme", "dark");
  } else {
    document.documentElement.dataset.theme = "light";
    localStorage.setItem("portfolio-theme", "light");
  }
  updateThemeIcon();
});

document.getElementById("year").textContent = new Date().getFullYear();

const observer = new IntersectionObserver(
  entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  }),
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
