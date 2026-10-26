"use client";

import { useEffect, useState } from "react";
import { menu, tagLabel, type MenuGroup, type MenuSection } from "@/data/menu";

// Cup glyphs for the size columns, like the little cups on the printed board.
function SizeCup({ size, cold }: { size: "s" | "m" | "l"; cold: boolean }) {
  const h = { s: 15, m: 19, l: 24 }[size];
  return (
    <svg viewBox="0 0 20 26" style={{ height: h }} className="mx-auto text-[var(--gold)]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {cold ? (
        <>
          <path d="M3 7h14l-2 17H5z" />
          <path d="M11 7l3-6" />
        </>
      ) : (
        <>
          <path d="M3 9h14l-1.5 15h-11z" />
          <path d="M2 6h16v3H2z" />
        </>
      )}
    </svg>
  );
}

const sizeLabel = { l: "كبير", m: "وسط", s: "صغير" } as const;

function Section({ s }: { s: MenuSection }) {
  const sized = s.kind !== "single";
  const hasSmall = s.items.some((it) => it.s !== undefined);
  const cols = hasSmall ? (["l", "m", "s"] as const) : (["l", "m"] as const);

  return (
    <div className="mb-16 break-inside-avoid">
      {/* section header: a solid teal block, like the tabs on their printed board */}
      <div className="flex items-end justify-between gap-4 bg-[var(--teal)] px-5 py-4 text-[var(--cream)]">
        <h3 className="text-[24px] font-bold leading-none">{s.ar}</h3>
        {sized && (
          <div className="flex">
            {cols.map((c) => (
              <span key={c} className="flex w-12 flex-col items-center gap-1" title={sizeLabel[c]}>
                <SizeCup size={c} cold={s.kind === "cold"} />
                <span className="text-[13px] text-[var(--on-teal-dim)]">{sizeLabel[c]}</span>
              </span>
            ))}
          </div>
        )}
      </div>

      <ul className="px-5 pt-3">
        {s.items.map((it) => (
          <li key={it.ar + (it.note ?? "")} className="flex items-center justify-between gap-3 py-2.5">
            <div className="min-w-0">
              <p className="flex flex-wrap items-center gap-2 text-[18px] font-medium">
                {it.ar}
                {it.tag && <span className={`badge badge-${it.tag}`}>{tagLabel[it.tag]}</span>}
              </p>
              {it.note && <p className="mt-0.5 text-[14px] text-[var(--ink)]/70">{it.note}</p>}
            </div>
            {sized ? (
              <div className="flex shrink-0">
                {cols.map((c) => (
                  <span key={c} className="w-12 text-center text-[18px] font-semibold tabular-nums">
                    {it[c] ?? <span className="text-[var(--ink)]/25">–</span>}
                  </span>
                ))}
              </div>
            ) : (
              <span className="shrink-0 text-[18px] font-semibold"><bdi dir="ltr">₪{it.m}</bdi></span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function MenuBoard() {
  const [tab, setTab] = useState<MenuGroup["id"]>("hot");

  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.replace("#", "");
      if (menu.some((g) => g.id === h)) setTab(h as MenuGroup["id"]);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const group = menu.find((g) => g.id === tab)!;

  return (
    <section className="band-cream relative pb-24 md:pb-32">
      <div className="band-cream sticky top-[var(--lid)] z-30 py-4 transition-[top] duration-300 ease-[var(--ease-in-out)] md:py-6">
        <div className="mx-auto flex max-w-[1240px] gap-7 overflow-x-auto px-6 [scrollbar-width:none] md:gap-10 md:px-12">
          {menu.map((g) => (
            <button
              key={g.id}
              onClick={() => {
                setTab(g.id);
                history.replaceState(null, "", `#${g.id}`);
              }}
              aria-current={g.id === tab ? "true" : undefined}
              className={`nav-link readex shrink-0 whitespace-nowrap py-2 text-base font-bold md:text-lg ${g.id === tab ? "text-[var(--teal)]" : "text-[var(--ink)]/60 hover:text-[var(--ink)]"}`}
            >
              {g.ar}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1240px] px-6 pt-10 md:px-12">
        <p className="mb-12 text-[16px] text-[var(--ink)]/70">الأسعار بالشيكل، والأعمدة من الحجم الكبير للصغير.</p>
        <div key={tab} className="columns-1 gap-16 lg:columns-2">
          {group.sections.map((s) => (
            <Section key={s.id} s={s} />
          ))}
        </div>
      </div>
    </section>
  );
}
