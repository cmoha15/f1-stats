import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Standings from './components/Standings';
import Countdown from './components/Countdown';

function App() {
  const [activeTab, setActiveTab] = useState('drivers');
  const [drivers, setDrivers] = useState([]);
  const [constructors, setConstructors] = useState([]);

  useEffect(() => {
    fetch('https://api.jolpi.ca/ergast/f1/current/driverStandings.json')
      .then((res) => res.json())
      .then((data) => {
        const list = data.MRData.StandingsTable.StandingsLists[0]?.DriverStandings || [];
        setDrivers(list);
      })
      .catch((error) => console.error('Error fetching drivers:', error));

    fetch('https://api.jolpi.ca/ergast/f1/current/constructorStandings.json')
      .then((res) => res.json())
      .then((data) => {
        const list = data.MRData.StandingsTable.StandingsLists[0]?.ConstructorStandings || [];
        setConstructors(list);
      })
      .catch((error) => console.error('Error fetching constructors:', error));
  }, []);

  return (
    <>
      <Navbar setActiveTab={setActiveTab} />
      <Standings type="drivers" data={drivers} isActive={activeTab === 'drivers'} />
      <Standings type="constructors" data={constructors} isActive={activeTab === 'constructors'} />
      <Countdown isActive={activeTab === 'next-race'} />
    </>
  );
}

export default App;