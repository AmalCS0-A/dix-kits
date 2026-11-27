# DIX Kits (frontend)

**Student:** Amel Bouterbag
**Module:** WAMD, TD-TP 4, ENSTA SS/IA 2026

React + Redux football-shirt store, connected to a Node.js, Express and MongoDB REST API.

**Backend repository and full documentation** (database models, API endpoints, JWT,
MongoDB and environment variables): https://github.com/AmalCS0-A/dix-backend/tree/tp4

## Features

- 52 kits loaded from MongoDB through the API
- Registration, login and logout with JWT
- Logged-in users can add, update and delete products
- Loading states, error messages and retry
- Search, filters, sorting, favorites and a shopping cart (Redux)

## Run

Requirements: Node.js 20 or newer, and the backend running on port 3000.

```bash
npm install
npm run dev
```

Open http://localhost:5173. To use another API address, copy `.env.example` to `.env`
and edit `VITE_API_URL`. Never put secrets in a `VITE_` variable: the browser can read it.

## Structure

```
src/
  api/client.js        every HTTP request (Fetch API)
  store/               Redux: actions, reducers, selectors, thunks (API calls)
  data/                constants, drawing details, API-to-component adapter
  components/          UI, including AuthModal, ProductForm and AdminActions
public/kits/           shirt images
```
