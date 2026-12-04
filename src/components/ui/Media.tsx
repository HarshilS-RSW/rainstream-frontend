import Image from "next/image";
import type { ImageRef } from "@/types/content";

export function Media({
  image,
  className = "",
  priority = false,
  sizes = "(max-width: 1200px) 100vw, 640px",
}: {
  image: ImageRef | null | undefined;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  if (!image?.url) return null;
  const width = image.width || 640;
  const height = image.height || 420;
  if (image.url.endsWith(".svg")) {
    return (
      // SVGs from WordPress are served as files, not through the image optimizer.
      // eslint-disable-next-line @next/next/no-img-element
      <img loading={priority ? undefined : "lazy"} decoding="async" src={image.url} alt={image.alt} width={width} height={height} className={className} />
    );
  }
  return (
    <Image
      src={image.url}
      alt={image.alt}
      width={width}
      height={height}
      className={className}
      priority={priority}
      sizes={sizes}
    />
  );
}
