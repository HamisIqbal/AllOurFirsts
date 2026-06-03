import PageHeader from "../components/PageHeader";
import About from "../components/About";

export default function Story() {
  const values = [
    {
      title: "Made by hand",
      body: "No factory lines — every keepsake is crafted one at a time, with the care a memory deserves.",
    },
    {
      title: "Built to last",
      body: "We choose materials that stay beautiful, so these little firsts can be treasured for a lifetime.",
    },
    {
      title: "Couples first",
      body: "We're a small team making cards for couples in love. Your story matters to us, too.",
    },
  ];

  const journey = [
    { step: "01", title: "A simple wish", body: "It started with wanting to hold on to firsts that pass far too quickly." },
    { step: "02", title: "The first card", body: "One card made for someone we love — and friends soon wanted their own." },
    { step: "03", title: "Sharing the craft", body: "We opened our Etsy shop so any couple could keep their firsts close." },
    { step: "04", title: "Yours to treasure", body: "Today every keepsake is still made by hand, just for you." },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Our Story"
        title="The little moments are the ones we"
        highlight="remember most"
        subtitle="AllOurFirsts is a small, handmade labour of love — here's how it began and what we promise with every keepsake."
      />

      {/* Reuse the main story block (no extra CTA, this is the full page) */}
      <About bg="bg-cream" showTeam />

      {/* Our promise / values */}
      <section className="bg-ivory py-20 sm:py-28">
        <div className="section-wrap">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.18em] text-sage-dark">
              Our promise
            </span>
            <h2 className="mt-3 text-3xl font-semibold text-cocoa sm:text-4xl">
              What goes into every keepsake
            </h2>
          </div>

          <div className="mt-12 grid gap-7 sm:grid-cols-3">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-4xl border border-cocoa/5 bg-cream p-8 text-center shadow-soft"
              >
                <h3 className="font-display text-xl font-semibold text-cocoa">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-cocoa-soft">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How we got here */}
      <section className="bg-cream py-20 sm:py-28">
        <div className="section-wrap">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.18em] text-sage-dark">
              Our journey
            </span>
            <h2 className="mt-3 text-3xl font-semibold text-cocoa sm:text-4xl">
              From one little first to all of yours
            </h2>
          </div>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {journey.map((j) => (
              <div
                key={j.step}
                className="rounded-4xl border border-cocoa/5 bg-ivory p-7 shadow-soft"
              >
                <span className="font-display text-3xl font-semibold text-clay">{j.step}</span>
                <h3 className="mt-3 text-lg font-bold text-cocoa">{j.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cocoa-soft">{j.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <a href="#/shop" className="btn-primary">
              Explore the collection
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
