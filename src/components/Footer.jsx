export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-cocoa text-cream/80">
      <div className="section-wrap py-16">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <img
                src="/images/logo.webp"
                alt="All Our Firsts logo"
                className="h-11 w-11 rounded-full object-cover ring-1 ring-cream/20"
              />
              <span className="font-display text-xl font-semibold text-cream">
                All<span className="text-blush">Our</span>Firsts
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">
              Handmade cards to celebrate every first in your love story.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-display text-lg font-semibold text-cream">Explore</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href="#/" className="transition-colors hover:text-blush">Home</a></li>
              <li><a href="#/shop" className="transition-colors hover:text-blush">Shop Collection</a></li>
              <li><a href="#/story" className="transition-colors hover:text-blush">Our Story</a></li>
              <li><a href="#/contact" className="transition-colors hover:text-blush">Contact</a></li>
            </ul>
          </div>

          {/* Contact / social */}
          <div>
            <h3 className="font-display text-lg font-semibold text-cream">Stay in touch</h3>
            <p className="mt-4 text-sm text-cream/60">
              Find us and shop securely on Etsy.
            </p>
            <a
              href="https://www.etsy.com/shop/AllOurFirsts"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-clay px-5 py-2.5 text-sm font-semibold text-ivory transition-colors hover:bg-clay-dark"
            >
              Visit our Etsy shop
              <ArrowIcon className="h-4 w-4" />
            </a>

            {/* Social links — update the href values with your own profiles */}
            <p className="mt-6 text-sm font-semibold text-cream">Follow us</p>
            <div className="mt-3 flex flex-wrap gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full bg-cream/10 text-cream/80 transition-colors hover:bg-clay hover:text-ivory"
                >
                  <s.Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-6 text-sm text-cream/50 sm:flex-row">
          <p>© {year} AllOurFirsts. Made with ♥</p>
          <p>Handmade keepsakes · Secure checkout on Etsy</p>
        </div>
      </div>
    </footer>
  );
}

/* ---- Social links (replace the href values with your own profiles) ---- */
const socials = [
  { label: "Instagram", href: "https://www.instagram.com/", Icon: InstagramIcon },
  { label: "Pinterest", href: "https://www.pinterest.com/", Icon: PinterestIcon },
  { label: "Facebook", href: "https://www.facebook.com/", Icon: FacebookIcon },
  { label: "TikTok", href: "https://www.tiktok.com/", Icon: TikTokIcon },
];

function ArrowIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/* ---- Inline social icons (no extra dependencies) ---- */
function InstagramIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
function PinterestIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2a10 10 0 00-3.6 19.3c-.1-.8-.2-2 0-2.9l1.2-5s-.3-.6-.3-1.5c0-1.4.8-2.4 1.8-2.4.9 0 1.3.6 1.3 1.5 0 .9-.6 2.2-.9 3.5-.2 1 .5 1.9 1.5 1.9 1.9 0 3.2-2.4 3.2-5.2 0-2.2-1.4-3.8-4-3.8-2.9 0-4.7 2.2-4.7 4.6 0 .8.3 1.5.6 1.8.1.1.1.2.1.4l-.3 1.1c0 .2-.2.2-.4.1-1.2-.5-1.9-2.2-1.9-3.5 0-2.9 2.1-5.5 6-5.5 3.2 0 5.6 2.3 5.6 5.3 0 3.2-2 5.7-4.7 5.7-.9 0-1.8-.5-2.1-1l-.6 2.2c-.2.8-.7 1.7-1.1 2.4A10 10 0 1012 2z" />
    </svg>
  );
}
function FacebookIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M13.5 21v-7h2.4l.4-2.9h-2.8V9.3c0-.8.2-1.4 1.4-1.4h1.5V5.3c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.1H8.2V14h2.3v7h3z" />
    </svg>
  );
}
function TikTokIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M16.5 3c.3 2 1.5 3.6 3.5 3.9v2.7c-1.3 0-2.5-.4-3.5-1v5.9a5.6 5.6 0 11-5.6-5.6c.3 0 .6 0 .9.1v2.8a2.8 2.8 0 102 2.7V3h2.7z" />
    </svg>
  );
}
