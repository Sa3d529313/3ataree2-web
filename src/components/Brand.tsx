// Brand marks drawn from the keyed logo PNGs via CSS masks, so the same file
// can be lit gold (the shop sign), printed white, or teal.
import { withBase } from "@/lib/base";

type Paint = "neon" | "white" | "gold" | "cup" | "teal" | "cream";

const paintColor: Record<Exclude<Paint, "neon">, string> = {
  white: "#ffffff",
  gold: "var(--gold)",
  cup: "var(--logo-gold)", // as printed on the teal cups

  teal: "var(--teal)",
  cream: "var(--cream)",
};

function Mask({
  src,
  ratio,
  paint,
  className = "",
  flicker = false,
  label,
}: {
  src: string;
  ratio: number;
  paint: Paint;
  className?: string;
  flicker?: boolean;
  label?: string;
}) {
  const style = { "--mask": `url(${withBase(src)})`, aspectRatio: ratio } as React.CSSProperties;
  if (paint === "neon") {
    return (
      <span role={label ? "img" : undefined} aria-label={label} className={`neon block ${flicker ? "neon-on" : ""} ${className}`}>
        <span className="neon-paint block h-full w-full" style={style} />
      </span>
    );
  }
  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      className={`mask-paint block ${className}`}
      style={{ ...style, color: paintColor[paint] }}
    />
  );
}

/** The Arabic calligraphic wordmark "ع الطريق" alone. */
export function Wordmark(props: { paint?: Paint; className?: string; flicker?: boolean }) {
  return <Mask {...props} src="/brand/wordmark.png" ratio={1294 / 671} paint={props.paint ?? "white"} label="ع الطريق" />;
}

/** Hand-written slogan "معك بكل طريق". */
export function Slogan(props: { paint?: Paint; className?: string }) {
  return <Mask {...props} src="/brand/slogan.svg" ratio={455 / 110} paint={props.paint ?? "cream"} label="معك بكل طريق" />;
}

/** Wordmark + "COFFEE HOUSE" — two colours, like the printed logo. */
export function Lockup({
  mark = "white",
  sub = "gold",
  className = "",
  flicker = false,
}: {
  mark?: Paint;
  sub?: string;
  className?: string;
  flicker?: boolean;
}) {
  return (
    <span className={`inline-flex flex-col items-center ${className}`}>
      <Wordmark paint={mark} flicker={flicker} className="w-full" />
      <span
        dir="ltr"
        className="round mt-[0.35em] whitespace-nowrap text-[0.9em] font-bold tracking-[0.32em]"
        style={{ color: sub === "gold" ? "var(--gold)" : sub }}
      >
        COFFEE HOUSE
      </span>
    </span>
  );
}

/** Tall slanted quote marks, as used around the brand-story paragraph. */
export function QuoteMark({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 60 56" className={className} fill="currentColor" aria-hidden="true" style={flip ? { transform: "rotate(180deg)" } : undefined}>
      <path d="M6 0h18l-4 40c-.6 6-4 10-10 12L2 56l4-12C2 42 0 39 0 35L6 0z" />
      <path d="M38 0h18l-4 40c-.6 6-4 10-10 12l-8 4 4-12c-4-2-6-5-6-9L38 0z" />
    </svg>
  );
}

/** Logo on a teal circle — exactly how it sits on the cup stickers. */
export function CupBadge({ className = "" }: { className?: string }) {
  return (
    <span className={`grid aspect-square place-items-center rounded-full bg-[var(--teal)] shadow-[inset_0_-6px_14px_rgba(0,0,0,0.25)] ${className}`}>
      <span className="flex w-[72%] flex-col items-center">
        <Wordmark paint="white" className="w-full" />
        <span dir="ltr" className="round mt-[6%] whitespace-nowrap text-[clamp(5px,0.55em,12px)] font-bold tracking-[0.25em] text-white">
          COFFEE HOUSE
        </span>
      </span>
    </span>
  );
}
