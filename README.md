# Sabz Plants

**An online plant shop built with React: search, compare, read the details and fill a cart that remembers itself.**

![React 19](https://img.shields.io/badge/React-19-14213d) ![Vite 6](https://img.shields.io/badge/Vite-6-fca311) ![Version 2.0.0](https://img.shields.io/badge/version-2.0.0-14213d)

[![Download Sabz-Plants.zip](https://img.shields.io/badge/Download-Sabz--Plants.zip-fca311?style=for-the-badge)](https://github.com/Muhammad-Hanzala103/sabz-plants/releases/latest/download/Sabz-Plants.zip)

![The opening of the shop](docs/screenshot.png)

## Contents

- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [Download and open](#download-and-open)
- [Getting started](#getting-started)
- [Changing the products](#changing-the-products)
- [Quality](#quality)
- [Known limits](#known-limits)
- [Credits and license](#credits-and-license)

## Overview

Sabz Plants is a single-page shop front with five products. It was made as a React lab exercise and then grown into a full shop front: components, props, state, events and conditional display, plus filters, a cart drawer and saved data, without any library besides React.

The tag `lab-simple` keeps the first, minimal version that answers only the lab sheet.

## Features

| Area | What it does |
|---|---|
| Finding | Search by name, filter by category, sort by price or name; the product count always matches what is shown |
| Products | One card per product with photo, name and price (`Rs 850`), and a badge with the number in the cart |
| Details | Each card opens and closes its own description and care facts, independent of the others |
| Stock | `Out of Stock` with no add button at 0, `Only N left` from 1 to 4; nobody can add more than the stock |
| Cart bar | Item count and total stay visible and change with every click; **Clear cart** returns to 0 items and Rs 0 |
| Cart drawer | Change quantities, remove a product, see the total of each line; closes with the button, the Escape key or a click beside it |
| Saved cart | The cart is still there after a reload |
| Care guide | Compares light, water and effort for all plants, built from the same product list |
| Layout | Three, two or one column; one column below 600 pixels |

### Products

| Product | Price (Rs) | Stock |
|---|---|---|
| Money Plant | 850 | 12 |
| Snake Plant | 1200 | 3 |
| Aloe Vera | 600 | 20 |
| Ceramic Pot | 700 | 0 |
| Cactus Set | 950 | 8 |

## Architecture

Data goes down as props, clicks come up as functions. Only `App` holds the cart.

```mermaid
flowchart TD
  D[data/products.js] --> A[App: cart state]
  A <-->|load and save| LS[(localStorage)]
  A --> H[Header]
  A --> HE[Hero]
  A -->|items, count, total| S[CartSummary]
  S --> CD[CartDrawer]
  CD -->|quantity, remove| A
  S -->|clear| A
  A -->|products, cart| L[ProductList: search, filter, sort]
  L --> C[ProductCard: details open or closed]
  C -->|add| A
  A -->|products| G[CareGuide]
  A -->|products| F[Footer: photo credits]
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
    CartDrawer.jsx         the cart with quantities
    Hero.jsx               opening photo and button
    ProductList.jsx        search, filter, sort, count and grid
    ProductCard.jsx        one product, with its own details state
    CareGuide.jsx          comparison of the plants
    Footer.jsx             photo credits
  assets/fonts/            Fraunces and Figtree with their licenses
```

| Technology | Why |
|---|---|
| React 19 | Components and state |
| Vite 6 | Quick development server and build; works with Node.js 20.18 |
| Plain CSS | Enough for one page, no extra dependency |

The cart is an object with a quantity for each product id, such as `{ 1: 2, 2: 1 }`. Count and total are calculated from it and never stored. It is saved in the browser under the key `sabz-plants-cart`.

## Download and open

No installation is needed, only a current browser and an internet connection for the photos.

1. Download [Sabz-Plants.zip](https://github.com/Muhammad-Hanzala103/sabz-plants/releases/latest/download/Sabz-Plants.zip).
2. Unpack it (Windows: right-click, **Extract All**).
3. Open `index.html` in the folder `Sabz-Plants` with a double-click.

To update, replace the folder with the one from the newest release.

## Getting started

This part is for working on the code.

You need [Node.js](https://nodejs.org/) 20 or newer and an internet connection for the product photos.

```bash
npm install
npm run dev
```

Then open the address that is printed, usually <http://localhost:5173>.

| Command | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build in `dist/` |
| `npm run preview` | Serves the production build |
| `npm run lint` | Checks the code with ESLint |

**Common problems**

- *Pictures are missing:* the photos come from `live.staticflickr.com`; check that the network allows it.
- *The page stays blank after an edit:* save the file again or restart `npm run dev`.

## Changing the products

Add, change or remove an entry in `src/data/products.js`. Every entry needs a unique `id`, plus `name`, `price`, `stock`, `category`, `description` and `image`. `care` and `credit` are optional. Cards, count, categories, care guide and photo credits follow by themselves.

## Quality

- **Tested by hand in the browser:** all six lab tasks, including a temporary sixth product, then search, filter, sort, quantities, stock limit, saved cart and drawer, with the layout at 1280, 600, 599 and 375 pixels. There are no automated tests.
- **Reference result:** Money Plant twice and Snake Plant once gives `Cart: 3 items` and `Total: Rs 2900`.
- **Accessibility:** real buttons, alternative texts, visible keyboard focus, announced cart changes, a native dialog for the drawer, and no motion for visitors who ask for less.
- **Privacy:** no accounts and no tracking. Only the cart is stored, in the visitor's own browser. The browser loads the photos from Flickr's servers.

## Known limits

- There is no checkout or payment.
- The stock is a fixed number in the product list; there is no server that lowers it after a sale.

## Credits and license

All photos are used under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) and are cropped by the page layout.

| Photo | Author |
|---|---|
| [Opening photo](https://www.flickr.com/photos/193653073@N07/51441523787) | The Urban Botanist Images |
| [Money Plant](https://www.flickr.com/photos/94837166@N00/4945352148) | fra-NCIS |
| [Snake Plant](https://www.flickr.com/photos/127365614@N08/44262789012) | ProFlowers.com |
| [Aloe Vera](https://www.flickr.com/photos/95213275@N05/8691912018) | missellyrh |
| [Ceramic Pot](https://www.flickr.com/photos/35589815@N02/3426014447) | Crinklecrankle.com |
| [Cactus Set](https://www.flickr.com/photos/16143699@N00/4384977324) | seantoyer |

Fonts: Fraunces and Figtree, both SIL Open Font License 1.1 (texts in `src/assets/fonts/`).

No license has been chosen for the code yet.
