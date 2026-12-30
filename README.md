# Form Studio

A React/Express/MongoDB foundation for a creative template marketplace. The first vertical slice includes the responsive studio landing page, database-backed category list, searchable and filterable template catalog, template detail view, live text/color customization, and PNG export for free image-based designs.

## Project structure

```text
client/
  src/
    App.jsx             Pages, shared components, and image-template editor
    api.js              Catalog API client
    styles.css          Responsive dark studio visual system
server/
  src/
    app.js              Express middleware and API routing
    config/             MongoDB connection
    models/             Mongoose catalog models
    routes/             Public category and validated catalog endpoints
    seed.js             Safe category bootstrap
```

## Run locally

1. Install Node.js 20+ and MongoDB Atlas access.
2. Run `npm install` from the repository root.
3. Copy `server/.env.example` to `server/.env` and set `MONGODB_URI`.
4. Run `npm run seed` to create the starter categories.
5. Run `npm run dev` and open `http://localhost:5173`.

Catalog items only appear after published template records are stored in MongoDB. The seed script creates categories only; it does not create fake reviews, purchases, or payment confirmations.

## Current editor scope

The editor supports headline/caption text and text color over an image, optional local image upload, live preview, and browser-generated PNG export at 1080 × 1350. Video editing, checkout, authentication, paid downloads, and admin upload flows are not yet implemented. Paid media must not be exposed through `previewImage`; production delivery should use private object storage with short-lived, server-authorized download URLs.

## Deployment notes

Deploy `client/` as a Vercel frontend and `server/` to a Node.js host. Set `VITE_API_URL` in the client build environment, and set `MONGODB_URI` and `CLIENT_ORIGIN` on the API host. Keep payment, signing, and object-storage credentials exclusively on the server.

Replace the example contact address and social links with your own before launch.
