# 🚕 Rush Hour Raiders
A NYC arcade shoot-'em-up, built for Supabase Builder Day NYC (10 Dec 2026).
Fly a taxi-copter over the five boroughs, shoot drones, pigeons, garbage trucks and blimps, graze bullets to charge **Rush Hour** (slow-mo, x2 score), and beat a giant rat boss in every borough.

## Architecture
- **Vercel**: static game + serverless API (`/api/start` issues a signed run token, `/api/score` verifies the token and plausibility).
- **Supabase Postgres** (`scores` table, Row Level Security: public read, no direct writes).
- **Supabase Edge Function** `submit-score`: the only writer (service role) to the table.
- **Supabase Realtime**: live global leaderboard + Presence ("pilots online").
