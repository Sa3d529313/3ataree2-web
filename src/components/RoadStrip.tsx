// The little icon pattern stamped on every post: cup · dripper · bean · waves,
// repeated twice. `accent` swaps the bean for a heart / pin / smile / iced cup
// the way their seasonal posts do.

type Accent = "bean" | "heart" | "pin" | "smile" | "iced";

function Cup() {
  return (
    <g>
      <path d="M4 26h18" />
      <path d="M7 15h11v5a4 4 0 0 1-4 4h-3a4 4 0 0 1-4-4z" />
      <path d="M13 4v7" />
    </g>
  );
}
function Dripper() {
  return <path d="M4 5h18l-6.5 9L22 26H4l6.5-12z" />;
}
function Waves() {
  return (
    <g>
      <path d="M5 4l3 3.6-3 3.6 3 3.6-3 3.6 3 3.6-3 3.6" />
      <path d="M12 4l3 3.6-3 3.6 3 3.6-3 3.6 3 3.6-3 3.6" />
      <path d="M19 4l3 3.6-3 3.6 3 3.6-3 3.6 3 3.6-3 3.6" />
    </g>
  );
}
function AccentGlyph({ kind }: { kind: Accent }) {
  switch (kind) {
    case "heart":
      return <path d="M13 25S3 18.5 3 11.5A5 5 0 0 1 13 9a5 5 0 0 1 10 2.5C23 18.5 13 25 13 25z" />;
    case "pin":
      return (
        <g>
          <path d="M13 26s-8-8-8-14a8 8 0 0 1 16 0c0 6-8 14-8 14z" />
          <circle cx="13" cy="12" r="3" />
        </g>
      );
    case "smile":
      return (
        <g>
          <circle cx="13" cy="15" r="10" />
          <path d="M8.5 17.5c2.5 3 6.5 3 9 0" />
          <path d="M9.5 12v1M16.5 12v1" />
        </g>
      );
    case "iced":
      return (
        <g>
          <path d="M4 8h18l-2.5 18h-13z" />
          <path d="M8 14h3v3H8zM14 18h3v3h-3z" />
          <path d="M15 8l3-6" />
        </g>
      );
    default:
      return (
        <g>
          <ellipse cx="13" cy="15" rx="8" ry="10.5" transform="rotate(28 13 15)" />
          <path d="M9 23c2-4 2-8 0-11.5s0-6 3.5-7.5" transform="rotate(28 13 15)" />
        </g>
      );
  }
}

export default function RoadStrip({
  accent = "bean",
  className = "",
  repeat = 2,
}: {
  accent?: Accent;
  className?: string;
  repeat?: number;
}) {
  const glyphs = [Cup, Dripper, () => <AccentGlyph kind={accent} />, Waves];
  const count = glyphs.length * repeat;
  return (
    <svg
      viewBox={`0 0 ${count * 30} 30`}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ aspectRatio: `${count * 30} / 30` }}
    >
      {Array.from({ length: count }, (_, i) => {
        const G = glyphs[i % glyphs.length];
        return (
          <g key={i} transform={`translate(${i * 30 + 2} 0)`}>
            <G />
          </g>
        );
      })}
    </svg>
  );
}
