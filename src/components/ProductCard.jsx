import { useState } from "react";
import { productImages } from "../data/products";

export default function ProductCard({ product }) {
  const { id, title, description, category, badge } = product;
  const images = productImages(product);
  const count = images.length;

  // Which photo of this card is currently shown.
  const [idx, setIdx] = useState(0);

  // Change photo without following the card link.
  const change = (e, next) => {
    e.preventDefault();
    e.stopPropagation();
    setIdx(next);
  };

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-4xl border border-cocoa/5 bg-ivory shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
      {/* Image — larger, near-square for more room */}
      <div className="relative aspect-square overflow-hidden bg-blush/30">
        {images.map((src, i) => (
          <img
            key={src + i}
            src={src}
            alt={i === 0 ? title : `${title} — photo ${i + 1}`}
            loading="lazy"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 group-hover:scale-[1.03] ${
              i === idx ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {/* Category + badge labels */}
        <div className="pointer-events-none absolute left-4 top-4 z-10 flex flex-wrap gap-2">
          {category ? (
            <span className="rounded-md bg-ivory/95 px-3 py-1 text-xs font-bold uppercase tracking-wide text-cocoa shadow-soft">
              {category}
            </span>
          ) : null}
          {badge ? (
            <span className="rounded-md bg-clay px-3 py-1 text-xs font-bold uppercase tracking-wide text-ivory shadow-soft">
              {badge}
            </span>
          ) : null}
        </div>

        {/* ‹ › navigation arrows — appear on hover, only when another photo exists */}
        {count > 1 && (
          <>
            {idx > 0 && (
              <button
                type="button"
                aria-label="Previous photo"
                onClick={(e) => change(e, idx - 1)}
                className="absolute left-3 top-1/2 z-20 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-ivory/90 text-cocoa shadow-soft transition-all duration-200 hover:bg-clay hover:text-ivory sm:opacity-0 sm:group-hover:opacity-100"
              >
                <ChevronIcon className="h-5 w-5 rotate-180" />
              </button>
            )}
            {idx < count - 1 && (
              <button
                type="button"
                aria-label="Next photo"
                onClick={(e) => change(e, idx + 1)}
                className="absolute right-3 top-1/2 z-20 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-ivory/90 text-cocoa shadow-soft transition-all duration-200 hover:bg-clay hover:text-ivory sm:opacity-0 sm:group-hover:opacity-100"
              >
                <ChevronIcon className="h-5 w-5" />
              </button>
            )}

            {/* Little dots showing which photo is active */}
            <div className="pointer-events-none absolute inset-x-0 bottom-3 z-10 flex justify-center gap-1.5">
              {images.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 rounded-full transition-all duration-200 ${
                    i === idx ? "w-5 bg-ivory" : "w-1.5 bg-ivory/60"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold text-cocoa">{title}</h3>

        {description ? (
          <p className="mt-2 flex-1 text-sm italic leading-relaxed text-cocoa-soft line-clamp-3">
            {description}
          </p>
        ) : (
          <div className="flex-1" />
        )}

        <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-clay">
          View details
          <ChevronIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>

      {/* Whole-card link — sits beneath the arrows so they stay clickable */}
      <a
        href={`#/product/${id}`}
        className="absolute inset-0 z-0 rounded-4xl focus:outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
        aria-label={`View ${title}`}
      >
        <span className="sr-only">View {title}</span>
      </a>
    </article>
  );
}

function ChevronIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}
