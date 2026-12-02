import Image from "next/image";

/**
 * Product pack shot framed for a perfect fit in square (or fixed) containers.
 * Uses contain + tight inset so bottles/pouches fill the frame without clipping labels.
 */
export default function ProductImage({
  src,
  alt,
  sizes,
  priority = false,
  className = "",
  paddingClass = "p-2",
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  paddingClass?: string;
}) {
  // Prefer sharper CDN variants when BigHaat query params are present
  const crispSrc = src.includes("media.bighaat.com")
    ? src
        .replace(/([?&])q=\d+/g, "$1q=100")
        .replace(/([?&])w=\d+/g, "$1w=800")
        .replace(/&?compress=true/g, "")
        .replace(/\?&/, "?")
    : src;

  return (
    <Image
      src={crispSrc}
      alt={alt}
      fill
      priority={priority}
      quality={100}
      sizes={sizes}
      className={`object-contain object-center ${paddingClass} ${className}`}
    />
  );
}
