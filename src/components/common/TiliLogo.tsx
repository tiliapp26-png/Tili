interface TiliLogoProps {
  className?: string;
  iconClassName?: string;
  textClassName?: string;
}

/** Tili lockup: the pin character (leaf sprout, gold sun, 3D shading) beside the wordmark.
 *  The mark is a static SVG (public/brand/tili-mark.svg, built by promo/logo/build.mjs). */
export function TiliLogo({
  className = "",
  iconClassName = "size-8",
  textClassName = "font-serif text-2xl font-bold text-primary",
}: TiliLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`} dir="ltr">
      <img
        src="/brand/tili-mark.svg"
        alt=""
        aria-hidden="true"
        draggable={false}
        className={`${iconClassName} shrink-0 scale-125 object-contain drop-shadow-[0_3px_4px_rgba(45,74,47,0.18)]`}
      />
      <span className={textClassName}>Tili</span>
    </span>
  );
}
