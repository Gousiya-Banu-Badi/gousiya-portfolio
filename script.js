const toggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "×" : "☰";
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.textContent = "☰";
  }));
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Accessible project detail expanders.
document.querySelectorAll(".project-more").forEach(button => {
  button.addEventListener("click", () => {
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    const expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!expanded));
    panel.hidden = expanded;
    button.querySelector("span").textContent = expanded ? "↗" : "↘";
  });
});

// Optional dark mode; preference stays in this browser only.
const themeButton = document.getElementById("themeToggle");
if (themeButton) {
  const savedTheme = localStorage.getItem("gousiya-portfolio-theme");
  if (savedTheme === "dark") document.body.classList.add("dark");
  themeButton.addEventListener("click", () => {
    const dark = document.body.classList.toggle("dark");
    localStorage.setItem("gousiya-portfolio-theme", dark ? "dark" : "light");
    themeButton.setAttribute("aria-pressed", String(dark));
    themeButton.textContent = dark ? "☀" : "◐";
  });
}

// Reveal sections as they enter the viewport.
const revealTargets = document.querySelectorAll(".section-heading, .about-main, .about-note, .skill-card, .experience-card, .project-card, .education-item");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(el => {
    el.setAttribute("data-reveal", "");
    observer.observe(el);
  });
} else {
  revealTargets.forEach(el => el.classList.add("is-visible"));
}

// Reading progress indicator.
const progress = document.getElementById("scrollProgress");
function updateProgress() {
  if (!progress) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
}
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();
