# AllOurFirsts 🍼

A clean, fast, fully responsive website built with **React + Vite + Tailwind CSS**.
There is **no backend, no database, no login** — every product card simply links to
its Etsy listing. Adding, editing, and removing products is done by editing **one
simple file**, so no admin panel is needed.

---

## 🚀 Running the website on your computer

You only need this once: install [Node.js](https://nodejs.org) (the “LTS” version).

Then, inside this project folder, open a terminal and run:

```bash
npm install      # download the tools (only needed the first time)
npm run dev      # start the website locally
```

Your terminal will show a link like `http://localhost:5173` — open it in your browser.

To create the final files to upload to your web host:

```bash
npm run build    # creates a "dist" folder ready to publish
```

---

## ✏️ Adding, editing, or deleting products (the only file you touch)

Open this file:

```
src/data/products.js
```

Each product looks like this:

```js
{
  id: 9,
  title: "First Steps Frame",
  description: "A keepsake frame for those wobbly first steps.",
  category: "Firsts",
  images: [
    "/images/first-steps-1.jpg",
    "/images/first-steps-2.jpg",
    "/images/first-steps-3.jpg",
  ],
  etsyUrl: "https://www.etsy.com/listing/123456789",
  badge: "New",
}
```

- **Add a product** → copy a block, paste it, change the values (give it a new `id`).
- **Edit a product** → change the words inside the block.
- **Delete a product** → remove the whole block.

The website updates automatically — the cards are built from this list.

> **Clicking a card opens that product's own page**, where the customer can
> browse all the photos in `images` and tap a big **Buy on Etsy** button.
> The **first** photo in `images` is the cover shown on the card.

> **Browse photos right on the card:** when a product has 2+ photos, hovering
> the card image shows ‹ › arrows so customers can flip through them without
> leaving the page. This works automatically for every card.

> **Category filter tabs:** the Shop page shows tabs (All Cards · Firsts ·
> Milestones · Real Moments · Custom Cards). A card appears under a tab when its
> `category` matches. To add or rename tabs, edit the `CATEGORIES` list at the
> top of `src/data/products.js`.

---

## 📄 The four pages

The site now has four separate pages, linked from the top menu:

| Page            | Address      | File                  |
|-----------------|--------------|-----------------------|
| Home            | `#/`         | `src/pages/Home.jsx`    |
| Shop Collection | `#/shop`     | `src/pages/Shop.jsx`    |
| Our Story       | `#/story`    | `src/pages/Story.jsx`   |
| Contact         | `#/contact`  | `src/pages/Contact.jsx` |

The `#/...` in the address keeps everything in one `index.html`, so there is
**nothing to configure on your web host** — just upload the `dist` folder.

**Your contact email:** open `src/pages/Contact.jsx` and change the line near
the top that says `const CONTACT_EMAIL = "hello@allourfirsts.com";` to your own
address. The contact form opens the visitor's email app addressed to you (no
backend needed).

---

## 🖼️ Adding your own photos

1. Put your photo files inside the **`public/images/`** folder
   (for example `public/images/first-steps-1.jpg`).
2. In `products.js`, add each photo to the `images` list,
   always starting with `/images/`:

```js
images: [
  "/images/first-steps-1.jpg",
  "/images/first-steps-2.jpg",
],
```

> The placeholder images that came with the project (the `.svg` files that say
> “REPLACE WITH YOUR PHOTO”) can be deleted once you’ve added your own.

---

## 📁 Project structure

```
allourfirsts/
├─ public/
│  └─ images/            ← your product photos go here
├─ src/
│  ├─ components/        ← reusable building blocks
│  │  ├─ Navbar.jsx
│  │  ├─ Hero.jsx
│  │  ├─ PageHeader.jsx
│  │  ├─ ProductCard.jsx
│  │  ├─ ProductsGrid.jsx
│  │  ├─ About.jsx
│  │  └─ Footer.jsx
│  ├─ data/
│  │  └─ products.js     ← ⭐ edit your products here
│  ├─ pages/            ← the four pages of the site
│  │  ├─ Home.jsx        ← #/
│  │  ├─ Shop.jsx        ← #/shop        (Shop Collection)
│  │  ├─ Story.jsx       ← #/story       (Our Story)
│  │  ├─ Contact.jsx     ← #/contact     (Contact)
│  │  └─ Product.jsx     ← #/product/1   (one page per product)
│  ├─ useRoute.js        ← tiny page router (no extra libraries)
│  ├─ App.jsx
│  ├─ main.jsx
│  └─ index.css
├─ index.html
├─ tailwind.config.js
├─ vite.config.js
└─ package.json
```

---

## 💡 Want to preview without installing anything?

Open **`preview.html`** (included in this folder) directly in your browser to see the
exact design. It’s a static snapshot for previewing only — the real, editable site is
the React project you run with `npm run dev`.
```
