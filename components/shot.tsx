import type { Shot as ShotData } from "@/lib/content";

type ShotProps = {
  shot: ShotData;
  sizes: string;
  priority?: boolean;
  eager?: boolean;
  className?: string;
};

export function Shot({ shot, sizes, priority = false, eager = false, className }: ShotProps) {
  const img = (
    <img
      src={shot.src}
      srcSet={shot.srcSet}
      sizes={shot.srcSet ? sizes : undefined}
      width={shot.width}
      height={shot.height}
      alt={shot.alt}
      className={shot.avif ? undefined : className}
      decoding="async"
      loading={priority || eager ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
    />
  );

  if (!shot.avif) return img;

  return (
    <picture className={className}>
      <source type="image/avif" srcSet={shot.avifSet ?? shot.avif} sizes={shot.avifSet ? sizes : undefined} />
      {img}
    </picture>
  );
}
