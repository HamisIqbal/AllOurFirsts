# 🃏 Managing Product Cards — A Simple Guide

Everything you see on the website — every card on the Shop page, the Home page,
and each product's own page — is built from **one single file**:

```
src/data/products.js
```

You will **never** need to touch any other file or write any code. Adding,
editing, and deleting cards all happen by changing small blocks of text inside
that one file.

> **The one idea to remember**
> Inside `products.js` there is a list called `products`. Each card is one
> block that looks like `{ ... }`.
> • **Add** a card → copy a block and fill it in.
> • **Edit** a card → change the values inside an existing block.
> • **Delete** a card → remove the whole block.

---

## 📑 Contents

1. [Before you start (one-time setup)](#1--before-you-start-one-time-setup)
2. [Adding a new card](#2--adding-a-new-card)
3. [The fields explained](#3--the-fields-explained)
4. [Editing an existing card](#4--editing-an-existing-card)
5. [Deleting a card](#5--deleting-a-card)
6. [Where each card shows up](#6--where-each-card-shows-up)
7. [Troubleshooting](#7--troubleshooting)
8. [Blank template to copy](#8--blank-template-to-copy)

---

## 1. ⚙️ Before you start (one-time setup)

You only need **one program**: **Node.js**, version 18 or newer (this is the
same thing that runs the website).

- Download it once from **<https://nodejs.org>** — the **LTS** version is fine.
- You do **not** need Photoshop, Python, or anything else. The photo tool
  (`sharp`) installs itself automatically.

Then, the **first time** you open the project, run this once in the project
folder to install everything:

```
npm install
```

That's the entire setup. You only do this once.

> 💡 **How to open a terminal in the project folder**
> • **Windows:** open the folder in File Explorer → click the address bar →
>   type `cmd` → press **Enter**.
> • **Mac:** right-click the folder → choose **"New Terminal at Folder"**.

---

## 2. ➕ Adding a new card

Adding a card is three steps: **add photos → paste a block → fill it in.**

### Step 2.1 — Add your photos

1. Put your photo files in this folder:
   ```
   public/images/
   ```
2. Use **simple lowercase names with no spaces**, e.g. `first-holiday-1.webp`.
   (`.webp`, `.jpg`, and `.png` all work.)
3. You'll refer to them later starting with `/images/`, like
   `/images/first-holiday-1.webp`.

> 💡 You can use **1, 2, or 3 photos** per card. The **first** photo is the
> cover shown on the card; customers flip through the rest using the ‹ ›
> arrows.

#### ⚡ Then shrink the photos (one command)

Photos straight from a phone or camera are huge and will slow the site down.
After adding images, run this once from the project folder:

```
npm run optimize-images
```

This shrinks oversized photos to a web-friendly size **without cropping**, and
backs up your untouched originals to `_image-originals-backup/`. It is safe to
run any time — already-optimised photos are skipped, so quality never drops by
running it again.

### Step 2.2 — Paste this template

Open `src/data/products.js`, find the `products = [ ... ]` list, and paste the
block below **just before the closing `];`** (i.e. after the last existing
card):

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

> ⚠️ Don't forget the **comma `,`** after the closing `}`.

### Step 2.3 — Fill in your values

Change the values to match your new card (see the next section for what each
field means), then **save the file**. The website updates by itself.

---

## 3. 📋 The fields explained

| Field | What to put | Required? |
|-------|-------------|-----------|
| `id` | A **unique number** no other card uses (e.g. 11, 12, 13…). | ✅ **Yes — must be unique** |
| `title` | The card name shown to customers. | ✅ Yes |
| `description` | The short quote on the card. Use `""` to leave it blank. | Optional |
| `category` | Must be **exactly** one of: `"Firsts"`, `"Milestones"`, `"Real Moments"`. | ✅ Yes |
| `images` | List of photo paths. First one is the cover. 1–3 photos. | ✅ Yes |
| `etsyUrl` | The full link to that item on Etsy. | ✅ Yes |
| `badge` | A small label like `"New"` or `"Bestseller"`. Use `""` for none. | Optional |

### ⚠️ Three rules that prevent problems

1. **Every `id` must be unique.** Two cards sharing an `id` will break the
   links to their pages.
2. **`category` must be spelled exactly** as one of the three options above —
   **capital letters matter.** If it doesn't match, the card still appears
   under the "All Cards" tab but won't show under its own filter tab.
   - *Want a brand-new category tab?* Also add its name to the `CATEGORIES`
     list near the top of `src/data/products.js`.
3. **Each image path must point to a real file** in `public/images/`. A typo
   shows a broken-image icon.

---

## 4. ✏️ Editing an existing card

You don't add anything here — you just change the values on a card that's
already there.

1. Open `src/data/products.js`.
2. Find the card you want to change — **search for its `title`** to jump
   straight to it.
3. Change only the values **inside the quotes**. A few examples:
   ```js
   description: "“My new wording goes here.”",   // fix the quote
   ```
   - **Swap the cover photo** → change the **first** item in the `images` list.
   - **Change which Etsy item it links to** → update `etsyUrl`.
4. **Save the file.** The website updates by itself.

> 🔒 **Leave the `id` alone when editing.**
> Changing a card's `id` changes its page address and breaks any link people
> already have to that card. The `id` must stay the same — **every other field
> is safe to change.**

> 📸 Added **new** photos while editing? Drop them in `public/images/` and run
> `npm run optimize-images` again (see Step 2.1).

---

## 5. ❌ Deleting a card

1. Open `src/data/products.js`.
2. Find the card to remove and select the **whole block** — from its opening
   `{` down to its closing `},`, **including that final comma**:
   ```js
     {
       id: 11,
       title: "First Holiday Together",
       description: "…",
       category: "Milestones",
       images: [
         "/images/first-holiday-1.webp",
       ],
       etsyUrl: "https://www.etsy.com/shop/AllOurFirsts",
       badge: "New",
     },
   ```
3. Delete it and **save**. The card disappears from the whole site
   automatically.

> 💡 **No renumbering needed.** Gaps in the `id` numbers (e.g. 1, 2, 4, 5) are
> completely fine — `id`s only have to be unique, not in order.

> 🧹 **Optional tidy-up:** the deleted card's photos in `public/images/` are now
> unused. You can leave them (they do no harm) or delete those specific files.
> Only delete images you're sure no other card uses.

> ⚠️ **Watch for stray commas.** After deleting, the list should still read as
> clean blocks separated by commas:
> ```js
>   { …card A… },
>   { …card B… },   ← if you delete card B, this whole line goes too
>   { …card C… },
> ```
> If the site shows a **blank page** after a delete, you almost certainly left
> an extra comma or removed one `{` / `}` too many. Undo and try again,
> removing the block from `{` to `},` exactly.

---

## 6. 🗺️ Where each card shows up

You don't configure any of this — it happens automatically:

- **Shop page** — shows **every** card, with working category filter tabs.
- **Home page** — shows the **first 6** cards in the list. Re-order the blocks
  in `products.js` to change which 6 are featured.
- **Product page** — each card gets its own page with a photo gallery, the
  "Purchase on Etsy" button, and a "You may also like" row.

---

## 7. 🛟 Troubleshooting

| What you see | Most likely cause | Fix |
|--------------|-------------------|-----|
| **Blank / white page** | A stray comma, or a missing `{` or `}` after an edit or delete. | Undo your last change and redo it carefully, keeping each block from `{` to `},`. |
| **Broken-image icon** | An image path doesn't match a real file in `public/images/`. | Check the filename and path for typos. Paths start with `/images/`. |
| **Card missing from its filter tab** | `category` is misspelled or wrong capitalisation. | Match it **exactly** to `"Firsts"`, `"Milestones"`, or `"Real Moments"`. |
| **A card's link is broken** | Two cards share the same `id`. | Give every card a unique `id`. |
| **Site feels slow / photos huge** | New photos weren't optimised. | Run `npm run optimize-images`. |

---

## 8. 📄 Blank template to copy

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
