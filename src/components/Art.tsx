import type { ArtAsset } from "@/data/assets";

type Props = {
  a: ArtAsset;
  alt?: string;
  className?: string;
  eager?: boolean;
  sizes?: string;
  style?: React.CSSProperties;
};

/** Plain <img> with intrinsic dimensions (no layout shift), responsive srcset and async decoding. */
export function Art({ a, alt = "", className, eager = false, sizes, style }: Props) {
  return (
    <img
      className={className}
      src={a.src}
      srcSet={a.set?.map(([u, w]) => `${u} ${w}w`).join(", ")}
      sizes={sizes}
      width={a.w}
      height={a.h}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      style={style}
    />
  );
}
