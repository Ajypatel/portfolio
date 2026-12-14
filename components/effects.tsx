"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export function Effects({ children }: { children: ReactNode }) {
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let lenis: Lenis | undefined;
    let raf = 0;
    let magnetic: HTMLElement | null = null;
    let parallax: HTMLElement | null = null;
    let x = -100;
    let y = -100;
    let cx = -100;
    let cy = -100;
    let scale = 1;
    let seen = false;

    if (!reduce) {
      lenis = new Lenis({
        autoRaf: true,
        lerp: 0.085,
        anchors: { offset: -76 },
        stopInertiaOnNavigate: true,
      });
      document.documentElement.classList.add("has-lenis");
    }

    const el = cursor.current;
    if (fine && !reduce && el) {
      document.documentElement.classList.add("has-cursor");
      const loop = () => {
        cx += (x - cx) * 0.22;
        cy += (y - cy) * 0.22;
        el.style.transform = `translate3d(${cx}px, ${cy}px, 0) scale(${scale})`;
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (!seen && el) {
        seen = true;
        el.style.opacity = "1";
      }
      const target = event.target as HTMLElement | null;
      scale = target?.closest("a, button") ? 2.15 : 1;

      if (!fine || reduce) return;

      const nextMagnetic = target?.closest("[data-magnetic]") as HTMLElement | null;
      if (magnetic && magnetic !== nextMagnetic) magnetic.style.transform = "";
      magnetic = nextMagnetic;
      if (magnetic) {
        const rect = magnetic.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        magnetic.style.transform = `translate3d(${dx * 0.22}px, ${dy * 0.28}px, 0)`;
      }

      const card = target?.closest("[data-parallax-card]") as HTMLElement | null;
      const layer = card?.querySelector("[data-parallax]") as HTMLElement | null;
      if (parallax && parallax !== layer) parallax.style.transform = "";
      parallax = layer;
      if (card && layer) {
        const rect = card.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        layer.style.transform = `translate3d(${px * 18}px, ${py * 14}px, 0)`;
      }
    };

    const onOut = (event: PointerEvent) => {
      const related = event.relatedTarget as Node | null;
      if (magnetic && !magnetic.contains(related)) {
        magnetic.style.transform = "";
        magnetic = null;
      }
      if (parallax && !parallax.closest("[data-parallax-card]")?.contains(related)) {
        parallax.style.transform = "";
        parallax = null;
      }
    };

    window.addEventListener("pointermove", onMove);
    document.addEventListener("pointerout", onOut);

    return () => {
      cancelAnimationFrame(raf);
      lenis?.destroy();
      document.documentElement.classList.remove("has-lenis", "has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
    };
  }, []);

  return (
    <>
      <div ref={cursor} className="cursor" aria-hidden="true" />
      {children}
    </>
  );
}
