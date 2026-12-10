const themeToggle = document.querySelector("#themeToggle");
const projectToggle = document.querySelector("#projectToggle");
const projectDetails = document.querySelector("#projectDetails");
const year = document.querySelector("#year");

document.body.classList.add("js-enabled");
year.textContent = new Date().getFullYear();

try {
  if (localStorage.getItem("bhagyashri-portfolio-theme") === "dark") {
    document.body.dataset.theme = "dark";
    themeToggle.setAttribute("aria-pressed", "true");
    themeToggle.setAttribute("aria-label", "Switch to light theme");
    themeToggle.querySelector(".theme-icon").textContent = "☀";
  }
} catch {
  // The default pastel theme still works when browser storage is unavailable.
}

themeToggle.addEventListener("click", () => {
  const dark = document.body.dataset.theme !== "dark";
  if (dark) document.body.dataset.theme = "dark";
  else delete document.body.dataset.theme;
  themeToggle.setAttribute("aria-pressed", String(dark));
  themeToggle.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  themeToggle.querySelector(".theme-icon").textContent = dark ? "☀" : "☾";
  try {
    localStorage.setItem("bhagyashri-portfolio-theme", dark ? "dark" : "light");
  } catch {
    // Theme switching remains available for this page view.
  }
});

projectToggle.addEventListener("click", () => {
  const expanded = projectToggle.getAttribute("aria-expanded") === "true";
  projectToggle.setAttribute("aria-expanded", String(!expanded));
  projectDetails.hidden = expanded;
  projectToggle.firstChild.textContent = expanded ? "Show project details " : "Hide project details ";
});

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll("[data-reveal]").forEach((item) => revealObserver.observe(item));
} else {
  document.querySelectorAll("[data-reveal]").forEach((item) => item.classList.add("is-visible"));
}
