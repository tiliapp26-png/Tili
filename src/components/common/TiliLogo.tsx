interface TiliLogoProps {
  className?: string;
  /** Height of the logo (Tailwind class); the width follows the image (about 2:1). */
  heightClassName?: string;
  /** On dark surfaces a soft light glow keeps the green bricks apart from the background. */
  onDark?: boolean;
}

/** Tili logo: the "tili" wordmark built from green and yellow bricks, without Tuli.
 *  Files: public/brand/tili-wordmark-{240,480,759}.webp
 *  (source: promo/logo/tili-wordmark-bricks.png, cut out from the owner's image, stud text removed). */
export function TiliLogo({ className = "", heightClassName = "h-10", onDark = false }: TiliLogoProps) {
  return (
    <img
      src="/brand/tili-wordmark-240.webp"
      srcSet="/brand/tili-wordmark-240.webp 240w, /brand/tili-wordmark-480.webp 480w, /brand/tili-wordmark-759.webp 759w"
      sizes="160px"
      width={759}
      height={372}
      alt="Tili"
      draggable={false}
      className={`${heightClassName} w-auto shrink-0 select-none object-contain ${
        onDark ? "drop-shadow-[0_0_10px_rgba(253,250,244,0.28)]" : ""
      } ${className}`}
    />
  );
}
