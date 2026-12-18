interface TiliLogoProps {
  className?: string;
  iconClassName?: string;
  textClassName?: string;
  /** Kept for callers; the panda mark works on both light and dark backgrounds. */
  onDark?: boolean;
}

/** Tili lockup: the 3D panda head (Tuli) beside the wordmark.
 *  The mark is public/brand/tili-panda-mark.webp (source: promo/logo/tuli/source/tili-panda-mark-512.png).
 *  It has a transparent background, so it reads on both light and dark surfaces. */
export function TiliLogo({
  className = "",
  iconClassName = "size-8",
  textClassName = "font-serif text-2xl font-bold text-primary",
  onDark = false,
}: TiliLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`} dir="ltr">
      <img
        src="/brand/tili-panda-mark.webp"
        data-on-dark={onDark || undefined}
        alt=""
        aria-hidden="true"
        draggable={false}
        className={`${iconClassName} shrink-0 object-contain`}
      />
      <span className={textClassName}>Tili</span>
    </span>
  );
}
