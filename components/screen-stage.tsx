import type { Shot as ShotData } from "@/lib/content";
import type { StageKind } from "@/lib/stage";
import { Shot } from "@/components/shot";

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
  const windowShot = kind === "desk" ? shots[0] : null;
  const phones = kind === "desk" ? shots.slice(1) : shots;
  return (
    <div className={`stage stage-${kind}`} aria-hidden={decorative ? true : undefined}>
      {windowShot ? (
        <div className="window">
          <div className="window-bar" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <Shot
            shot={decorative ? { ...windowShot, alt: "" } : windowShot}
            sizes="(min-width: 1024px) 420px, 70vw"
            priority={priority}
            className="window-shot"
          />
        </div>
      ) : null}
      {phones.map((shot, index) => (
        <div className="device" key={shot.src}>
          <Shot
            shot={decorative ? { ...shot, alt: "" } : shot}
            sizes="(min-width: 1024px) 180px, 34vw"
            priority={priority && !windowShot && index === 0}
            className="device-shot"
          />
        </div>
      ))}
    </div>
  );
}
