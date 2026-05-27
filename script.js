const header = document.querySelector("[data-header]");
const progress = document.querySelector(".progress");
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");
const sections = [...document.querySelectorAll("main section[id], main[id]")];
const navLinks = [...document.querySelectorAll(".site-nav a")];

const setProgress = () => {
  const scrollTop = window.scrollY;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  const percentage = height > 0 ? (scrollTop / height) * 100 : 0;
  progress.style.width = `${percentage}%`;
  header.classList.toggle("scrolled", scrollTop > 20);
};

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

const sectionObserver = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) return;

    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${visible.target.id}`;
      link.classList.toggle("active", isActive);
    });
  },
  { rootMargin: "-30% 0px -60% 0px", threshold: [0.1, 0.4, 0.8] }
);

sections.forEach((section) => sectionObserver.observe(section));

navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

window.addEventListener("scroll", setProgress, { passive: true });
setProgress();
