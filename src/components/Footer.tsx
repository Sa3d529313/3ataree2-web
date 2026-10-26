import { Wordmark } from "@/components/Brand";
import { brand, navLinks } from "@/data/brand";
import { withBase } from "@/lib/base";

export function InstagramIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TikTokIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.6 2h-3.4v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.2a6.3 6.3 0 1 0 5.4 6.2V8.6a7.9 7.9 0 0 0 4.6 1.5V6.7a4.6 4.6 0 0 1-4.6-4.7Z" />
    </svg>
  );
}

function ThreadsIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" className={className} aria-hidden="true">
      <path d="M17.7 8.6C16.9 5.6 14.8 4 12 4 7.6 4 5.2 7.2 5.2 12s2.4 8 6.8 8c3.5 0 6-2 6-4.8 0-2.6-2-4.2-5.2-4.2-2.6 0-4 1.2-4 2.8 0 1.5 1.2 2.6 3 2.6 2.6 0 4-2.1 4-6.3" />
    </svg>
  );
}

function FacebookIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.4a22 22 0 0 0-2.5-.1c-2.4 0-4.1 1.5-4.1 4.2v2.3H7.5V14h2.7v8h3.3Z" />
    </svg>
  );
}

const socials = [
  { href: brand.instagram, label: "انستغرام", Icon: InstagramIcon },
  { href: brand.facebook, label: "فيسبوك", Icon: FacebookIcon },
  { href: brand.tiktok, label: "تيك توك", Icon: TikTokIcon },
  { href: brand.threads, label: "ثريدز", Icon: ThreadsIcon },
];

// The close: the name in the middle, the site on one side of it and the shop
// on the other. It sits pinned under the page and the page slides off it like
// a curtain. On wide screens it's fixed inside a clipped wrapper of the same
// height; on phones, where its height follows its stacked content, it sticks
// to the bottom of the screen beneath the page instead (the wrapper steps
// aside so the footer can stick against the whole page).
export default function Footer() {
  return (
    <div className="foot-h relative max-md:contents md:[clip-path:inset(0)]">
      <footer className="band-teal foot-h relative flex flex-col max-md:sticky max-md:bottom-0 max-md:z-0 md:fixed md:inset-x-0 md:bottom-0">
        <div className="mx-auto grid w-full max-w-[1400px] flex-1 items-center gap-12 px-6 pb-8 pt-20 md:grid-cols-[1fr_auto_1fr] md:gap-16 md:px-10 md:py-0">
          {/* the site */}
          <nav className="order-2 flex flex-wrap justify-center gap-x-5 gap-y-1 md:order-none md:flex-col md:items-start md:gap-1">
            {navLinks.map((l) => (
              <a key={l.href} href={withBase(l.href)} className="nav-link py-1.5 text-[16px] font-medium md:text-[18px]">{l.ar}</a>
            ))}
          </nav>

          <a href={withBase("/")} aria-label="ع الطريق، الرئيسية" className="order-1 block md:order-none">
            <Wordmark paint="cup" className="foot-mark mx-auto" />
          </a>

          {/* the shop */}
          <div className="order-3 flex flex-col items-center gap-1 text-center text-[18px] md:order-none md:items-end md:text-left">
            <p className="py-1.5 text-[var(--on-teal-dim)]">{brand.city}</p>
            <a href={brand.phoneHref} dir="ltr" className="link py-1.5 font-semibold">{brand.phone}</a>
            <a href={withBase("/#visit")} className="link py-1.5">فروعنا ومواقعها</a>
            <a href={brand.order} target="_blank" rel="noopener noreferrer" className="link py-1.5 font-semibold text-[var(--gold)]">اطلب أونلاين من <span dir="ltr">Yummy</span></a>
            <ul className="mt-3 flex gap-3">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid h-11 w-11 place-items-center bg-[var(--cream)]/10 transition-colors hover:bg-[var(--gold)] hover:text-[var(--ink)]"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p dir="ltr" className="mx-auto w-full max-w-[1400px] px-6 pb-6 pt-6 text-center text-[13px] md:pt-0 md:text-left text-[var(--on-teal-dim)] md:px-10">
          © {new Date().getFullYear()} 3a Taree2 Coffee House, {brand.cityEn}
        </p>
      </footer>
    </div>
  );
}
