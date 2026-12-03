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
  return (
    <span className={`inline-flex items-center gap-2 ${className}`} dir="ltr">
      <svg
        aria-hidden="true"
        className={`${iconClassName} shrink-0 text-primary`}
        viewBox="0 0 40 40"
        fill="none"
      >
        <rect x="2" y="2" width="36" height="36" rx="13" fill="currentColor" opacity=".1" />
        <path
          d="M20 32c-7-4.3-10.5-9.2-10.5-14.5A10.5 10.5 0 0 1 30.5 17.5C30.5 22.8 27 27.7 20 32Z"
          fill="currentColor"
          fillOpacity=".15"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path d="M20 28V15m0 8c-3.7 0-5.8-1.6-6.8-4.5 3.8-.2 6.1 1.2 6.8 4.5Zm0-3c3.1-.2 5-1.8 5.8-4.6-3.4-.1-5.3 1.4-5.8 4.6Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className={textClassName}>Tili</span>
    </span>
  );
}
