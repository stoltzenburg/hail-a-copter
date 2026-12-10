# 🍕 Pizza Rat Kong
A modern NYC evolution of Donkey Kong, built for Supabase Builder Day NYC (10 Dec 2026).
Climb a Manhattan scaffold, dodge rolling trash cans, bouncing bagels, falling garbage bags, steam vents and taxis; stomp scurrying rats; dash and double-jump; beat the Pizza Rat boss to unlock the roof.

## Architecture
- **Vercel**: static game + serverless API (`/api/start` issues a signed run token, `/api/score` verifies the token and plausibility).
- **Supabase Postgres** (`scores` table, Row Level Security: public read, no direct writes).
- **Supabase Edge Function** `submit-score`: the only writer (service role) to the table.
- **Supabase Realtime**: live global leaderboard.
