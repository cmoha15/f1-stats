import { useState, useEffect } from 'react';

function getRaceTimestamp(race) {
  if (!race?.date) return NaN;
  const iso = race.time ? `${race.date}T${race.time}` : `${race.date}T00:00:00Z`;
  return new Date(iso).getTime();
}

function formatCountdown(targetMs, nowMs) {
  if (Number.isNaN(targetMs)) return 'TBA';
  const distance = targetMs - nowMs;
  if (distance < 0) return 'RACE STARTED!';

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  return `${days}d ${hours}h ${minutes}m ${seconds}s`;
}

function Countdown({ isActive, races = [], completedRound = 0 }) {
  const [now, setNow] = useState(() => Date.now());

  const nextRace =
    races.find((race) => Number(race.round) > Number(completedRound)) || null;
  const targetMs = getRaceTimestamp(nextRace);

  useEffect(() => {
    if (!nextRace || Number.isNaN(targetMs)) return;

    const timer = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => clearInterval(timer);
  }, [nextRace, targetMs]);

  const raceName = nextRace
    ? nextRace.raceName
    : races.length > 0
      ? 'Season Completed'
      : 'No Upcoming Race';

  const timeLeft = nextRace
    ? formatCountdown(targetMs, now)
    : races.length > 0
      ? 'All races finished'
      : '—';

  return (
    <section id="next-race" className={isActive ? 'active' : ''}>
      <h2 id="race-name">{raceName}</h2>
      <div id="countdown">{timeLeft}</div>
    </section>
  );
}

export default Countdown;
