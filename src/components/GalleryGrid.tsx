"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "@/components/Img";
import { gallery } from "@/data/drinks";

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export default function GalleryGrid() {
  const [open, setOpen] = useState<number | null>(null);

  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + gallery.length) % gallery.length)),
    []
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      // RTL: left arrow = next
      if (e.key === "ArrowLeft") step(1);
      if (e.key === "ArrowRight") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  return (
    <>
      <div className="columns-2 gap-3 md:columns-3 md:gap-4 xl:columns-4">
        {gallery.map((g, i) => (
          <button
            key={g.src}
            onClick={() => setOpen(i)}
            className="zoom group relative mb-3 block w-full overflow-hidden md:mb-4"
            style={{ aspectRatio: g.tall ? "4 / 5" : "1 / 1" }}
            aria-label={g.alt}
          >
            <Image src={g.src} alt={g.alt} fill sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw" className="object-cover" />
          </button>
        ))}
      </div>

      {open !== null && (
        <div
          className="fixed inset-0 z-[60] grid place-items-center bg-[var(--teal-deep)]/95 p-4 backdrop-blur-sm"
          onClick={() => setOpen(null)}
          role="dialog"
          aria-modal="true"
          aria-label={gallery[open].alt}
          data-lenis-prevent
        >
          <div className="relative h-[86vh] w-full max-w-[min(92vw,900px)]" onClick={(e) => e.stopPropagation()}>
            <Image src={gallery[open].src} alt={gallery[open].alt} fill sizes="92vw" className="object-contain" />
          </div>
          <button onClick={() => setOpen(null)} aria-label="إغلاق" className="btn absolute left-5 top-5 !min-h-12 !px-0 w-12 bg-[var(--cream)] text-[var(--ink)]">
            <Icon d="M6 6l12 12M18 6L6 18" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="السابق" className="btn absolute right-4 top-1/2 !min-h-12 w-12 -translate-y-1/2 !px-0 bg-[var(--cream)] text-[var(--ink)]">
            <Icon d="M9 5l7 7-7 7" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="التالي" className="btn absolute left-4 top-1/2 !min-h-12 w-12 -translate-y-1/2 !px-0 bg-[var(--cream)] text-[var(--ink)]">
            <Icon d="M15 5l-7 7 7 7" />
          </button>
          <p className="readex absolute bottom-6 inset-x-0 text-center text-white/80">{gallery[open].alt}</p>
        </div>
      )}
    </>
  );
}
