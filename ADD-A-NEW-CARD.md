# How to add a new product card

Every card on the website is built from **one file**:

```
src/data/products.js
```

Inside that file is a list called `products`. Each card is one block that looks
like `{ ... }`. To add a card you **copy a block, change the values, and paste
it into the list.** You never need to touch any other file or any code.

---

## What you need installed

You only need **Node.js** (version 18 or newer) — the same thing that runs the
website. Download it once from <https://nodejs.org> (the "LTS" version is fine).

Then, the very first time you open the project, run this once in the project
folder to install everything:

```
npm install
```

That's it. You do **not** need Photoshop, ImageMagick, Python, or any other
program. The photo optimiser uses a tool called `sharp`, which installs itself
automatically as part of `npm install` (it works out of the box on Windows and
Mac).

> 💡 To open a terminal in the project folder: on Windows, open the folder in
> File Explorer, click the address bar, type `cmd`, and press Enter. On Mac,
> right-click the folder and choose "New Terminal at Folder".

---

## Step 1 — Add your photos

1. Put your photo files in this folder:
   ```
   public/images/
   ```
2. Use simple lowercase names with no spaces, e.g. `first-holiday-1.webp`
   (`.webp`, `.jpg`, and `.png` all work).
3. You will refer to them later as `/images/first-holiday-1.webp`
   (always start the path with `/images/`).

> 💡 You can add 1, 2, or 3 photos per card. The **first** photo is the cover
> shown on the card; customers flip through the rest with the ‹ › arrows.

### ⚡ Optimise your new photos (one command)

Photos straight from a phone or camera are huge and will make the site slow.
After adding new images to `public/images`, run this once from the project
folder:

```
npm run optimize-images
```

This shrinks any oversized photo to a web-friendly size **without cropping it**
(the whole picture is kept) and backs up your untouched originals to
`_image-originals-backup/`. It is safe to run any time — photos that are already
optimised are skipped, so nothing loses quality by running it again.

---

## Step 2 — Copy this template

Open `src/data/products.js`, find the `products = [ ... ]` list, and paste the
block below **just before the closing `];`** (after the last existing card).

```js
  {
    id: 11,
    title: "First Holiday Together",
    description:
      "“Sand in our shoes and not a care in the world — our very first trip away.”",
    category: "Milestones",
    images: [
      "/images/first-holiday-1.webp",
      "/images/first-holiday-2.webp",
      "/images/first-holiday-3.webp",
    ],
    etsyUrl: "https://www.etsy.com/shop/AllOurFirsts",
    badge: "New",
  },
```

(Don't forget the comma `,` after the closing `}` if other cards follow.)

---

## Step 3 — Change the values

| Field         | What to put                                                                 | Required? |
|---------------|------------------------------------------------------------------------------|-----------|
| `id`          | A **unique number** no other card uses (e.g. 11, 12, 13…).                    | ✅ Yes — must be unique |
| `title`       | The card name shown to customers.                                            | ✅ Yes |
| `description` | The short quote on the card. Use `""` to leave it blank.                      | Optional |
| `category`    | Must be **exactly** one of: `"Firsts"`, `"Milestones"`, `"Real Moments"`.     | ✅ Yes |
| `images`      | List of photo paths. First one is the cover. 1–3 photos.                      | ✅ Yes |
| `etsyUrl`     | The full link to that item on Etsy.                                          | ✅ Yes |
| `badge`       | A small label like `"New"` or `"Bestseller"`. Use `""` for no badge.          | Optional |

---

## ⚠️ Three rules that avoid problems

1. **Every `id` must be unique.** Two cards with the same `id` will break the
   links to their pages.
2. **`category` must be spelled exactly** as one of the three options above
   (capital letters matter). If it doesn't match, the card still shows under the
   "All Cards" tab but won't appear under its own filter tab.
   - *Want a brand-new category tab?* Also add its name to the `CATEGORIES`
     list near the top of `src/data/products.js`.
3. **Each image path must point to a real file** in `public/images/`. A typo
   shows a broken-image icon.

---

## Where the card appears automatically

You don't configure any of this — it just happens:

- **Shop page** — shows **every** card, with working category filter tabs.
- **Home page** — shows the **first 6** cards in the list (re-order the blocks
  to change which 6 are featured).
- **Product page** — each card gets its own page with a photo gallery, the
  "Purchase on Etsy" button, and a "You may also like" row.

---

## Blank template (copy-paste and fill in)

```js
  {
    id: ,
    title: "",
    description: "",
    category: "",
    images: [
      "/images/",
    ],
    etsyUrl: "",
    badge: "",
  },
```
