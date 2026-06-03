import storyMain from "../assets/firstkiss/firstkissimge1.webp";
import storySecondary from "../assets/FirstTimeISawYou/firsttimeisawyou1.webp";

// The brand story — shown on the Home teaser and in full on the Our Story page.
const storyParagraphs = [
  "We started AllOurFirsts because we realised the greeting card aisle was missing something fundamental: the truth. The raw, beautiful, and sometimes messy truth of what it means to love someone and build a life with them.",
  "We don't just celebrate the grand declarations or the flawless anniversaries. We celebrate the day you finally moved in and argued over closet space. We celebrate the first time you stayed up until 3 AM talking about nothing at all. We celebrate the long-distance countdowns and the quiet reconnections after a hard week.",
  "Our cards are designed to be keepsakes — meant to be tucked into memory boxes, framed on bedside tables, and saved for a lifetime.",
];

// The people behind the shop (from our Etsy shop's About page).
const team = [
  {
    name: "Khalid",
    role: "Owner",
    initials: "K",
    bio: "A technology leader known for turning strategic vision into reality. Today Khalid channels that experience into building a small business on Etsy — a passion for creating something truly his own.",
  },
  {
    name: "Mobashir Hossen",
    role: "Marketer & Assistant",
    initials: "MH",
    bio: "Looks after our Etsy listings and keeps the shop running smoothly, so every keepsake is easy to find and order.",
  },
];

export default function About({ showCta = false, showTeam = false, bg = "bg-ivory" }) {
  // A surface colour that always contrasts with the section background.
  const surface = bg === "bg-cream" ? "bg-ivory" : "bg-cream";

  return (
    <section id="story" className={`relative overflow-hidden ${bg} py-20 sm:py-28`}>
      <div className="section-wrap">
        {/* ---------- Heading ---------- */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.18em] text-sage-dark">
            Our Story
          </span>
          <h2 className="mt-3 text-3xl font-semibold leading-tight text-cocoa sm:text-4xl">
            Relationships aren&apos;t built on big moments alone —{" "}
            <span className="italic text-cocoa-soft">
              but the small ones we never forget.
            </span>
          </h2>
        </div>

        {/* ---------- Offset two-image collage ---------- */}
        <div className="relative mx-auto mt-12 max-w-4xl">
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
            <div
              className={`aspect-[4/3] overflow-hidden rounded-4xl border border-cocoa/5 ${surface} shadow-lift`}
            >
              <img
                src={storyMain}
                alt="A couple sharing a quiet first together"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div
              className={`aspect-[4/3] overflow-hidden rounded-4xl border border-cocoa/5 ${surface} shadow-lift sm:mt-12`}
            >
              <img
                src={storySecondary}
                alt="A couple close together, smiling"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="absolute -bottom-5 left-1/2 hidden -translate-x-1/2 rounded-3xl bg-clay px-6 py-4 text-center text-ivory shadow-lift sm:block">
            <p className="font-display text-2xl font-semibold">100% handmade</p>
            <p className="text-sm text-ivory/80">crafted just for you</p>
          </div>
        </div>

        {/* ---------- Story prose ---------- */}
        <div className="mx-auto mt-16 max-w-2xl space-y-5 text-center leading-relaxed text-cocoa-soft">
          {storyParagraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        {/* Optional buttons (used as a teaser on the Home page) */}
        {showCta && (
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="#/story" className="btn-primary w-full sm:w-auto">
              Read our full story
            </a>
            <a href="#/shop" className="btn-ghost w-full sm:w-auto">
              Shop the keepsakes
            </a>
          </div>
        )}

        {/* ---------- Meet the makers ---------- */}
        {showTeam && (
          <div className="mt-20">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-[0.18em] text-sage-dark">
                Behind the shop
              </span>
              <h3 className="mt-3 text-2xl font-semibold text-cocoa sm:text-3xl">
                Meet the makers
              </h3>
            </div>

            <div className="mx-auto mt-10 grid max-w-4xl gap-6 sm:grid-cols-2">
              {team.map((member) => (
                <div
                  key={member.name}
                  className={`flex gap-5 rounded-4xl border border-cocoa/5 ${surface} p-6 shadow-soft sm:p-7`}
                >
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-clay/10 font-display text-xl font-semibold text-clay">
                    {member.initials}
                  </span>
                  <div>
                    <p className="text-lg font-bold text-cocoa">{member.name}</p>
                    <p className="text-sm font-semibold uppercase tracking-wide text-clay">
                      {member.role}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-cocoa-soft">
                      {member.bio}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-8 text-center text-sm text-cocoa-soft">
              Find every keepsake in our{" "}
              <a
                href="https://www.etsy.com/shop/AllOurFirsts"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-clay underline-offset-2 hover:underline"
              >
                Etsy shop
              </a>
              .
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
