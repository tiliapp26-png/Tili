interface TiliLogoProps {
  className?: string;
  iconClassName?: string;
  textClassName?: string;
  /** Use the cream tile on dark backgrounds, where the green tile would disappear. */
  onDark?: boolean;
}

/** Tili lockup: the Tet mark (cream ט on a forest-green tile, leaf and coral dot) beside the wordmark.
 *  The mark is a static SVG (public/brand/tili-mark.svg, built by promo/logo/refresh/build-tet.mjs). */
export function TiliLogo({
  className = "",
  iconClassName = "size-8",
  textClassName = "font-serif text-2xl font-bold text-primary",
  onDark = false,
}: TiliLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`} dir="ltr">
      <img
        src={onDark ? "/brand/tili-mark-on-dark.svg" : "/brand/tili-mark.svg"}
        alt=""
        aria-hidden="true"
        draggable={false}
        className={`${iconClassName} shrink-0 object-contain`}
      />
      <span className={textClassName}>Tili</span>
    </span>
  );
}
