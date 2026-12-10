# Jwello — Jewellery App (Client Demo)

**Live demo:** https://dev-tushar-patil.github.io/JewelloApplication/

Mobile-first React + Vite front-end preview of the Jwello jewellery app. All data is mocked locally; there is no backend, real authentication or payment.

## Run

```bash
npm install
npm run dev        # http://localhost:5173  (also served on your LAN for phones)
npm run build      # production build in dist/
npm run preview    # serve the production build
```

**Open on a phone:** connect the phone to the same Wi-Fi, run `npm run dev`, and open the `Network:` URL Vite prints (e.g. `http://192.168.x.x:5173`). Windows may ask to allow Node through the firewall.

**Deploy:** `dist/` is a static site. `vercel.json` (Vercel) and `public/_redirects` (Netlify) are included so deep links like `/home` work.

## Demo sign-in

The credentials live in `src/config/demoAuth.js`. They are **temporary, demo-only values** bundled into the client and must be replaced with real authentication before any production use.

To restart the first-run onboarding, sign out and clear the site's local storage (`jwello-demo-state-v1`).

## Structure

```
src/
  config/demoAuth.js        demo-only credential check
  context/AppContext.jsx    auth, wishlist, cart, toasts (persisted to localStorage)
  data/                     products, categories, banners, images (mock)
  components/               Header, SideMenu, SearchBar, GoldRate, BannerSlider,
                            QuickAccess, FeaturedCollections, SavingSchemeBanner,
                            ProductCard, BottomNavigation, ChatbotButton, Layout,
                            Logo, Illustrations (SVG), Icons, Toast
  pages/Onboarding/         Welcome, SavingSchemes, DigitalGold, Login
  pages/Home/Home.jsx       main homepage
  pages/App/                Catalogue, ProductDetail, DigitalGold, Transactions,
                            Profile, Cart, Wishlist, Schemes, Offers
  styles/                   global, components, onboarding, home, pages
```

Product photography: Unsplash (free licence), bundled in `src/assets/images/jewellery`.
