// ============================================================================
//  PRODUCTS  —  THIS IS THE ONLY FILE YOU NEED TO EDIT
// ============================================================================
//
//  Every card on the website is created from the list below.
//
//  ➕  TO ADD A CARD:    copy a block { ... }, paste it, change the values.
//  ✏️  TO EDIT A CARD:   change the title / description / images / etsyUrl.
//  ❌  TO DELETE A CARD: delete the whole { ... } block.
//
//  Each card needs:
//    id           a unique number (no two cards share the same id)
//    title        the product name shown on the card
//    description  the short quote shown on the card & product page (optional)
//    category     which filter tab it belongs to (see CATEGORIES below)
//    images       a list of photos. The FIRST photo is the cover on the card;
//                 customers can flip through the rest with the ‹ › arrows.
//    etsyUrl      the full link to that product on Etsy
//    badge        small label like "New" or "Bestseller" (optional — "" to hide)
//
//  The "Product details" shown on every product page are the same for all
//  cards, so they live once in PRODUCT_DETAILS below. Edit them there.
//
//  ⭐  The HOME page shows the FIRST 6 cards in this list; the SHOP page shows
//      all of them. Re-order the blocks to change which 6 are featured.
// ============================================================================

// The filter tabs shown above the collection. "All Cards" always shows
// everything; the rest must match a product's `category` exactly.
export const CATEGORIES = ["All Cards", "Firsts", "Milestones", "Real Moments"];

// The "Product details" box shown on every product page.
export const PRODUCT_DETAILS = [
  { label: "Size", value: "5x7 inches" },
  { label: "Materials", value: "Premium textured cardstock (300gsm)" },
  { label: "Interior", value: "Blank inside for your personal message" },
  { label: "Packaging", value: "Luxury matching envelope included" },
];

export const products = [
  {
    id: 1,
    title: "First Time I Saw You",
    description:
      "“Do you remember exactly where we were standing? I do. It was the moment my world shifted on its axis, and everything suddenly made sense.”",
    category: "Firsts",
    images: [
      "/images/first-time-i-saw-you-1.webp",
      "/images/first-time-i-saw-you-2.webp",
      "/images/first-time-i-saw-you-3.webp",
    ],
    etsyUrl: "https://www.etsy.com/",
    badge: "",
  },
  {
    id: 2,
    title: "First Date",
    description:
      "“Nervous smiles across the table. Conversing until the place closed down. I knew then that one date would never be enough.”",
    category: "Firsts",
    images: [
      "/images/first-date-1.webp",
      "/images/first-date-2.webp",
      "/images/first-date-3.webp",
    ],
    etsyUrl: "https://www.etsy.com/",
    badge: "",
  },
  {
    id: 3,
    title: "First Kiss",
    description:
      "“That breathless second before our lips met. The electric rush that followed. A tiny moment in time that changed the course of everything.”",
    category: "Firsts",
    images: [
      "/images/first-kiss-1.webp",
      "/images/first-kiss-2.webp",
      "/images/first-kiss-3.webp",
    ],
    etsyUrl: "https://www.etsy.com/",
    badge: "",
  },
  {
    id: 4,
    title: "First I Love You",
    description:
      "“Three words that sat on the tip of my tongue for weeks. Saying them out loud was terrifying, but hearing you say them back was home.”",
    category: "Firsts",
    images: [
      "/images/first-i-love-you-1.webp",
      "/images/first-i-love-you-2.webp",
      "/images/first-i-love-you-3.webp",
    ],
    etsyUrl: "https://www.etsy.com/",
    badge: "",
  },
  {
    id: 5,
    title: "First Argument",
    description:
      "“We didn't walk away. We stayed, we listened, and we figured it out. That's when I knew this was real.”",
    category: "Real Moments",
    images: [
      "/images/first-argument-1.webp",
      "/images/first-argument-2.webp",
      "/images/first-argument-3.webp",
    ],
    etsyUrl: "https://www.etsy.com/",
    badge: "",
  },
  {
    id: 6,
    title: "Long Distance",
    description:
      "“Miles and time zones couldn't change a thing. Counting down the days until we don't have to say goodbye at airports anymore.”",
    category: "Real Moments",
    images: [
      "/images/long-distance-1.webp",
      "/images/long-distance-2.webp",
      "/images/long-distance-3.webp",
    ],
    etsyUrl: "https://www.etsy.com/",
    badge: "",
  },
  {
    id: 7,
    title: "Reconnection",
    description:
      "“Life gets loud, and sometimes we drift. But finding our way back to each other, to this quiet space that belongs only to us, is everything.”",
    category: "Real Moments",
    images: [
      "/images/reconnection-1.webp",
      "/images/reconnection-2.webp",
      "/images/reconnection-3.webp",
    ],
    etsyUrl: "https://www.etsy.com/",
    badge: "",
  },
  {
    id: 8,
    title: "Moving In",
    description:
      "“Cardboard boxes, takeout on the floor, and fighting over closet space. It's chaotic, it's messy, but it's finally our home.”",
    category: "Milestones",
    images: [
      "/images/moving-in-1.webp",
      "/images/moving-in-2.webp",
      "/images/moving-in-3.webp",
    ],
    etsyUrl: "https://www.etsy.com/",
    badge: "",
  },
  {
    id: 9,
    title: "Engagement",
    description:
      "“A single question that holds the promise of forever. Of all the paths my life could have taken, I am so glad it led me to you.”",
    category: "Milestones",
    images: [
      "/images/engagement-1.webp",
      "/images/engagement-2.webp",
      "/images/engagement-3.webp",
    ],
    etsyUrl: "https://www.etsy.com/",
    badge: "",
  },
  {
    id: 10,
    title: "Anniversary",
    description:
      "“Another year of growing, learning, and choosing each other every single day. The big moments are beautiful, but doing life with you is my favorite part.”",
    category: "Milestones",
    images: [
      "/images/anniversary-1.webp",
      "/images/anniversary-2.webp",
      "/images/anniversary-3.webp",
    ],
    etsyUrl: "https://www.etsy.com/",
    badge: "",
  },
];

/** Small helper so the rest of the site always has a usable list of photos. */
export function productImages(product) {
  if (product.images && product.images.length) return product.images;
  if (product.image) return [product.image]; // backwards-compatible fallback
  return [];
}
