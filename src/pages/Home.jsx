import Hero from "../components/Hero";
import ProductsGrid from "../components/ProductsGrid";
import About from "../components/About";

export default function Home() {
  return (
    <>
      <Hero />

      {/* A short preview of the collection — full list lives on the Shop page */}
      <ProductsGrid
        limit={6}
        showCta
        eyebrow="Loved by couples"
        heading="A few of our favourites"
        subheading="Just a peek at the collection — explore every keepsake in the shop."
      />

      {/* Story teaser with links through to the full Our Story page */}
      <About showCta />

      {/* Contact call-to-action band */}
      <section className="bg-cream py-20 sm:py-24">
        <div className="section-wrap">
          <div className="grain relative overflow-hidden rounded-4xl bg-cocoa px-8 py-14 text-center shadow-lift sm:px-12">
            <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-clay/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-sage/20 blur-3xl" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-3xl font-semibold text-cream sm:text-4xl">
                Have a question or a special request?
              </h2>
              <p className="mt-4 text-cream/70">
                We love a custom keepsake. Tell us what you have in mind and
                we&apos;ll help you treasure the moment.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a href="#/contact" className="btn-primary w-full sm:w-auto">
                  Get in touch
                </a>
                <a
                  href="#/shop"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-cream/30 bg-transparent px-6 py-3 font-semibold text-cream transition-colors hover:bg-cream/10 sm:w-auto"
                >
                  Browse keepsakes
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
