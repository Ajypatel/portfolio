"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export function Effects({ children }: { children: ReactNode }) {
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    let lenis: Lenis | undefined;
    let raf = 0;
    let x = 0;
    let y = 0;
    let cx = 0;
    let cy = 0;
    let scale = 1;
    let seen = false;

    if (!reduce && !coarse) {
      lenis = new Lenis({
        autoRaf: true,
        lerp: 0.1,
        anchors: { offset: -80 },
        stopInertiaOnNavigate: true,
      });
      document.documentElement.classList.add("has-lenis");
    }

    const el = cursor.current;
    if (fine && !reduce && el) {
      const loop = () => {
        cx += (x - cx) * 0.16;
        cy += (y - cy) * 0.16;
        el.style.transform = `translate3d(${cx}px, ${cy}px, 0) scale(${scale})`;
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (!seen && el && fine && !reduce) {
        seen = true;
        el.style.opacity = "1";
      }
      const target = event.target as HTMLElement | null;
      scale = target?.closest("a, button") ? 1.45 : 1;
    };

    window.addEventListener("pointermove", onMove);

    return () => {
      cancelAnimationFrame(raf);
      lenis?.destroy();
      document.documentElement.classList.remove("has-lenis");
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <>
      <div ref={cursor} className="cursor" aria-hidden="true" />
      {children}
    </>
  );
}
