# LocalShop - Satna Bakery Demo

A production-ready React storefront for a local bakery or small retail business. Customers can browse products, search and filter categories, maintain a persistent cart, and send a formatted order to WhatsApp.

## Features

- Responsive homepage, product catalog, testimonials, and business information
- Search and category filtering
- Persistent shopping cart with quantity controls
- Delivery or pickup checkout
- Form validation and formatted WhatsApp order messages
- Configurable shop details and WhatsApp number
- Separate product and shop configuration data
- Google Maps, click-to-call, and social links

## Stack

- React 19
- Vite
- Tailwind CSS 4
- Lucide React
- LocalStorage

## Local development

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, typically `http://localhost:5173`.

## Configure the business

Edit `src/config/shop.js` to change the shop name, address, phone number, WhatsApp number, opening hours, map, and social links. The WhatsApp number must contain the country code and digits only, for example `919876543210`.

Edit `src/data/products.js` to add, remove, or update products. Each product supports a name, description, price, category, image URL, badge, and availability.

## Build

```bash
npm run build
npm run preview
```

The deployable static site is generated in `dist/`.

## Deployment

The project can be deployed to Netlify, Vercel, Cloudflare Pages, GitHub Pages, or a standard static web host:

1. Use `npm run build`.
2. Publish the `dist/` directory.
3. Configure a custom domain with HTTPS.

For Netlify or Vercel, connect the repository and use `npm run build` as the build command with `dist` as the output directory.
