"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Wordmark } from "@/components/Brand";
import { brand, navLinks } from "@/data/brand";
import { withBase } from "@/lib/base";

export default function Nav() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);

  // The lid starts beige and turns to night once you're past the opening:
  // on the home page, when the hero's scroll animation has played out and the
  // page starts moving on; elsewhere, as soon as you scroll.
  useEffect(() => {
    const at = () => {
      const hero = document.querySelector<HTMLElement>("[data-hero]");
      return hero ? hero.offsetTop + hero.offsetHeight - window.innerHeight : 40;
    };
    const onScroll = () => setDark(window.scrollY >= at() - 1);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // The lid stays put through the opening of the page; on the home page it
  // only starts lifting away once you reach the best sellers (الأكثر طلباً),
  // elsewhere after the first screen. Past that point it lifts away while you
  // keep scrolling down and drops back after a deliberate scroll up.
  useEffect(() => {
    const from = () => {
      const drinks = document.getElementById("drinks");
      return drinks ? drinks.getBoundingClientRect().top + window.scrollY - 120 : window.innerHeight * 0.8;
    };
    let last = window.scrollY;
    let turnAt = last; // where the current scroll direction began
    let dir = 0;
    let hide = false;
    const onScroll = () => {
      const y = window.scrollY;
      const d = Math.sign(y - last);
      if (!d) return;
      if (d !== dir) {
        dir = d;
        turnAt = last;
      }
      last = y;
      const travelled = Math.abs(y - turnAt);
      let next = hide;
      if (y < from()) next = false;
      else if (dir > 0 && travelled > 40) next = true;
      else if (dir < 0 && travelled > 60) next = false;
      if (next === hide) return;
      hide = next;
      setHidden(hide);
      // sticky bars further down the page (the menu tabs) follow the lid's edge
      document.documentElement.toggleAttribute("data-lid-hidden", hide);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isCurrent = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href) && !href.includes("#"));

  return (
    <header
      className={`lid fixed inset-x-0 top-0 z-50 ${dark ? "lid-dark" : ""} ${
        hidden && !open ? "-translate-y-[calc(100%+8px)]" : ""
      }`}
    >
      <div className="mx-auto flex h-[84px] max-w-[1400px] items-center justify-between px-6 md:h-[104px] md:px-10">
        {/* the name in the cup's teal on the beige lid; on the night lid it
            becomes the gold neon sign (unlit tube under, flickering light over) */}
        <a href={withBase("/")} aria-label="ع الطريق — الرئيسية" className="relative block w-[96px] md:w-[124px]">
          <span className={`block transition-opacity duration-700 ${dark ? "opacity-0" : "opacity-100"}`}>
            <Wordmark paint="teal" className="w-full" />
          </span>
          <span className={`absolute inset-0 transition-opacity duration-700 ${dark ? "opacity-100" : "opacity-0"}`} aria-hidden="true">
            <Wordmark paint="cup" className="w-full opacity-30" />
            <span className="sign-lit absolute inset-0">
              <Wordmark paint="cup" className="w-full" />
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-10 lg:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={withBase(l.href)}
              aria-current={isCurrent(l.href) ? "page" : undefined}
              className="nav-link readex text-[18px] font-medium text-[var(--lid-fg)]"
            >
              {l.ar}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-6">
          <a href={brand.phoneHref} dir="ltr" className="round hidden text-[16px] font-bold tracking-wide text-[var(--lid-accent)] md:block">
            {brand.phone}
          </a>
          <button
            aria-label="القائمة"
            aria-expanded={open}
            onClick={() => setOpen((s) => !s)}
            className="grid h-10 w-10 place-items-center lg:hidden"
          >
            {/* two bars stacked 8px apart; open, each moves 4px to the centre and turns 45°, so they cross at a right angle */}
            <span className="relative block h-[10px] w-6">
              <span className={`absolute inset-x-0 top-0 block h-[2px] bg-[var(--lid-fg)] transition-transform duration-300 ${open ? "translate-y-[4px] rotate-45" : ""}`} />
              <span className={`absolute inset-x-0 bottom-0 block h-[2px] bg-[var(--lid-fg)] transition-transform duration-300 ${open ? "-translate-y-[4px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col items-center gap-7 px-6 pb-12 pt-6 lg:hidden">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={withBase(l.href)}
              onClick={() => setOpen(false)}
              className={`readex text-2xl font-semibold ${isCurrent(l.href) ? "text-[var(--lid-accent)] underline decoration-2 underline-offset-8" : "text-[var(--lid-text)]"}`}
            >
              {l.ar}
            </a>
          ))}
          <a href={brand.phoneHref} dir="ltr" className="round mt-2 font-bold text-[var(--lid-accent)]">{brand.phone}</a>
        </nav>
      )}
    </header>
  );
}
