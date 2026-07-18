# Masjid Connect — Admin Panel (Phase 6)

React + Vite web app for managing the Doctor Para Jame Masjid app: announcements, namaz timings, masjid location, admissions review, donations, and expenses.

## Setup
1. `npm install`
2. Copy `.env.example` → `.env`, set `VITE_API_BASE_URL` to your backend URL
3. `npm run dev` → http://localhost:5173

## Notes
- Login requires a user with `role = 'admin'` in the `users` table (set manually in the DB for the first admin: `UPDATE users SET role = 'admin' WHERE phone = '...';`)
- Masjid Info page shows a live embedded Google Maps preview from lat/lng (no API key needed for the basic embed used here — swap in the full Maps JavaScript API with drag-to-pin later if wanted)
- Donations page includes CSV export
- Every page carries the **"Developed by Stylo Stark"** footer credit in the sidebar

## Build
`npm run build` → outputs to `dist/`, deploy as a static site (Vercel, Netlify, Render Static Site, etc.)
