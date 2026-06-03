import { useState } from "react";
import PageHeader from "../components/PageHeader";

// ▸ The address your contact form should send to. Change this to your own.
const CONTACT_EMAIL = "hello@allourfirsts.com";

export default function Contact() {
  return (
    <>
      <PageHeader
        eyebrow="Say hello"
        title="We'd love to"
        highlight="hear from you"
        subtitle="Questions, custom requests, or a special moment you'd love to capture? Send us a message and we'll get right back to you."
      />

      <section className="bg-cream py-16 sm:py-20">
        <div className="section-wrap grid gap-10 lg:grid-cols-5">
          {/* Contact details */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-semibold text-cocoa">Get in touch</h2>
            <p className="mt-3 leading-relaxed text-cocoa-soft">
              The quickest way to shop is straight through our Etsy store, but
              for anything else we&apos;re only a message away.
            </p>

            <div className="mt-8 space-y-4">
              <ContactCard
                icon={<MailIcon className="h-5 w-5" />}
                title="Email us"
                line={CONTACT_EMAIL}
                href={`mailto:${CONTACT_EMAIL}`}
              />
              <ContactCard
                icon={<ShopIcon className="h-5 w-5" />}
                title="Shop on Etsy"
                line="Browse & checkout securely"
                href="https://www.etsy.com/shop/AllOurFirsts"
                external
              />
              <ContactCard
                icon={<ClockIcon className="h-5 w-5" />}
                title="Response time"
                line="Usually within 1–2 days"
              />
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-ivory py-20 sm:py-24">
        <div className="section-wrap">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.18em] text-sage-dark">
              Good to know
            </span>
            <h2 className="mt-3 text-3xl font-semibold text-cocoa sm:text-4xl">
              Frequently asked questions
            </h2>
          </div>

          <div className="mx-auto mt-10 max-w-3xl space-y-4">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-3xl border border-cocoa/5 bg-cream p-6 shadow-soft"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-cocoa">
                  {f.q}
                  <PlusIcon className="h-5 w-5 text-clay transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-cocoa-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------- contact form (opens the visitor's email app, no backend) ---------- */
function ContactForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = data.get("name") || "";
    const email = data.get("email") || "";
    const message = data.get("message") || "";

    const subject = encodeURIComponent(`New message from ${name}`);
    const body = encodeURIComponent(
      `${message}\n\n— ${name}\nReply to: ${email}`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-4xl border border-cocoa/5 bg-ivory p-7 shadow-soft sm:p-9"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" name="name" type="text" placeholder="Jamie" required />
        <Field label="Email" name="email" type="email" placeholder="you@email.com" required />
      </div>

      <div className="mt-5">
        <label className="mb-1.5 block text-sm font-semibold text-cocoa" htmlFor="message">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Tell us a little about what you're looking for…"
          className="w-full rounded-2xl border border-cocoa/10 bg-cream px-4 py-3 text-cocoa placeholder:text-cocoa-soft/60 transition-colors focus:border-clay focus:outline-none focus:ring-2 focus:ring-clay/30"
        />
      </div>

      <button type="submit" className="btn-primary mt-6 w-full sm:w-auto">
        Send message
        <ArrowIcon className="h-4 w-4" />
      </button>

      {sent && (
        <p className="mt-4 rounded-2xl bg-sage/15 px-4 py-3 text-sm text-sage-dark">
          Thank you! Your email app should have opened — just hit send and
          we&apos;ll be in touch soon. ♥
        </p>
      )}
    </form>
  );
}

function Field({ label, name, type, placeholder, required }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold text-cocoa" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-2xl border border-cocoa/10 bg-cream px-4 py-3 text-cocoa placeholder:text-cocoa-soft/60 transition-colors focus:border-clay focus:outline-none focus:ring-2 focus:ring-clay/30"
      />
    </div>
  );
}

function ContactCard({ icon, title, line, href, external }) {
  const inner = (
    <div className="flex items-center gap-4 rounded-3xl border border-cocoa/5 bg-ivory p-5 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-clay/10 text-clay">
        {icon}
      </span>
      <div>
        <p className="text-sm font-bold text-cocoa">{title}</p>
        <p className="text-sm text-cocoa-soft">{line}</p>
      </div>
    </div>
  );

  if (!href) return inner;
  return (
    <a
      href={href}
      className="block"
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {inner}
    </a>
  );
}

const faqs = [
  {
    q: "How do I place an order?",
    a: "Every keepsake checks out securely through our Etsy shop. Just tap any design and you'll be taken straight to its listing.",
  },
  {
    q: "Can I request a custom keepsake?",
    a: "Absolutely — custom pieces are our favourite. Send us a message above with what you have in mind and we'll help bring it to life.",
  },
  {
    q: "How long does delivery take?",
    a: "As each piece is handmade, timing varies a little. You'll find the most up-to-date processing and shipping times on the Etsy listing.",
  },
  {
    q: "Where do you ship?",
    a: "Shipping options are shown at checkout on Etsy. If you don't see your country listed, just message us and we'll do our best.",
  },
];

/* ---------- inline icons ---------- */
function MailIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}
function ShopIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M4 4h16l-1 5a3 3 0 01-6 0 3 3 0 01-6 0L4 4z" />
      <path d="M5 9v10a1 1 0 001 1h12a1 1 0 001-1V9" />
    </svg>
  );
}
function ClockIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}
function PlusIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" className={className}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}
function ArrowIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
