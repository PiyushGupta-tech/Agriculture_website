import Image from "next/image";

type HdBannerProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  /** Approximate display height for aspect guidance; width always full */
  heightHint?: number;
  fill?: boolean;
  sizes?: string;
  /** Skip Next optimizer — use when CDN already serves the final asset */
  unoptimized?: boolean;
  quality?: number;
};

/**
 * High-quality banner image — avoids double-compression blur from low CDN widths.
 */
export default function HdBanner({
  src,
  alt,
  className = "h-auto w-full",
  priority = false,
  heightHint = 420,
  fill = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 100vw, 1920px",
  unoptimized = false,
  quality = 100,
}: HdBannerProps) {
  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        quality={quality}
        sizes={sizes}
        unoptimized={unoptimized}
        className={className || "object-cover"}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={2560}
      height={heightHint}
      priority={priority}
      quality={quality}
      sizes={sizes}
      unoptimized={unoptimized}
      className={className}
    />
  );
}
