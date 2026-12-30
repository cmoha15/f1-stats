# 🏎️ F1 Stats Tracker

A responsive web application built to track Formula 1 standings, race schedules, and display a countdown timer for the upcoming Grand Prix.

## ⚠️ Important Note on Data Updates
Please note that this application uses the Jolpi Ergast API, which does not provide live real-time data during a race. Standings and race results are typically updated 24 hours (one full day) after the conclusion of a Grand Prix.

## ✨ Features
- **F1 Start-Lights Loader:** Interactive five-light starting gantry sequence on initial load.
- **Current Standings:** Displays the latest official F1 driver and constructor standings with team color indicators and championship-clinched (`C`) badges.
- **Race Countdown:** Dynamic countdown timer for the next Grand Prix.
- **Season Schedule:** Full calendar with completed, next, and upcoming race statuses plus Sprint weekend badges.
- **Dark / Light Mode:** Seamless theme switching with user preference saved in `localStorage`.
- **Cached Parallel API Loading:** Fetches standings and schedule data in parallel with 10-minute `sessionStorage` caching and error recovery.

## 🛠️ Technologies Used
- React.js
- Vite
- Tailwind CSS
- Docker & Docker Compose
- Jolpi Ergast F1 API

## 🚀 How to Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/cmoha15/f1-stats.git
   cd f1-stats
   ```

2. **Option A — Run with Docker (Recommended):**
   ```bash
   docker compose up --build
   ```
   *(For subsequent runs, simply use `docker compose up`)*

3. **Option B — Run without Docker:**
   ```bash
   npm install
   npm run dev
   ```
