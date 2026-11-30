"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { CoffeeHouse, NameAr } from "@/components/Brand";
import Awning from "@/components/Awning";
import Btn from "@/components/Btn";
import { brand, navLinks } from "@/data/brand";
import { withBase } from "@/lib/base";

// The header, in English and left-to-right like a shop sign: the name on the left, the pages in the middle, "Order on Yummy" on the
// right. Over the home hero it is see-through with white type; once you scroll
// past 60px (and always on the other pages) it turns to cream glass with the
// black awning strip dropping in underneath. On narrow screens the links fold
// into a round menu button that opens a full-screen deep-teal menu.
export default function Nav() {
  const pathname = usePathname();
  const home = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const lenis = useLenis();
  const solid = !home || scrolled || open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // the page holds still while the menu is open (never overflow:hidden on html)
  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
  }, [open, lenis]);

  const isCurrent = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href) && !href.includes("#"));
  const links = navLinks.filter((l) => l.href !== "/");

  return (
    <header className={`nav ${solid ? "nav--solid" : ""} ${open ? "nav--open" : ""}`} dir="ltr">
      <div className="nav__bar">
        <a href={withBase("/")} className="nav__brand" aria-label="ع الطريق Coffee House, home">
          <span className="nav__lockup">
            <NameAr className="nav__name" label="" />
            <CoffeeHouse className="nav__sub" label="" />
          </span>
        </a>

        <nav className="nav__links" aria-label="Main">
          {links.map((l) => (
            <a key={l.href} href={withBase(l.href)} aria-current={isCurrent(l.href) ? "page" : undefined} lang="en" className="en">
              {l.en}
            </a>
          ))}
        </nav>

        <div className="nav__end">
          <Btn href={brand.order} external variant={solid ? "green" : "cream"} className="nav__cta">
            Order on Yummy
          </Btn>
          <button
            type="button"
            className="nav__toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((s) => !s)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* the awning drops in under the solid header */}
      <div className="nav__awning">
        <Awning />
      </div>

      {/* phones: the full-screen menu */}
      <div className="nav__menu" dir="rtl" aria-hidden={!open}>
        <nav className="nav__menu-links" aria-label="القائمة">
          {navLinks.map((l) => (
            <a key={l.href} href={withBase(l.href)} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
              <span>{l.ar}</span>
              <em className="en" lang="en">{l.en}</em>
            </a>
          ))}
        </nav>
        <Btn href={brand.order} external variant="cream" onClick={() => setOpen(false)}>
          اطلب من Yummy
        </Btn>
      </div>
    </header>
  );
}
