// Reusable banner used at the top of the Shop, Our Story and Contact pages.
// Keeps every inner page looking consistent with the home hero.
export default function PageHeader({ eyebrow, title, highlight, subtitle }) {
  return (
    <section className="grain relative overflow-hidden bg-cream pt-32 pb-16 sm:pt-40 sm:pb-20">
      {/* Soft floating decorative blobs — same as the home hero */}
      <div className="pointer-events-none absolute -left-16 top-24 h-64 w-64 rounded-full bg-blush/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-10 top-10 h-56 w-56 rounded-full bg-sage/20 blur-3xl" />

      <div className="section-wrap relative">
        <div className="mx-auto max-w-3xl text-center">
          {eyebrow ? (
            <span className="inline-block animate-fade-up rounded-full border border-clay/30 bg-ivory/70 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-clay">
              {eyebrow}
            </span>
          ) : null}

          <h1
            className="mt-6 animate-fade-up text-4xl font-semibold leading-[1.05] text-cocoa sm:text-5xl"
            style={{ animationDelay: "0.08s" }}
          >
            {title}
            {highlight ? <span className="text-clay"> {highlight}</span> : null}
          </h1>

          {subtitle ? (
            <p
              className="mx-auto mt-6 max-w-xl animate-fade-up text-lg leading-relaxed text-cocoa-soft"
              style={{ animationDelay: "0.16s" }}
            >
              {subtitle}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
