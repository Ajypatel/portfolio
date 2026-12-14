import type { Shot as ShotData } from "@/lib/content";

type ShotProps = {
  shot: ShotData;
  sizes: string;
  priority?: boolean;
  eager?: boolean;
  className?: string;
};

export function Shot({ shot, sizes, priority = false, eager = false, className }: ShotProps) {
  return (
    <img
      src={shot.src}
      srcSet={shot.srcSet}
      sizes={shot.srcSet ? sizes : undefined}
      width={shot.width}
      height={shot.height}
      alt={shot.alt}
      className={className}
      decoding="async"
      loading={priority || eager ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
    />
  );
}
