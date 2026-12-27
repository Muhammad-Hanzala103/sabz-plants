# Sabz Plants

**An online plant shop built with React: find the right plant for your light, fill a cart that remembers itself, and place an order.**

![React 19](https://img.shields.io/badge/React-19-14213d) ![Vite 6](https://img.shields.io/badge/Vite-6-fca311) ![Plain CSS](https://img.shields.io/badge/CSS-plain-14213d) ![Version 3.0.0](https://img.shields.io/badge/version-3.0.0-fca311)

[![Download Sabz-Plants.zip](https://img.shields.io/badge/Download-Sabz--Plants.zip-fca311?style=for-the-badge)](https://github.com/Muhammad-Hanzala103/sabz-plants/releases/latest/download/Sabz-Plants.zip)

![The opening of the shop on a desktop screen](docs/screenshot.jpg)

## Contents

- [Overview](#overview)
- [Features](#features)
- [Screens](#screens)
- [Architecture](#architecture)
- [Download and open](#download-and-open)
- [Working on the code](#working-on-the-code)
- [Changing the shop](#changing-the-shop)
- [Quality](#quality)
- [Known limits](#known-limits)
- [Versions](#versions)
- [Contributing](#contributing)
- [Credits and license](#credits-and-license)

## Overview

Sabz Plants is a shop on a single page with five products. It began as a React lab exercise on components, props, state, events and conditional display. Every requirement of that exercise is still met word for word and is checked by a test of its own. Around it grew the rest of a shop: search, a plant finder, a cart drawer, orders with a receipt, and layouts from small phones to wide desktops.

It is useful for two kinds of readers:

- **Visitors** see how a small shop can help somebody choose: the light in the room decides, not the name of the plant.
- **People who learn React** find a complete page in a few short files, with React as the only library that is shipped.

It is a practice shop. Nothing is sent and nothing is charged.

## Features

### Finding a product

| Feature | What it does |
|---|---|
| Search | Looks through names, categories and descriptions while you type |
| Categories | Leafy plants, succulents, pots; the buttons come from the product list |
| Sorting | Featured, price in both directions, name |
| Count | `Showing N products` is always calculated from what is on the page |
| Plant finder | Asks how much light the room gets and shows the plants that suit it, with a tip |
| Nothing found | Says so and offers one button that shows everything again |

### Products

| Feature | What it does |
|---|---|
| Card | Photo, name, price (`Rs 850`) and a badge with the number in the cart |
| Details | Each card opens its own description and watering advice, independent of the others |
| Stock | `Out of Stock` and no add button at 0, `Only N left` from 1 to 4 |
| Stock limit | Nobody can add more than there is; the button then says `All in your cart` |

### Cart and order

| Feature | What it does |
|---|---|
| Cart bar | `Cart: N items` and `Total: Rs X` stay in sight and follow every click |
| Clear cart | Back to 0 items and Rs 0, with an **Undo** button that stays until it is used, dismissed or something new is added |
| Cart drawer | Change quantities, remove products, see the total of each line |
| Order | **Place order** empties the cart and shows a receipt |
| Saved cart | The cart is still there after a reload |

### The five products

| Product | Price (Rs) | Stock | Light |
|---|---|---|---|
| Money Plant | 850 | 12 | Dim or bright |
| Snake Plant | 1200 | 3 | Dim or bright |
| Aloe Vera | 600 | 20 | Bright or sunny |
| Ceramic Pot | 700 | 0 | |
| Cactus Set | 950 | 8 | Sunny |

## Screens

| Collection | Phone |
|---|---|
| ![The collection with two products in the cart](docs/collection.jpg) | ![The first screen on a phone](docs/phone.jpg) |

## Architecture

Data goes down as props, clicks come up as functions. Only `App` holds the cart.

```mermaid
flowchart TD
  D[data/products.js] --> A[App: cart state]
  A <-->|load and save| LS[(localStorage)]
  A --> H[Header]
  A -->|items, count, total| S[CartSummary]
  S -->|clear| A
  S --> CD[CartDrawer]
  CD -->|quantity, remove, order| A
  A -->|after clearing| U[UndoMessage]
  U -->|undo| A
  A --> HE[Hero]
  A -->|products| L[ProductList: search, filter, sort]
  L --> C[ProductCard: details open or closed]
  C -->|add| A
  A -->|products| P[PlantFinder: chosen light]
  P -->|add| A
  A --> T[CareTips]
  A --> F[Footer]
```

```text
src/
  App.jsx                  cart state, totals and the functions that change the cart
  cartStorage.js           reads and saves the cart
  index.css                all styles; --navy and --amber are set once in :root
  main.jsx                 starts React
  data/products.js         the only product list
  components/
    Header.jsx             shop name and tagline
    CartSummary.jsx        count, total, clear and view buttons
    CartDrawer.jsx         the cart with quantities, and the receipt
    UndoMessage.jsx        brings a cleared cart back
    Hero.jsx               opening scene
    ProductList.jsx        search, filter, sorting, count and grid
    ProductCard.jsx        one product, with its own details state
    PlantFinder.jsx        plants for the light of the room
    CareTips.jsx           three habits
    Footer.jsx             photo credits
  assets/fonts/            Fraunces and Figtree with their licenses
tests/
  lab.test.jsx             one test for every requirement of the exercise
  shop.test.jsx            everything beyond it
```

| Technology | Why |
|---|---|
| React 19 | Components and state |
| Vite 6 | Quick development server and build; works with Node.js 20.18 |
| Plain CSS | Enough for one page, no further dependency |
| Vitest and Testing Library | Tests click the page as a visitor would (development only) |

**Where the data is kept.** The cart is an object with a quantity for each product id, such as `{ 1: 2, 2: 1 }`. Count and total are calculated from it and never stored, so they cannot disagree with it. The browser keeps the cart under the key `sabz-plants-cart`. Broken saved data is ignored.

## Download and open

No installation is needed, only a current browser and an internet connection for the photos.

1. Download [Sabz-Plants.zip](https://github.com/Muhammad-Hanzala103/sabz-plants/releases/latest/download/Sabz-Plants.zip).
2. Unpack it (Windows: right-click, **Extract All**).
3. Open `index.html` in the folder `Sabz-Plants` with a double-click.

To update, replace the folder with the one from the newest release.

## Working on the code

You need [Node.js](https://nodejs.org/) 20.18 or a newer 20 release, [Git](https://git-scm.com/) and an internet connection for the photos.

```bash
git clone https://github.com/Muhammad-Hanzala103/sabz-plants.git
cd sabz-plants
npm install
npm run dev
```

Then open the address that is printed, usually <http://localhost:5173>. There is nothing to configure: no accounts, keys or settings files.

| Command | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm test` | Runs all tests once |
| `npm run lint` | Checks the code with ESLint |
| `npm run build` | Production build in `dist/` |
| `npm run preview` | Serves the production build |

**Releasing.** Raise the version in `package.json`, run the tests and the build, put the content of `dist/` into a folder `Sabz-Plants`, zip it as `Sabz-Plants.zip` and attach it to a new GitHub release. The name stays the same, so the download link always leads to the newest version.

**Common problems**

| Problem | Solution |
|---|---|
| Pictures are missing | They come from `images.unsplash.com`; check that the network allows it |
| The page stays blank after an edit | Save the file again or restart `npm run dev` |
| The port is in use | Vite takes the next free one and prints its address |

## Changing the shop

**Products.** Add, change or remove an entry in `src/data/products.js`. Every entry needs a unique `id`, plus `name`, `price`, `stock`, `category`, `description` and `image`. `care` is optional; with it, the product also appears in the plant finder. Cards, count, categories and layout follow by themselves.

**Colours.** `--navy` and `--amber` at the top of `src/index.css` colour the header, the buttons and everything else.

## Quality

| Area | State |
|---|---|
| Tests | 24 automated tests: every requirement of the exercise, then search, stock limit, drawer, undo, order, plant finder and saved cart |
| Reference result | Money Plant twice and Snake Plant once gives `Cart: 3 items` and `Total: Rs 2900` |
| Layout | Measured at 14 widths from 320 to 1920 pixels in Microsoft Edge: no sideways scrolling, one column below 600. Browser text up to 200 % stays readable and complete |
| Accessibility | Usable with the keyboard alone, visible focus, buttons that name their product, spoken cart changes, text contrast of at least 5.4 to 1 in the pairs that were calculated, no motion for visitors who ask for less |
| Privacy | No accounts, no tracking. Only the cart is stored, in the visitor's own browser. The photos are loaded from Unsplash's servers |

## Known limits

- An order is only shown, not sent. There is no payment.
- The stock is a fixed number in the product list and does not go down after an order.
- The photos need an internet connection.
- It was tested in Microsoft Edge, not with a screen reader, on a real phone or in other browsers.

## Versions

| Version | What changed |
|---|---|
| 3.0.0 | New design with one series of studio photos, plant finder, care habits, orders with receipt, undo, automated tests |
| 2.0.0 | Search, filters, sorting, cart drawer, saved cart, download |
| `lab-simple` (tag) | The first, minimal version that answers only the exercise |

## Contributing

This is a personal study project, so changes from outside are not planned. Mistakes can be reported as an issue.

## Credits and license

**Photos**, all under the [Unsplash License](https://unsplash.com/license):

- [feey](https://unsplash.com/@feeypflanzen): opening scene, Money Plant, Snake Plant, Aloe Vera, Ceramic Pot, care section
- [Mathias Reding](https://unsplash.com/@matreding): Cactus Set, tinted to match the series

**Fonts:** Fraunces and Figtree, both under the SIL Open Font License 1.1 (texts in `src/assets/fonts/`).

**Code:** no license has been chosen yet, so all rights stay with the owner.

**Owner:** [Muhammad-Hanzala103](https://github.com/Muhammad-Hanzala103)
