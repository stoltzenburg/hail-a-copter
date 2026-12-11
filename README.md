# 🚕 Hail a Copter

**A NYC arcade shoot-'em-up.** Hail a taxi... that happens to be a gunship. Fly over Manhattan, Brooklyn, Queens, the Bronx, Staten Island, Central Park, Times Square, Coney Island, JFK and Wall Street, beat ten unique bosses, each with its own attack pattern, then earn cash and upgrade your ride in the Hangar.

▶ **Play:** https://hail-a-copter.vercel.app  ·  built for Supabase Builder Day NYC (10 Dec 2026)

## What makes it fun
- **Rush Hour meter:** graze enemy bullets and chain kills to charge it, then trigger slow-motion, double score and rapid fire.
- **Day turns to night** over every stage, with NYC landmarks (Empire State, Chrysler, Brooklyn Bridge, Unisphere, Yankee Stadium...).
- **Hangar economy:** each cleared borough pays out from score, accuracy, combos and a no-hit bonus; every hit costs 20%. Buy weapons (Pizza Cannon, Pigeon Scatter, Subway Laser) and 7 upgrades.
- **Enemies:** drones, pigeons, garbage trucks, pizza blimps, food-cart turrets, subway trains, the Pigeon King mid-boss and a rat boss per borough. Endless loop after Staten Island.
- **Quality of life:** checkpoint saves with Continue, pause (P), achievements, share-score image, mobile touch controls, tutorial hints on the first stage.

## Controls
Drag / WASD to fly (auto-fire) · Space = horn bomb · Shift = Rush Hour · P = pause

## Architecture
| Layer | What it does |
|---|---|
| **Vercel** | Hosts the static game and two serverless routes: `/api/start` issues a signed run token, `/api/score` verifies the token and rejects impossible scores. |
| **Supabase Postgres** | `scores` table with Row Level Security: public read, **no direct client writes**. |
| **Supabase Edge Function** | `submit-score` is the only writer (service role), called only by the Vercel API. |
| **Supabase Realtime** | Live global leaderboard (Postgres Changes) and "pilots online" (Presence). |

The game is a single `index.html` (canvas + vanilla JS, no build step).
