# Blood and Organ Donor Management System — Frontend

- **Student:** Reteno Tounkara Mady
- **Student ID:** 26748
- **Course:** INSY 8322 Web Technology and Internet (AUCA)
- **Project:** Blood and Organ Donor Management System
- **Backend Repository:** [bloodand-organ-donor-management-system-backend](https://github.com/tounkilive00/bloodand-organ-donor-management-system-backend)

## Architecture

This React frontend connects via Axios (`src/api/api.js`) to the Spring Boot REST API (`http://localhost:8080/api`) backed by PostgreSQL.

## Project Structure

- `src/api/api.js` — Axios instance (`baseURL`) and `readError` / `readSuccess` message helpers
- `src/services/` — Service modules per entity (`donationTypeService.js`, `collectionSiteService.js`, `donorService.js`, `coordinatorService.js`, `donationService.js`, `bloodUnitService.js`)
- `src/components/Layout.jsx` — Application header, `NavLink` navigation bar, and `<Outlet />`
- `src/pages/` — Screens for Home (including summary counts & status stats), Donation Types, Collection Sites, Donors (CRUD & search), Coordinators (list, details, assignments), Donations (list, status filter, date range filter, creation, status transitions, details), Blood Unit creation, Donor Blood Unit History, and 404 Not Found

## How to Run Both Applications

### 1. Start PostgreSQL and Spring Boot Backend

1. Ensure PostgreSQL is running and configured in your backend `application.properties`.
2. Ensure `CorsConfig.java` is present in the backend allowing `http://localhost:5173` and methods `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `OPTIONS` on `/api/**`.
3. Start the Spring Boot backend (`bloodand-organ-donor-management-system-backend`) on port `8080` (or update `baseURL` in `src/api/api.js` to match your backend port).

### 2. Start the React Frontend

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.
