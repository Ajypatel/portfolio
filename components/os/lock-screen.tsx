"use client";

import { AppIcon } from "@/components/os/app-icon";
import { StatusBar } from "@/components/os/chrome";
import { formatLockDate, formatTime, useNow } from "@/components/os/time";

export function LockScreen({
  onUnlock,
  onOpen,
}: {
  onUnlock: () => void;
  onOpen: (id: string, el: HTMLElement) => void;
}) {
  const now = useNow();
  return (
    <div className="lock">
      <StatusBar variant="lock" />
      <div className="lock-clock">
        <p className="lock-date">{formatLockDate(now)}</p>
        <p className="lock-time">
          <time dateTime={now ? now.toISOString() : undefined}>{formatTime(now)}</time>
        </p>
      </div>
      <div className="note-stack">
        <button type="button" className="note" onClick={(event) => onOpen("contact", event.currentTarget)}>
          <AppIcon id="contact" label="Contact" />
          <span>
            <strong>Open to work</strong>
            <em>Remote, from January 2027.</em>
          </span>
          <time>now</time>
        </button>
        <button type="button" className="note" onClick={(event) => onOpen("kamero-invites", event.currentTarget)}>
          <AppIcon id="kamero-invites" label="Kamero Invites" />
          <span>
            <strong>Kamero Invites</strong>
            <em className="live">Live on Google Play.</em>
          </span>
          <time>now</time>
        </button>
        <button type="button" className="note" onClick={(event) => onOpen("kamero", event.currentTarget)}>
          <AppIcon id="kamero" label="Kamero" />
          <span>
            <strong>70+ apps shipped</strong>
            <em>900K+ installs on Google Play and the App Store.</em>
          </span>
          <time>now</time>
        </button>
      </div>
      <a
        className="skip-work"
        href="#directory"
        onClick={(event) => {
          event.preventDefault();
          onUnlock();
        }}
      >
        Skip to work
      </a>
      <button type="button" className="unlock" onClick={onUnlock}>
        <span>Swipe up to unlock</span>
        <i className="home-bar" />
      </button>
    </div>
  );
}
