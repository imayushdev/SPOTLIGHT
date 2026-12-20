# Spotlight — Movie Ticket Booking UI

A React + TypeScript + Vite frontend with Tailwind CSS v4, Framer Motion and React Router. The visual layer uses a custom luxury-dark design system, with Tailwind v4 available for utility styling. It is designed to consume the Spring Boot API contract supplied for Spotlight.

## Run locally

```bash
npm install
cp .env.example .env
npm run dev
```

Open the Vite URL shown in the terminal. The backend must be running at `http://localhost:8080` (or set `VITE_API_BASE_URL`).

## Production build

```bash
npm run build
npm run preview
```

## API integration

All requests are centralized in `src/lib/apiClient.ts`. Public catalogue, theatre, show, registration and login calls do not receive an Authorization header. Only booking creation, booking cancellation, booking retrieval and single-booking retrieval use the stored bearer token. A 401 from a protected request clears the stored session and redirects to `/login`.

The frontend expects the exact JSON property casing from the supplied contract, including `Language`, `City`, `StartAt`, `theatre`, `eMail` and `phoneNo`.

## Backend prerequisites / integration notes

The UI assumes these endpoints are implemented and reachable:

- `GET /api/v1/movies`
- `GET /api/v1/theatres?city=...`
- `GET /api/v1/shows?city=...&date=YYYY-MM-DD`
- `POST /api/v1/profiles`
- `POST /api/v1/profiles/login`
- `POST /api/v1/bookings/shows/{showId}`
- `POST /api/v1/bookings/{bookingId}/cancel`
- `GET /api/v1/profiles/{profileId}/bookings`
- `GET /api/v1/bookings/{bookingId}`

Configure Spring CORS to allow the Vite development origin (normally `http://localhost:5173`) and the deployed frontend origin. Public routes must permit unauthenticated requests; protected routes must accept the bearer token. The UI currently creates a 10-column seat layout (A1, A2, …) from `totalSeats`, and uses `availableSeatsLabels` as the source of truth for availability. Ensure your backend emits labels in this format or adapt the seat-label generator in `src/pages/Seats.tsx` to your `ShowSeat` naming convention.

The seat page carries the selected date from the showtime screen and uses the current city from app context to reload the show. The seat-label generator assumes labels such as `A1`, `A2`, …; adapt it if your `ShowSeat` entity uses a different naming convention.

## Project structure

- `src/lib/apiClient.ts` — API base URL, typed requests, auth header rules, 401 handling
- `src/context/AppContext.tsx` — session, city and toast state
- `src/pages/` — discovery, movie/showtimes, seats, auth and tickets
- `src/components/` — navigation, branding and reusable movie card
- `src/styles.css` — visual system and responsive layout
