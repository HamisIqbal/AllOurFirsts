import { useState } from "react";
import { products, CATEGORIES } from "../data/products";
import ProductCard from "./ProductCard";

export default function ProductsGrid({
  limit,
  showCta = false,
  filterable = false,
  eyebrow = "The Collection",
  heading = "Keepsakes for every little first",
  subheading = "Tap any design to view it and check out securely on our Etsy shop.",
  bg = "bg-cream",
}) {
  const [activeCat, setActiveCat] = useState("All Cards");

  // Filter by category first (only when the tabs are shown)…
  let items = filterable
    ? products.filter((p) => activeCat === "All Cards" || p.category === activeCat)
    : products;

  // …then optionally trim to a preview count (used on the Home page).
  if (typeof limit === "number") items = items.slice(0, limit);

  return (
    <section id="shop" className={`${bg} py-20 sm:py-28`}>
      <div className="section-wrap">
        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.18em] text-sage-dark">
            {eyebrow}
          </span>
          <h2 className="mt-3 text-3xl font-semibold text-cocoa sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-4 text-cocoa-soft">{subheading}</p>
        </div>

        {/* Category filter tabs */}
        {filterable && (
          <div className="mt-10 flex flex-wrap justify-center gap-2 sm:gap-3">
            {CATEGORIES.map((cat) => {
              const active = cat === activeCat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCat(cat)}
                  aria-pressed={active}
                  className={`rounded-xl px-4 py-2 text-xs font-bold uppercase tracking-wide transition-all duration-200 sm:px-5 sm:py-2.5 sm:text-sm ${
                    active
                      ? "bg-cocoa text-cream shadow-soft"
                      : "border border-cocoa/15 bg-ivory text-cocoa-soft hover:border-clay hover:text-clay"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        {/* Responsive card grid — every card is generated from products.js */}
        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Graceful empty state */}
        {items.length === 0 && (
          <p className="mt-12 text-center text-cocoa-soft">
            No keepsakes in this category just yet — check back soon. ♥
          </p>
        )}

        {/* Optional "see everything" button (used on the Home page) */}
        {showCta && products.length > 0 && (
          <div className="mt-12 text-center">
            <a href="#/shop" className="btn-primary">
              View the full collection
              <ArrowIcon className="h-4 w-4" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

function ArrowIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
