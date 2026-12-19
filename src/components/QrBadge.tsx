import { useEffect, useState } from "react";
import QRCode from "qrcode";

interface QrBadgeProps {
  url: string;
  label: string;
  size?: number;
}

export function QrBadge({ url, label, size = 84 }: QrBadgeProps) {
  const [svgMarkup, setSvgMarkup] = useState<string>("");

  useEffect(() => {
    let active = true;
    QRCode.toString(url, {
      type: "svg",
      margin: 1,
      width: size,
      color: {
        dark: "#141413",
        light: "#ffffff",
      },
    })
      .then((svg) => {
        if (active) setSvgMarkup(svg);
      })
      .catch(() => {
        if (active) setSvgMarkup("");
      });
    return () => {
      active = false;
    };
  }, [url, size]);

  if (!svgMarkup) return null;

  return (
    <div className="inline-flex max-w-full items-center gap-3 rounded-xl border border-[var(--line)] bg-[var(--surface-raised)] p-2.5 pr-4">
      <div
        className="shrink-0 overflow-hidden rounded-lg bg-white p-1 shadow-xs [&>svg]:block [&>svg]:h-full [&>svg]:w-full"
        style={{ width: size + 8, height: size + 8 }}
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: svgMarkup }}
      />
      <div className="min-w-0">
        <p className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--muted)]">
          Quick Scan
        </p>
        <p className="text-xs font-medium text-[var(--ink)] leading-snug">{label}</p>
        <p className="truncate text-[11px] text-[var(--muted)] max-w-[13rem]">
          {url.replace(/^https?:\/\//, "").split("?")[0]}
        </p>
      </div>
    </div>
  );
}
