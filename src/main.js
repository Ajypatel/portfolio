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

function markCurrent() {
  const probe = window.scrollY + 12;
  const atEnd =
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  let current = atEnd ? sections.at(-1) : null;
  if (!atEnd) {
    for (const section of sections) {
      const margin = parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
      if (section.offsetTop - margin <= probe) current = section;
    }
  }
  const id = current?.id;
  for (const link of links) {
    if (id && link.getAttribute("href") === `#${id}`) {
      link.setAttribute("aria-current", "true");
    } else {
      link.removeAttribute("aria-current");
    }
  }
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

if (sections.length > 0) {
  let frame = 0;
  markCurrent();
  document.addEventListener(
    "scroll",
    () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        markCurrent();
      });
    },
    { passive: true },
  );
  window.addEventListener("hashchange", markCurrent);
}
