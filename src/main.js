import "@fontsource/fraunces/latin-500.css";
import "@fontsource/fraunces/latin-600.css";
import "@fontsource/fraunces/latin-600-italic.css";
import "@fontsource/outfit/latin-400.css";
import "@fontsource/outfit/latin-500.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "./styles.css";

const links = [...document.querySelectorAll("nav a[href^='#']")];
const sections = links
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const nav = document.querySelector("nav");
const list = nav?.querySelector("ol");

function markLink(id) {
  let current = null;
  for (const link of links) {
    const on = id && link.getAttribute("href") === `#${id}`;
    if (on) {
      link.setAttribute("aria-current", "true");
      current = link;
    } else {
      link.removeAttribute("aria-current");
    }
  }
  if (current && list) {
    list.style.setProperty("--spy-y", `${current.offsetTop}px`);
    list.style.setProperty("--spy-h", `${current.offsetHeight}px`);
  }
}

function sectionInView() {
  const atEnd =
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8;
  if (atEnd) return sections.at(-1);
  const bandTop = window.innerHeight * 0.2;
  let best = null;
  let bestTop = Infinity;
  for (const section of sections) {
    const rect = section.getBoundingClientRect();
    const visible = rect.bottom > bandTop && rect.top < window.innerHeight * 0.72;
    if (!visible) continue;
    if (rect.top < bestTop) {
      bestTop = rect.top;
      best = section;
    }
  }
  if (best) return best;
  const probe = window.scrollY + bandTop;
  let fallback = sections[0];
  for (const section of sections) {
    if (section.offsetTop <= probe) fallback = section;
  }
  return fallback;
}

const motion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

for (const reel of document.querySelectorAll(".reel")) {
  const track = reel.querySelector(".reel-track");
  const step = () => {
    const image = track.querySelector("img");
    if (!image) return 200;
    return image.getBoundingClientRect().width + 10;
  };
  const move = (direction) => {
    track.scrollBy({ left: direction * step(), behavior: motion ? "auto" : "smooth" });
  };
  reel.querySelector(".prev").addEventListener("click", () => move(-1));
  reel.querySelector(".next").addEventListener("click", () => move(1));
  track.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      move(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      move(-1);
    }
  });
}

if (sections.length > 0 && nav) {
  const apply = () => {
    const current = sectionInView();
    if (current) markLink(current.id);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    nav.style.setProperty("--read", `${progress}`);
  };

  const observer = new IntersectionObserver(apply, {
    rootMargin: "-18% 0px -45% 0px",
    threshold: [0, 0.2, 0.45, 0.7, 1],
  });
  for (const section of sections) observer.observe(section);

  apply();
  window.addEventListener("hashchange", apply);
  window.addEventListener("resize", apply, { passive: true });
  document.addEventListener("scroll", apply, { passive: true });
}
