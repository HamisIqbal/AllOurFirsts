import { useEffect, useRef } from "react";

export default function Hero() {
  // Overlay whose blur + cream veil grow as the page scrolls (desktop only).
  const frostRef = useRef(null);

  useEffect(() => {
    // Coalesce scroll events into a single update per animation frame so the
    // expensive backdrop-filter blur isn't recomputed many times per frame.
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const blur = Math.min(16, (y / 520) * 16); // 0 → 16px
      const veil = Math.min(0.42, y / 760); // 0 → ~0.42
      const el = frostRef.current;
      if (el) {
        el.style.backdropFilter = `blur(${blur}px)`;
        el.style.webkitBackdropFilter = `blur(${blur}px)`;
        el.style.backgroundColor = `rgba(251, 246, 238, ${veil})`;
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="top" className="relative w-full bg-cream pt-14">
      {/* ---- Frosted hero band behind the navbar ---- */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-14 overflow-hidden">
        <img
          src="/images/hero-main.webp"
          alt=""
          aria-hidden="true"
          className="h-[88vh] min-h-[620px] w-full scale-125 object-cover object-center blur-2xl"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cream/55 to-transparent" />
      </div>

      {/* ---- Hero image ----
          • Phones / tablets (< lg): the WHOLE banner is shown, scaled to the
            screen width (natural ratio, never cropped). The text sits below it.
          • Large screens (lg+): the image fills a tall section and the text is
            overlaid on the frosted lower part. */}
      <div className="relative -mt-1 w-full overflow-hidden lg:h-[84dvh] lg:min-h-[620px]">
        <img
          src="/images/hero-main.webp"
          alt="All Our Firsts — handmade milestone cards for your love story"
          className="block w-full lg:h-full lg:object-cover lg:object-center"
        />

        {/* Desktop-only overlays (hidden on phones/tablets so the full image shows) */}
        <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-b from-transparent from-35% via-cream/90 via-55% to-cream lg:block" />
        <div
          className="pointer-events-none absolute inset-0 hidden backdrop-blur-xl lg:block"
          style={{
            WebkitMaskImage: "linear-gradient(to bottom, transparent 35%, black 56%)",
            maskImage: "linear-gradient(to bottom, transparent 35%, black 56%)",
          }}
        />
        <div ref={frostRef} className="pointer-events-none absolute inset-0 hidden lg:block" />

        {/* Desktop text overlay */}
        <div className="absolute inset-x-0 bottom-0 z-10 hidden lg:block">
          <div className="section-wrap pb-16 text-center">
            <HeroText />
          </div>
        </div>
      </div>

      {/* Phone / tablet text — sits below the full image */}
      <div className="section-wrap pb-2 pt-8 text-center lg:hidden">
        <HeroText />
      </div>

      {/* ---- Reassurance strip ---- */}
      <div className="section-wrap relative pb-20 pt-8 sm:pb-24 lg:-mt-2 lg:pt-6">
        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { value: "Handmade", label: "Made with care, one at a time" },
            { value: "5★ Loved", label: "Cherished by hundreds of couples" },
            { value: "Etsy", label: "Secure checkout on Etsy" },
          ].map((item) => (
            <div
              key={item.value}
              className="rounded-3xl border border-cocoa/5 bg-ivory/70 px-5 py-5 text-center shadow-soft"
            >
              <p className="font-display text-2xl font-semibold text-clay">{item.value}</p>
              <p className="mt-1 text-sm text-cocoa-soft">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Shared hero copy — used both as the desktop overlay and the mobile block. */
function HeroText() {
  return (
    <>
      <h1
        className="mx-auto max-w-3xl animate-fade-up text-[1.7rem] font-semibold leading-[1.1] text-cocoa [text-shadow:0_2px_16px_rgba(251,246,238,0.95)] sm:text-4xl lg:text-5xl"
        style={{ animationDelay: "0.08s" }}
      >
        Hold on to every
        <span className="relative whitespace-nowrap text-clay">
          {" "}first
          <Underline />
        </span>{" "}
        worth remembering
      </h1>

      <p
        className="mx-auto mt-3 max-w-xl animate-fade-up text-sm leading-relaxed text-cocoa-soft [text-shadow:0_1px_12px_rgba(251,246,238,0.95)] sm:mt-4 sm:text-base"
        style={{ animationDelay: "0.16s" }}
      >
        From your first &ldquo;I do&rdquo; to every little milestone after —
        handmade keepsake cards made to be treasured.
      </p>

      <div
        className="mt-6 flex animate-fade-up flex-col items-center justify-center gap-3 sm:mt-7 sm:flex-row"
        style={{ animationDelay: "0.24s" }}
      >
        <a href="#/shop" className="btn-primary w-full sm:w-auto">
          Browse the Collection
        </a>
        <a href="#/story" className="btn-ghost w-full bg-ivory/60 backdrop-blur-sm sm:w-auto">
          Our Story
        </a>
      </div>
    </>
  );
}

function Underline() {
  return (
    <svg
      className="absolute -bottom-2 left-0 h-3 w-full text-blush"
      viewBox="0 0 200 12"
      fill="none"
      preserveAspectRatio="none"
    >
      <path
        d="M2 9C50 3 150 3 198 7"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}
