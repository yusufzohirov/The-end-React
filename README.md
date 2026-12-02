# React + TypeScript CRUD Project

## Install and run

```bash
npm install
npm run dev
```

Build the project with:

```bash
npm run build
```

## Pages

- **Catalog** — gets all catalogs from `GET /catalogs` and shows ID, name and slug.
- **Product** — gets products from `GET /products?page=...&limit=...`, with search by product name and Catalog ID. The Info page gets one product by ID.
- **Users** — user CRUD with GET, POST, PUT and DELETE. Users are displayed in a table.
- **Login** — saves the access token. After login, the app opens Catalog.

## API

`https://test-swagger-2ph6.onrender.com`

Protected requests send the saved token in the `Authorization: Bearer ...` header.
