# food-client: the GhostChef customer web app

food-client is the customer web app of [GhostChef](https://github.com/mkhinini-motaz/ghostchef), a food-ordering platform I started in 2019. It was written between 2019 and 2023 (389 commits). I wrote almost all of it by hand, before I used coding agents; the first 7 commits are by another developer. A restaurant I co-founded took its orders through GhostChef from December 2021 to October 2023.

The other parts of the system:

- [Food](https://github.com/mkhinini-motaz/Food): the Laravel API this app calls
- [food-shop](https://github.com/mkhinini-motaz/food-shop): shop back office
- [food-ws](https://github.com/mkhinini-motaz/food-ws): realtime server
- [deliveryapp](https://github.com/mkhinini-motaz/deliveryapp): delivery (rider) app
- [ghostclient](https://github.com/mkhinini-motaz/ghostclient): customer phone app

## What it does

Routes are in `src/Router.js`.

- **Browse**
  - Home page with the list of categories, and a page per shop (`/shop/:shopId`) with its menu.
  - Product cards with option groups and options.
  - Two menu pages (`/menu/1`, `/menu/2`) that update live when the shop changes its menu or its menu language, through a Socket.IO connection to food-ws.
  - An about page.
- **Cart and checkout**
  - Add products with options, change quantities, add a note to the order.
  - Choose delivery, take away or on site.
  - Pick the delivery address on a Google map and get the delivery cost from the API.
  - Apply a promo code, see the total and submit the order.
- **Account**
  - Register (with an optional invite code in the URL), log in, reset the password with a one-time code sent by SMS, update the profile and password.
  - Order history with a coloured status for each order.
- **Loyalty**: loyalty points, loyalty actions, available promo codes and a copyable invite link.
- **Languages**: French, English, Arabic and two Tunisian variants (Arabic and French); right-to-left layout for the Arabic ones (`src/i18n`).
- **Other**: an install prompt for the PWA, Google Analytics, a sitemap script, and a shop-user login page at `/shop/login`.

## Stack

- React 17 (Create React App, `react-scripts` 3.4.1), JavaScript
- Redux 4 with `react-redux` 7, `redux-thunk` and `redux-persist` 6
- Material UI 4 (`@material-ui/core`, icons, lab, pickers), Bootstrap 4
- `react-router` 5, `axios` 0.19, `socket.io-client` 4
- `@react-google-maps/api` 2, `react-otp-input`, `react-input-mask`, `react-ga`

## Layout

```
src/pages/        client pages: home, cart, auth, orders, menus, loyalty
src/components/   auth, cart, category, product, order, loyalty, shop, common
src/store/        Redux actions and reducers
src/layout/       app bar, side drawer, footer, page layouts
src/i18n/         translations (fr, en, ar, tnar, tnfr)
src/constants/    order statuses, types, shop settings
src/middleware/   axios setup
public/           HTML, manifest, service worker, sitemap
```

## Running it

```
npm install
npm start          # development server
npm run build      # production build
npm run sitemap    # rebuild the sitemap
npm test
```

The app expects the API from [Food](https://github.com/mkhinini-motaz/Food) and the realtime server from [food-ws](https://github.com/mkhinini-motaz/food-ws). The code is not maintained, and it may need an older Node to build.

## Status

Not maintained. The restaurant closed in October 2023. Since September 2026 I am rebuilding GhostChef as a delivery platform with Claude Code; that code is private. The [case study](https://github.com/mkhinini-motaz/ghostchef) tells the full story. Claude Code wrote this README; the commits before it, which hold the code, have no Claude co-author line.
