import { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Standings from './components/Standings';
import Countdown from './components/Countdown';
import Schedule from './components/Schedule';
import F1Loader from './components/F1Loader';
import { isChampionshipClinched } from './championship';
import './App.css';

const CACHE_KEY = 'f1_data_cache';
const CACHE_DURATION = 10 * 60 * 1000;
let pendingRequest = null;

async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

function readCachedData() {
  try {
    const cached = sessionStorage.getItem(CACHE_KEY);
    if (!cached) return null;
    const { timestamp, data } = JSON.parse(cached);
    if (Date.now() - timestamp < CACHE_DURATION && data) {
      return data;
    }
  } catch {
    try {
      sessionStorage.removeItem(CACHE_KEY);
    } catch {
      // Ignore storage errors when sessionStorage is unavailable.
    }
  }
  return null;
}

async function loadF1Data() {
  const cached = readCachedData();
  if (cached) return cached;

  if (!pendingRequest) {
    pendingRequest = (async () => {
      const [driversData, constructorsData, scheduleData] = await Promise.all([
        fetchJson('https://api.jolpi.ca/ergast/f1/current/driverStandings.json'),
        fetchJson('https://api.jolpi.ca/ergast/f1/current/constructorStandings.json'),
        fetchJson('https://api.jolpi.ca/ergast/f1/current.json'),
      ]);

      const driverList = driversData.MRData.StandingsTable.StandingsLists[0];
      const constructorList = constructorsData.MRData.StandingsTable.StandingsLists[0];

      const data = {
        drivers: driverList?.DriverStandings || [],
        constructors: constructorList?.ConstructorStandings || [],
        completedRound: Number(driverList?.round || 0),
        races: scheduleData.MRData.RaceTable.Races || [],
      };

      try {
        sessionStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), data }));
      } catch {
        // Ignore quota/storage errors.
      }
      return data;
    })().finally(() => {
      pendingRequest = null;
    });
  }

  return pendingRequest;
}

function App() {
  const [isLoaderDone, setIsLoaderDone] = useState(false);
  const [isDataReady, setIsDataReady] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('drivers');
  const [drivers, setDrivers] = useState([]);
  const [constructors, setConstructors] = useState([]);
  const [races, setRaces] = useState([]);
  const [completedRound, setCompletedRound] = useState(0);

  const handleLoaderComplete = useCallback(() => {
    setIsLoaderDone(true);
  }, []);

  const applyData = useCallback((data) => {
    setDrivers(data.drivers);
    setConstructors(data.constructors);
    setCompletedRound(data.completedRound);
    setRaces(data.races);
    setError(null);
  }, []);

  const handleRetry = useCallback(() => {
    setError(null);
    setIsDataReady(false);
    loadF1Data()
      .then(applyData)
      .catch((err) => {
        console.error('Error fetching F1 data:', err);
        setError('Unable to load F1 data right now. Please try again.');
      })
      .finally(() => {
        setIsDataReady(true);
      });
  }, [applyData]);

  useEffect(() => {
    let isCancelled = false;

    loadF1Data()
      .then((data) => {
        if (!isCancelled) applyData(data);
      })
      .catch((err) => {
        console.error('Error fetching F1 data:', err);
        if (!isCancelled) {
          setError('Unable to load F1 data right now. Please try again.');
        }
      })
      .finally(() => {
        if (!isCancelled) setIsDataReady(true);
      });

    return () => {
      isCancelled = true;
    };
  }, [applyData]);

  if (!isLoaderDone || !isDataReady) {
    return <F1Loader onComplete={handleLoaderComplete} />;
  }

  const isDriverClinched = isChampionshipClinched(drivers, races, completedRound, 'drivers');
  const isConstructorClinched = isChampionshipClinched(constructors, races, completedRound, 'constructors');

  return (
    <>
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      {error && (
        <div className="error-banner" role="alert">
          <span>{error}</span>
          <button type="button" className="retry-button" onClick={handleRetry}>
            Retry
          </button>
        </div>
      )}
      <Standings
        type="drivers"
        data={drivers}
        isActive={activeTab === 'drivers'}
        isClinched={isDriverClinched}
      />
      <Standings
        type="constructors"
        data={constructors}
        isActive={activeTab === 'constructors'}
        isClinched={isConstructorClinched}
      />
      <Countdown
        isActive={activeTab === 'next-race'}
        races={races}
        completedRound={completedRound}
      />
      <Schedule
        races={races}
        completedRound={completedRound}
        isActive={activeTab === 'schedule'}
      />
    </>
  );
}

export default App;
