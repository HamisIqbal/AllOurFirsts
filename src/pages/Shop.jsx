import PageHeader from "../components/PageHeader";
import ProductsGrid from "../components/ProductsGrid";

export default function Shop() {
  return (
    <>
      <PageHeader
        eyebrow="The Collection"
        title="Shop our handmade"
        highlight="keepsakes"
        subtitle="Every design is lovingly made by hand and checks out securely on our Etsy shop. Tap any keepsake to see it up close."
      />

      <ProductsGrid
        filterable
        eyebrow="Browse the collection"
        heading="Keepsakes for every little first"
        subheading="From your first date to your first home together — find the perfect way to hold on to the moment."
      />

      {/* Reassurance strip — mirrors the home hero's little promises */}
      <section className="bg-ivory py-16 sm:py-20">
        <div className="section-wrap grid gap-4 sm:grid-cols-3">
          {[
            { value: "Handmade", label: "Made with care, one at a time" },
            { value: "5★ Loved", label: "Cherished by hundreds of couples" },
            { value: "Secure", label: "Safe checkout on Etsy" },
          ].map((item) => (
            <div
              key={item.value}
              className="rounded-3xl border border-cocoa/5 bg-cream px-5 py-6 text-center shadow-soft"
            >
              <p className="font-display text-2xl font-semibold text-clay">{item.value}</p>
              <p className="mt-1 text-sm text-cocoa-soft">{item.label}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
