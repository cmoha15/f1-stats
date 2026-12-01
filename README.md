# 🏎️ F1 Stats Tracker

A responsive web application built to track Formula 1 standings, race schedules, and display a countdown timer for the upcoming Grand Prix.

## 🔗 Live Demo
[Click here to view the live application](https://cmoha15.github.io/f1-stats/)

## ⚠️ Important Note on Data Updates
Please note that this application uses the Jolpi Ergast API, which does not provide live real-time data during a race. Standings and race results are typically updated 24 hours (one full day) after the conclusion of a Grand Prix.

## ✨ Features
- **F1 Start-Lights Loader:** Interactive five-light starting gantry sequence on initial load.
- **Current Standings:** Displays the latest official F1 driver and constructor standings with team color indicators and championship-clinched (`WC`) badges.
- **Race Countdown:** Dynamic countdown timer for the next Grand Prix.
- **Season Schedule:** Full calendar with completed, next, and upcoming race statuses plus Sprint weekend badges.
- **Cached Parallel API Loading:** Fetches standings and schedule data in parallel with 10-minute `sessionStorage` caching and error recovery.

## 🛠️ Technologies Used
- React.js
- Vite
- CSS3
- Jolpi Ergast F1 API

## 🚀 How to Run Locally
1. Clone the repository:
   ```bash
   git clone https://github.com/cmoha15/f1-stats.git
   ```
2. Install dependencies and start the development server:
   ```bash
   npm install
   npm run dev
   ```
