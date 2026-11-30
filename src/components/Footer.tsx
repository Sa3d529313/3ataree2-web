import { Ain, CoffeeHouse, NameAr } from "@/components/Brand";
import Btn from "@/components/Btn";
import Flow from "@/components/Flow";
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

// The close, on deep teal with a dark living gradient fading in from the top:
// the name huge in its own lettering, a glass card with the slogan and the
// order button, three columns of links, and the credit bar. It waits stuck at
// the bottom of the screen beneath the page, which slides off it like a curtain.
export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <div className="contents">
      <footer className="footer">
        <Flow tone="dark" speed={0.1} className="footer__flow" />
        <div className="container footer__inner">
          <div className="footer__brand">
            <NameAr className="footer__name" />
            <CoffeeHouse className="footer__sub" />
          </div>

          <div className="footer__top">
            <div className="glass footer__card">
              <span className="footer__badge"><Ain /></span>
              <p className="footer__slogan">
                معك <span>بكل طريق</span>
                <em className="en" lang="en">With you, every road.</em>
              </p>
              <Btn href={brand.order} external variant="cream">اطلب من Yummy</Btn>
            </div>

            <div className="footer__cols">
              <div>
                <h3>تصفّح <em className="en" lang="en">Browse</em></h3>
                <ul>
                  {navLinks.map((l) => (
                    <li key={l.href}><a href={withBase(l.href)}>{l.ar}</a></li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>زورنا <em className="en" lang="en">Visit</em></h3>
                <ul>
                  <li>{brand.city}</li>
                  <li><a href={brand.phoneHref}><bdi dir="ltr">{brand.phone}</bdi></a></li>
                  <li><a href={withBase("/#visit")}>فروعنا ومواقعها</a></li>
                  <li><a href={brand.order} target="_blank" rel="noopener noreferrer">اطلب أونلاين من <bdi dir="ltr">Yummy</bdi></a></li>
                </ul>
              </div>
              <div>
                <h3>تابعنا <em className="en" lang="en">Follow</em></h3>
                <ul>
                  {socials.map(({ href, label, Icon }) => (
                    <li key={label}>
                      <a href={href} target="_blank" rel="noopener noreferrer" className="footer__social">
                        <Icon className="h-4 w-4" />
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="obz-bar footer__bottom" dir="ltr" lang="en">
            <p className="obz-legal">© {year} 3a Taree2 Coffee House · Palestine · All rights reserved.</p>
            <a className="obz-credit" href="https://obzervo.github.io/" target="_blank" rel="noopener noreferrer">
              <span>Designed &amp; built by</span>
              <svg className="obz-mark" viewBox="676 525 580 526" aria-hidden="true">
                <g fill="none" stroke="currentColor" strokeWidth="177" strokeLinecap="round">
                  <path d="M873.5 613.5H1059.5" />
                  <path d="M764 801L858 963" />
                  <path d="M1168 801L1074 963" />
                </g>
              </svg>
              <b>Obzervo</b>
            </a>
            <p className="obz-legal">With you, every road.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
