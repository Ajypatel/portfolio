"use client";

export function HomeButton() {
  return (
    <p className="dir-back">
      <button type="button" onClick={() => window.dispatchEvent(new Event("ap-home"))}>
        Home screen
      </button>
    </p>
  );
}
