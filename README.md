# Rift Valley Roasters

A React e-commerce storefront and admin portal for a Kenyan specialty coffee roastery, built with Vite, React Router, and `json-server`.

## Features

- **Home (`/`)**: Displays store branding and contact details fetched from `db.json`.
- **Shop (`/shop`)**: Lists all coffees with live text search and origin checkbox filters.
- **Coffee Details (`/shop/:id`)**: Shows individual coffee details.
- **Admin Portal (`/admin`)**: Full CRUD management — add new coffees with form validation (`POST`), edit existing coffee descriptions and prices (`PATCH`), and remove items (`DELETE`).

## Setup & Usage

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the `json-server` backend on port `6001`:
   ```bash
   npm run server
   ```

3. In a second terminal, start the Vite dev server:
   ```bash
   npm run dev
   ```

4. Run the test suite:
   ```bash
   npm test
   ```

## Known Limitations

- Uses a local `json-server` (`db.json`) backend for persistence rather than a hosted database.
- Admin Portal does not require authentication since it is a local demonstration app.
