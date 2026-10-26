import { Wordmark } from "@/components/Brand";
import { withBase } from "@/lib/base";

// The sleeve from their cups, used as straps that tie two sections together:
// two teal bands crossing in an X right over the seam between them,
// the name, "COFFEE HOUSE" and the slogan running along each like branded
// tape. They drift slowly in opposite directions.
function Run() {
  return (
    <div className="flex shrink-0 items-center gap-8 pe-8 md:gap-12 md:pe-12">
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <div key={i} className="flex shrink-0 items-center gap-8 md:gap-12">
          <Wordmark paint="cream" className="h-[28px] w-auto md:h-[36px]" />
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--logo-gold)]" />
          <span className="whitespace-nowrap text-[11px] font-semibold tracking-[0.35em] text-[var(--logo-gold)] md:text-[13px]">COFFEE HOUSE</span>
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--logo-gold)]" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={withBase("/brand/slogan-cream.svg")} alt="" className="h-[20px] w-auto md:h-[26px]" draggable={false} />
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--logo-gold)]" />
        </div>
      ))}
    </div>
  );
}

// Both bands are the same strap, mirrored: same teal, same run, same speed,
// only the tilt and the drift direction flip. They cross off-centre, two thirds
// of the way across, and the tilt is set by how far apart they end up at the
// far edge (a fixed few pixels at any width), so the opening stays narrow.
// The band is ltr so the run starts at its left end and always reaches past
// the screen's right edge, wherever the loop is.
function Band({ down, reverse }: { down?: boolean; reverse?: boolean }) {
  return (
    <div
      dir="ltr"
      className={`${down ? "strap-down" : "strap-up"} absolute left-[68%] top-1/2 flex h-[52px] w-[200vw] -translate-x-1/2 -translate-y-1/2 items-center overflow-hidden bg-[var(--teal)] shadow-[0_6px_18px_rgba(0,30,32,0.25)] md:h-[68px]`}
    >
      <div className={`strap-run flex w-max ${reverse ? "strap-run-back" : ""}`}>
        <Run />
        <Run />
      </div>
    </div>
  );
}

export default function Strap() {
  return (
    // takes no room: a see-through box centred on the seam that clips the
    // bands' ends, so they never show and the page never scrolls sideways
    <div data-strap className="pointer-events-none relative z-10 -my-[120px] h-[240px] overflow-hidden" aria-hidden="true">
      <Band down reverse />
      <Band />
    </div>
  );
}
