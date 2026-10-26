"use client";

import { useState } from "react";
import { branches } from "@/data/brand";

// The branches, one row per city: tap a city to open its branches, each one
// opening its spot on the map. Closed, the list stays short beside the photo.
const count = ["", "فرع", "فرعين", "3 فروع", "4 فروع", "5 فروع", "6 فروع", "7 فروع", "8 فروع", "9 فروع"];

function Pin({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

export default function BranchList() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="mt-10 border-t-2 border-[var(--ink)]/10">
      {branches.map((g) => {
        const on = open === g.city;
        const id = `branches-${g.cityEn}`;
        return (
          <div key={g.city} className="border-b-2 border-[var(--ink)]/10">
            <button
              type="button"
              aria-expanded={on}
              aria-controls={id}
              onClick={() => setOpen(on ? null : g.city)}
              className="flex w-full items-center gap-4 py-5 text-start"
            >
              <span className="text-[24px] font-bold text-[var(--teal)]">{g.city}</span>
              <span className="flex-1 text-[16px] text-[var(--ink)]/60">{count[g.places.length]}</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`h-6 w-6 shrink-0 text-[var(--teal)] transition-transform duration-300 ease-[var(--ease-out)] ${on ? "rotate-180" : ""}`}
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {/* the city's branches, sliding open */}
            <div
              id={id}
              className={`grid transition-[grid-template-rows] duration-400 ease-[var(--ease-out)] ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <ul className="overflow-hidden" inert={!on}>
                {g.places.map((p) => (
                  <li key={p.en}>
                    <a
                      href={p.maps}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 border-t border-[var(--ink)]/10 py-3 ps-1 text-[18px] font-medium transition-colors hover:text-[var(--teal)]"
                    >
                      <Pin className="h-4 w-4 shrink-0 text-[var(--teal)]" />
                      <span className="flex-1">{p.ar}</span>
                      <span className="text-[14px] text-[var(--ink)]/45 transition-colors group-hover:text-[var(--teal)]">الخريطة ←</span>
                    </a>
                  </li>
                ))}
                <li className="h-3" aria-hidden="true" />
              </ul>
            </div>
          </div>
        );
      })}
    </div>
  );
}
