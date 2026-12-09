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
const indexNum = nav?.querySelector(".nav-index span");

function markLink(id) {
  let current = null;
  links.forEach((link, index) => {
    const on = id && link.getAttribute("href") === `#${id}`;
    if (on) {
      link.setAttribute("aria-current", "true");
      current = link;
      if (indexNum) indexNum.textContent = String(index + 1).padStart(2, "0");
    } else {
      link.removeAttribute("aria-current");
    }
  });
  return current;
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
    links.forEach((link, index) => {
      link.parentElement.classList.toggle("is-passed", progress >= (index + 0.5) / links.length);
    });
  };

  for (const link of links) {
    const node = link.parentElement.querySelector(".node");
    link.addEventListener("click", () => {
      if (!node || motion) return;
      node.classList.remove("is-snap");
      void node.offsetWidth;
      node.classList.add("is-snap");
      node.addEventListener("animationend", () => node.classList.remove("is-snap"), { once: true });
    });
  }

  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (fine && !motion) {
    nav.addEventListener("mousemove", (event) => {
      const link = event.target.closest("a");
      for (const other of links) {
        if (other !== link) {
          other.style.removeProperty("--mx");
          other.style.removeProperty("--my");
        }
      }
      if (!link || !nav.contains(link)) return;
      const rect = link.getBoundingClientRect();
      const x = Math.max(-3, Math.min(3, (event.clientX - (rect.left + rect.width / 2)) * 0.08));
      const y = Math.max(-2, Math.min(2, (event.clientY - (rect.top + rect.height / 2)) * 0.08));
      link.style.setProperty("--mx", `${x.toFixed(2)}px`);
      link.style.setProperty("--my", `${y.toFixed(2)}px`);
    });
    nav.addEventListener("mouseleave", () => {
      for (const link of links) {
        link.style.removeProperty("--mx");
        link.style.removeProperty("--my");
      }
    });
  }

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
