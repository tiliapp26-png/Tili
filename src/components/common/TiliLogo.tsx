import { useId } from "react";

interface TiliLogoProps {
  className?: string;
  iconClassName?: string;
  textClassName?: string;
}

export function TiliLogo({
  className = "",
  iconClassName = "size-8",
  textClassName = "font-serif text-2xl font-bold text-primary",
}: TiliLogoProps) {
  const maskId = `tili-leaf-${useId().replace(/:/g, "")}`;
  return (
    <span className={`inline-flex items-center gap-2 ${className}`} dir="ltr">
      {/* Leaf-in-pin mark with a gold sun; the leaf is cut out so it works on any background. */}
      <svg aria-hidden="true" className={`${iconClassName} shrink-0 text-primary`} viewBox="0 0 64 64" fill="none">
        <mask id={maskId}>
          <rect width="64" height="64" fill="#fff" />
          <path d="M18.5 37.5C19.5 26 28 18 40 18C40 29.5 31 37.5 18.5 37.5Z" fill="#000" />
          <path d="M21.3 34.7L35 22.8" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" />
        </mask>
        <path d="M29 59C21.5 50 13 41.5 13 28A16 16 0 0 1 45 28C45 41.5 36.5 50 29 59Z" fill="currentColor" mask={`url(#${maskId})`} />
        <circle cx="47.6" cy="12.6" r="6" fill="#C8963E" />
      </svg>
      <span className={textClassName}>Tili</span>
    </span>
  );
}
