import { useState, useEffect, useRef } from "react";

const links = [
  { label: "Home", to: "#/", path: "/" },
  { label: "Shop Collection", to: "#/shop", path: "/shop" },
  { label: "Our Story", to: "#/story", path: "/story" },
  { label: "Contact", to: "#/contact", path: "/contact" },
];

export default function Navbar({ route = "/" }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false); // hidden when scrolling down
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      // Hide when scrolling down past the header; reveal on any scroll up.
      if (!open) {
        if (y > lastY.current && y > 140) setHidden(true);
        else if (y < lastY.current - 4) setHidden(false);
      }
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-transform transition-colors duration-300 ${
        hidden ? "-translate-y-full" : "translate-y-0"
      } ${
        scrolled
          ? "bg-cream/95 shadow-soft backdrop-blur-md"
          : "bg-cream/60 shadow-soft backdrop-blur-lg"
      }`}
    >
      <nav className="section-wrap flex items-center justify-between py-2.5">
        {/* Brand */}
        <a href="#/" className="group flex items-center gap-2.5">
          <img
            src="/images/logo.webp"
            alt="All Our Firsts logo"
            className="h-9 w-9 rounded-full object-cover ring-1 ring-cocoa/10"
          />
          <span className="font-display text-xl font-semibold tracking-tight text-cocoa">
            All<span className="text-clay">Our</span>Firsts
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => {
            const active = route === link.path;
            return (
              <a
                key={link.path}
                href={link.to}
                aria-current={active ? "page" : undefined}
                className={`relative text-sm font-semibold transition-colors hover:text-clay ${
                  active ? "text-clay" : "text-cocoa-soft"
                }`}
              >
                {link.label}
                {active ? (
                  <span className="absolute -bottom-1.5 left-0 h-0.5 w-full rounded-full bg-clay" />
                ) : null}
              </a>
            );
          })}
          <a href="#/shop" className="btn-primary px-5 py-2 text-sm">
            Shop Keepsakes
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid h-9 w-9 place-items-center rounded-full text-cocoa transition-colors hover:bg-clay/10 md:hidden"
        >
          {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile dropdown */}
      <div
        className={`overflow-hidden bg-cream/95 backdrop-blur-md transition-[max-height,opacity] duration-300 md:hidden ${
          open ? "max-h-80 opacity-100 shadow-soft" : "max-h-0 opacity-0"
        }`}
      >
        <div className="section-wrap flex flex-col gap-1 py-4">
          {links.map((link) => {
            const active = route === link.path;
            return (
              <a
                key={link.path}
                href={link.to}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`rounded-xl px-3 py-3 text-base font-semibold transition-colors hover:bg-clay/10 hover:text-clay ${
                  active ? "bg-clay/10 text-clay" : "text-cocoa"
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <a
            href="#/shop"
            onClick={() => setOpen(false)}
            className="btn-primary mt-2 w-full"
          >
            Shop Keepsakes
          </a>
        </div>
      </div>
    </header>
  );
}

/* ---------- inline icons (no extra dependencies) ---------- */
function HeartIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 21s-7.5-4.6-10-9.3C.4 8.4 2 4.9 5.4 4.5c2-.2 3.6.9 4.6 2.3C11 5.4 12.6 4.3 14.6 4.5 18 4.9 19.6 8.4 18 11.7 15.5 16.4 12 21 12 21z" />
    </svg>
  );
}
function MenuIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}
function CloseIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}
