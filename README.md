# Sabz Plants

**A small, fast online plant shop built with React: browse, read the details, fill the cart.**

![React 19](https://img.shields.io/badge/React-19-14213d) ![Vite 6](https://img.shields.io/badge/Vite-6-fca311) ![Version 1.0.0](https://img.shields.io/badge/version-1.0.0-14213d)

![The shop with five products](docs/screenshot.png)

## Contents

- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [Getting started](#getting-started)
- [Changing the products](#changing-the-products)
- [Quality](#quality)
- [Known limits](#known-limits)
- [Credits and license](#credits-and-license)

## Overview

Sabz Plants is a single-page shop front with five products. It was made as a React lab exercise and shows the basics in a clean form: components, props, lists, state, events and conditional display. It is meant for learners and for anyone who wants a small, readable React example.

## Features

| Area | What it does |
|---|---|
| Products | One card per product with photo, name and price (`Rs 850`), and a count that is calculated from the list |
| Cart | Item count and total change at once with every click; **Clear cart** returns to 0 items and Rs 0; an empty cart says so |
| Stock | `Out of Stock` with no add button at 0, `Only N left` from 1 to 4, no message from 5 |
| Details | Each card opens and closes its own description, independent of the others |
| Layout | A grid that becomes one column below 600 pixels; the cart stays visible while scrolling |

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
  A --> H[Header]
  A -->|count, total| S[CartSummary]
  S -->|onClear| A
  A -->|products| L[ProductList]
  L -->|name, price, image, stock, description| C[ProductCard]
  C -->|onAdd| L
  L -->|onAdd product| A
```

```text
src/
  App.jsx                  cart state, total, add and clear
  index.css                all styles; --navy and --amber are set once in :root
  main.jsx                 starts React
  data/products.js         the only product list
  components/
    Header.jsx             shop name and tagline
    CartSummary.jsx        count, total, clear button
    ProductList.jsx        product count and grid
    ProductCard.jsx        one product, with its own details state
  assets/fonts/            Fraunces and Figtree with their licenses
```

| Technology | Why |
|---|---|
| React 19 | Components and state |
| Vite 6 | Quick development server and build; works with Node.js 20.18 |
| Plain CSS | Enough for one page, no extra dependency |

The cart lives in memory only, so reloading the page empties it.

## Getting started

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

Add, change or remove an entry in `src/data/products.js`. Every entry needs a unique `id`, plus `name`, `price`, `stock`, `description` and `image`. The cards and the count follow by themselves.

## Quality

- **Tested by hand in the browser:** all six lab tasks, including a temporary sixth product and the layout at 1200, 600, 599 and 375 pixels. There are no automated tests.
- **Reference result:** Money Plant twice and Snake Plant once gives `Cart: 3 items` and `Total: Rs 2900`.
- **Accessibility:** real buttons, alternative texts, visible keyboard focus, `aria-expanded` on the details button.
- **Privacy:** no accounts, no tracking, nothing stored. The browser loads the photos from Flickr's servers.

## Known limits

- There is no checkout or payment.
- Adding to the cart does not reduce the stock and is not limited by it.

## Credits and license

All photos are used under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) and are cropped by the page layout.

| Photo | Author |
|---|---|
| [Money Plant](https://www.flickr.com/photos/94837166@N00/4945352148) | fra-NCIS |
| [Snake Plant](https://www.flickr.com/photos/127365614@N08/44262789012) | ProFlowers.com |
| [Aloe Vera](https://www.flickr.com/photos/95213275@N05/8691912018) | missellyrh |
| [Ceramic Pot](https://www.flickr.com/photos/35589815@N02/3426014447) | Crinklecrankle.com |
| [Cactus Set](https://www.flickr.com/photos/16143699@N00/4384977324) | seantoyer |

Fonts: Fraunces and Figtree, both SIL Open Font License 1.1 (texts in `src/assets/fonts/`).

No license has been chosen for the code yet.
