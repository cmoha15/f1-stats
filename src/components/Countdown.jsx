import { useState, useEffect } from 'react';

function Countdown({ isActive }) {
  const [raceName, setRaceName] = useState('');
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    let timer;

    fetch('https://api.jolpi.ca/ergast/f1/current/next.json')
      .then((res) => res.json())
      .then((data) => {
        const nextRace = data.MRData.RaceTable.Races[0];
        if (!nextRace) return;

        setRaceName(nextRace.raceName);
        const countDownDate = new Date(`${nextRace.date}T${nextRace.time}`).getTime();

        const updateTimer = () => {
          const distance = countDownDate - new Date().getTime();

          if (distance < 0) {
            clearInterval(timer);
            setTimeLeft('RACE STARTED!');
            return;
          }

          const days = Math.floor(distance / (1000 * 60 * 60 * 24));
          const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
          const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((distance % (1000 * 60)) / 1000);

          setTimeLeft(`${days}d ${hours}h ${minutes}m ${seconds}s`);
        };

        updateTimer();
        timer = setInterval(updateTimer, 1000);
      })
      .catch((error) => console.error('Error fetching next race:', error));

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="next-race" className={isActive ? 'active' : ''}>
      <h2 id="race-name">{raceName}</h2>
      <div id="countdown">{timeLeft}</div>
    </section>
  );
}

export default Countdown;