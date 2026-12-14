"use client";

import { useEffect, useRef, useState } from "react";
import { AppView } from "@/components/os/app-view";
import { Wallpaper } from "@/components/os/chrome";
import { HomeScreen } from "@/components/os/home-screen";
import { LockScreen } from "@/components/os/lock-screen";
import { site } from "@/lib/content";

export function Shell({ startApp }: { startApp?: string }) {
  const [mode, setMode] = useState<"lock" | "home">(startApp ? "home" : "lock");
  const [appId, setAppId] = useState<string | null>(startApp ?? null);
  const [closing, setClosing] = useState(false);
  const [origin, setOrigin] = useState("50% 46%");
  const [page, setPage] = useState(0);
  const screenRef = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  function unlock() {
    setMode("home");
    window.setTimeout(() => document.getElementById("first-app")?.focus(), 40);
  }

  function openApp(id: string, el?: HTMLElement | null) {
    const screen = screenRef.current?.getBoundingClientRect();
    if (el && screen) {
      const rect = el.getBoundingClientRect();
      setOrigin(`${rect.left + rect.width / 2 - screen.left}px ${rect.top + rect.height / 2 - screen.top}px`);
      opener.current = el;
    }
    setMode("home");
    setClosing(false);
    setAppId(id);
  }

  function requestClose() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setAppId(null);
      opener.current?.focus();
      return;
    }
    setClosing(true);
  }

  useEffect(() => {
    const lockOn = mode === "lock" && !appId;
    if (!lockOn) return;
    let y0 = 0;
    const wheel = (event: WheelEvent) => {
      if (event.deltaY > 12) unlock();
    };
    const start = (event: TouchEvent) => {
      y0 = event.touches[0]?.clientY ?? 0;
    };
    const end = (event: TouchEvent) => {
      const y1 = event.changedTouches[0]?.clientY ?? y0;
      if (y0 - y1 > 36) unlock();
    };
    window.addEventListener("wheel", wheel, { passive: true });
    window.addEventListener("touchstart", start, { passive: true });
    window.addEventListener("touchend", end, { passive: true });
    return () => {
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("touchstart", start);
      window.removeEventListener("touchend", end);
    };
  }, [mode, appId]);

  useEffect(() => {
    if (!appId) return;
    let x0 = 0;
    let y0 = 0;
    const start = (event: TouchEvent) => {
      x0 = event.touches[0]?.clientX ?? 0;
      y0 = event.touches[0]?.clientY ?? 0;
    };
    const end = (event: TouchEvent) => {
      const x1 = event.changedTouches[0]?.clientX ?? x0;
      const y1 = event.changedTouches[0]?.clientY ?? y0;
      if (x0 < 36 && x1 - x0 > 72 && Math.abs(y1 - y0) < 90) requestClose();
    };
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") requestClose();
    };
    window.addEventListener("touchstart", start, { passive: true });
    window.addEventListener("touchend", end, { passive: true });
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("touchstart", start);
      window.removeEventListener("touchend", end);
      window.removeEventListener("keydown", key);
    };
  }, [appId]);

  const lockOn = mode === "lock" && !appId;

  return (
    <div className="desk">
      <h1 className="sr-only">
        {site.name}, {site.title}
      </h1>
      <div className="ipad">
        <div className="screen" ref={screenRef}>
          <Wallpaper />
          <span className="island" aria-hidden="true" />
          <div className={lockOn ? "layer" : "layer is-gone"} inert={lockOn ? undefined : true}>
            <LockScreen onUnlock={unlock} onOpen={openApp} />
          </div>
          <div className={lockOn ? "layer is-gone" : "layer"} inert={!lockOn && !appId ? undefined : true}>
            <HomeScreen
              page={page}
              setPage={setPage}
              onOpen={openApp}
            />
          </div>
          {appId ? (
            <div
              className={closing ? "app-view is-closing" : "app-view"}
              style={{ transformOrigin: origin }}
              onAnimationEnd={() => {
                if (!closing) return;
                setClosing(false);
                setAppId(null);
                opener.current?.focus();
              }}
            >
              <AppView id={appId} onClose={requestClose} onOpen={openApp} />
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
