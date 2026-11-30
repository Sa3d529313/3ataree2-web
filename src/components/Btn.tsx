// The pill button: its label rolls up to a copy of itself on hover, and the
// arrow (pointing the reading direction) tilts towards where it leads.
type Variant = "green" | "cream" | "kraft" | "outline" | "glass";

export default function Btn({
  href,
  children,
  variant = "green",
  external = false,
  className = "",
  onClick,
}: {
  href: string;
  children: string;
  variant?: Variant;
  external?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`btn btn--${variant} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span className="btn__label">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
      <svg className="btn__arrow" width="15" height="15" viewBox="0 0 14 14" fill="none" aria-hidden="true">
        <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}
