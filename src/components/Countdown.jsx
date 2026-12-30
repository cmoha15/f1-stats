import { useState, useEffect, useMemo } from 'react';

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

  const nextRace = useMemo(
    () => races.find((race) => Number(race.round) > Number(completedRound)) || null,
    [races, completedRound]
  );

  const targetMs = useMemo(() => getRaceTimestamp(nextRace), [nextRace]);

  useEffect(() => {
    if (!isActive || !nextRace || Number.isNaN(targetMs)) return;

    const immediateTick = setTimeout(() => {
      setNow(Date.now());
    }, 0);

    if (Date.now() >= targetMs) {
      return () => clearTimeout(immediateTick);
    }

    const timer = setInterval(() => {
      const current = Date.now();
      setNow(current);
      if (current >= targetMs) {
        clearInterval(timer);
      }
    }, 1000);

    return () => {
      clearTimeout(immediateTick);
      clearInterval(timer);
    };
  }, [isActive, nextRace, targetMs]);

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
    <section
      id="next-race"
      className={`mx-auto my-5 w-[90%] max-w-[600px] rounded-xl border-t-[5px] border-t-[#e10600] bg-[#15151e] p-[30px] text-center font-['Arial_Black',Impact,sans-serif] dark:border dark:border-[#2a2a35] dark:border-t-[5px] dark:border-t-[#e10600] dark:shadow-[0_10px_28px_rgba(0,0,0,0.6)] ${
        isActive ? 'block' : 'hidden'
      }`}
    >
      <h2
        id="race-name"
        className="mb-[25px] text-2xl font-bold tracking-[2px] text-white uppercase sm:text-[2rem]"
      >
        {raceName}
      </h2>
      <div
        id="countdown"
        className="min-w-[90px] rounded-lg border-2 border-[#2a2a35] bg-[#1f1f27] p-[15px] text-white tabular-nums shadow-[0_4px_10px_rgba(0,0,0,0.5)]"
      >
        {timeLeft}
      </div>
    </section>
  );
}

export default Countdown;
