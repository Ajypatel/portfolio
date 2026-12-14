import type { Shot as ShotData } from "@/lib/content";
import { Shot } from "@/components/shot";

export type StageKind = "wide" | "stack" | "banner";

export function ScreenStage({
  shots,
  kind,
  priority = false,
  decorative = false,
}: {
  shots: ShotData[];
  kind: StageKind;
  priority?: boolean;
  decorative?: boolean;
}) {
  return (
    <div className={`stage stage-${kind}`} aria-hidden={decorative ? true : undefined}>
      {shots.map((shot, index) => (
        <Shot
          key={shot.src}
          shot={decorative ? { ...shot, alt: "" } : shot}
          sizes={
            kind === "banner" && index === 0
              ? "(min-width: 1024px) 720px, 92vw"
              : "(min-width: 1024px) 260px, 46vw"
          }
          priority={priority && index === 0}
          className={`pane pane-${index + 1}`}
        />
      ))}
    </div>
  );
}
