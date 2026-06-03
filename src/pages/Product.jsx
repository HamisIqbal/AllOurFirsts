import { useState } from "react";
import { products, productImages, PRODUCT_DETAILS } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Product({ id }) {
  const product = products.find((p) => String(p.id) === String(id));

  // If the id doesn't match anything, show a friendly fallback.
  if (!product) return <NotFound />;

  return <ProductDetail product={product} />;
}

function ProductDetail({ product }) {
  const gallery = productImages(product);
  const [active, setActive] = useState(0);
  const cover = gallery[active] || gallery[0];

  const related = products.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <>
      <section className="bg-cream pt-28 pb-16 sm:pt-32 sm:pb-20">
        <div className="section-wrap">
          {/* Breadcrumb */}
          <nav className="mb-8 flex flex-wrap items-center gap-2 text-sm text-cocoa-soft">
            <a href="#/" className="transition-colors hover:text-clay">Home</a>
            <span className="text-cocoa-soft/50">/</span>
            <a href="#/shop" className="transition-colors hover:text-clay">Shop Collection</a>
            <span className="text-cocoa-soft/50">/</span>
            <span className="font-semibold text-cocoa">{product.title}</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            {/* ---------- Gallery ---------- */}
            <div>
              <div className="relative aspect-square overflow-hidden rounded-4xl border border-cocoa/5 bg-blush/30 shadow-lift">
                <img
                  src={cover}
                  alt={product.title}
                  className="h-full w-full object-cover"
                />
                {product.badge ? (
                  <span className="absolute left-5 top-5 rounded-full bg-clay px-3 py-1 text-xs font-bold uppercase tracking-wide text-ivory shadow-soft">
                    {product.badge}
                  </span>
                ) : null}
              </div>

              {/* Thumbnails — only shown when there is more than one photo */}
              {gallery.length > 1 && (
                <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5">
                  {gallery.map((src, i) => (
                    <button
                      key={src + i}
                      type="button"
                      onClick={() => setActive(i)}
                      aria-label={`View photo ${i + 1}`}
                      aria-current={i === active}
                      className={`aspect-square overflow-hidden rounded-2xl border-2 bg-blush/30 transition-all ${
                        i === active
                          ? "border-clay shadow-soft"
                          : "border-transparent opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img src={src} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* ---------- Details ---------- */}
            <div className="flex flex-col">
              <span className="text-sm font-bold uppercase tracking-[0.18em] text-sage-dark">
                AllOurFirsts Keepsake
              </span>
              <h1 className="mt-3 text-3xl font-semibold leading-tight text-cocoa sm:text-4xl">
                {product.title}
              </h1>

              {product.description ? (
                <p className="mt-5 text-lg italic leading-relaxed text-cocoa-soft">
                  {product.description}
                </p>
              ) : null}

              {/* ---------- Product details ---------- */}
              <div className="mt-8 rounded-4xl border border-cocoa/10 bg-ivory p-6 shadow-soft sm:p-7">
                <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-cocoa">
                  Product details
                </h2>
                <dl className="mt-4 divide-y divide-cocoa/10">
                  {PRODUCT_DETAILS.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-start justify-between gap-6 py-3"
                    >
                      <dt className="text-sm font-semibold text-cocoa">{row.label}</dt>
                      <dd className="text-right text-sm text-cocoa-soft">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* ---------- Prominent Etsy call-to-action ---------- */}
              <a
                href={product.etsyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-cocoa px-7 py-4 text-base font-semibold uppercase tracking-wide text-cream shadow-soft transition-all duration-300 hover:bg-cocoa/90 hover:shadow-lift focus:outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2 focus-visible:ring-offset-cream sm:text-lg"
              >
                Purchase on Etsy
                <ArrowIcon className="h-5 w-5" />
              </a>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-cocoa-soft/80">
                <EtsyIcon className="h-3.5 w-3.5 text-clay" />
                Secure checkout via Etsy
              </p>

              <a
                href="#/shop"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cocoa-soft transition-colors hover:text-clay"
              >
                <ArrowIcon className="h-4 w-4 rotate-180" />
                Back to the collection
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- You may also like ---------- */}
      {related.length > 0 && (
        <section className="bg-ivory py-20 sm:py-24">
          <div className="section-wrap">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-[0.18em] text-sage-dark">
                You may also like
              </span>
              <h2 className="mt-3 text-3xl font-semibold text-cocoa sm:text-4xl">
                More little keepsakes
              </h2>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function NotFound() {
  return (
    <section className="bg-cream pt-40 pb-28 text-center">
      <div className="section-wrap">
        <h1 className="text-3xl font-semibold text-cocoa sm:text-4xl">
          We couldn&apos;t find that keepsake
        </h1>
        <p className="mt-4 text-cocoa-soft">
          It may have been moved or is no longer available.
        </p>
        <a href="#/shop" className="btn-primary mt-8">
          Back to the collection
        </a>
      </div>
    </section>
  );
}

/* ---------- inline icons ---------- */
function ArrowIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
function EtsyIcon({ className }) {
  // Simple "E" mark so the button reads clearly as Etsy without extra assets.
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M9.2 5.9v4.4h4.1c.5 0 .8-.1 1-.5l.4-1.4h1l-.2 3.2.1 3.2h-1l-.4-1.4c-.2-.4-.5-.5-1-.5H9.2v3.6c0 .9.3 1.2 1.3 1.2h3.1c1.4 0 2.1-.6 2.8-2l.7-1.5h.9c-.1.4-.5 3.6-.6 4.4 0 0-2.7-.1-3.9-.1H8.3l-3.1.1v-.9l1-.2c.8-.2.9-.4.9-1.1V8c0-.7-.1-.9-.9-1.1l-1-.2V5.8l3 .1h6c1.2 0 3.2-.2 3.2-.2s-.1 1.3-.2 4.2h-.9l-.3-1.1c-.3-1.4-.7-2-2-2H9.2z" />
    </svg>
  );
}
