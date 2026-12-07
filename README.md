# EasyFolio — React (Vite)

## Setup
Install dependencies and start the development server:

```sh
npm install
npm run dev
```

## Portfolio API
The portfolio section loads images from the Strapi `GET /api/portfolios?populate=folio` endpoint.
During development, Vite proxies `/api` and `/uploads` to `http://localhost:1337`.
For a separately hosted API, set `VITE_API_URL` to its base URL when building the frontend.
The Strapi portfolio endpoint must be publicly readable; no API key is needed for this public read.
