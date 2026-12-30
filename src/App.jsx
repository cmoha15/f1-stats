import { useState, useEffect, useCallback, useRef } from 'react';
import Navbar from './components/Navbar';
import Standings from './components/Standings';
import Countdown from './components/Countdown';
import Schedule from './components/Schedule';
import F1Loader from './components/F1Loader';
import { isChampionshipClinched } from './championship';

const CACHE_KEY = 'f1_data_cache';
const CACHE_DURATION = 10 * 60 * 1000;
const THEME_KEY = 'f1_theme';
let pendingRequest = null;

function getInitialTheme() {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === 'dark' || stored === 'light') return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  }
}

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

      const driverList = driversData?.MRData?.StandingsTable?.StandingsLists?.[0];
      const constructorList = constructorsData?.MRData?.StandingsTable?.StandingsLists?.[0];

      const data = {
        drivers: driverList?.DriverStandings || [],
        constructors: constructorList?.ConstructorStandings || [],
        completedRound: Number(driverList?.round || 0),
        races: scheduleData?.MRData?.RaceTable?.Races || [],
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
  const [isRetrying, setIsRetrying] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('drivers');
  const [theme, setTheme] = useState(getInitialTheme);
  const [drivers, setDrivers] = useState([]);
  const [constructors, setConstructors] = useState([]);
  const [races, setRaces] = useState([]);
  const [completedRound, setCompletedRound] = useState(0);
  const isMountedRef = useRef(true);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage errors when localStorage is unavailable.
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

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
    if (isRetrying) return;
    setIsRetrying(true);
    setError(null);

    loadF1Data()
      .then((data) => {
        if (isMountedRef.current) applyData(data);
      })
      .catch((err) => {
        console.error('Error fetching F1 data:', err);
        if (isMountedRef.current) {
          setError('Unable to load F1 data right now. Please try again.');
        }
      })
      .finally(() => {
        if (isMountedRef.current) {
          setIsRetrying(false);
          setIsDataReady(true);
        }
      });
  }, [applyData, isRetrying]);

  useEffect(() => {
    isMountedRef.current = true;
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
      isMountedRef.current = false;
    };
  }, [applyData]);

  if (!isLoaderDone || !isDataReady) {
    return <F1Loader onComplete={handleLoaderComplete} />;
  }

  const isDriverClinched = isChampionshipClinched(drivers, races, completedRound, 'drivers');
  const isConstructorClinched = isChampionshipClinched(constructors, races, completedRound, 'constructors');

  return (
    <>
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <main>
        {error && (
          <div
            role="alert"
            className="mx-auto mt-6 flex w-[95%] max-w-[800px] flex-wrap items-center justify-between gap-4 rounded-lg border border-[#fecaca] border-l-[5px] border-l-[#e10600] bg-[#fef2f2] px-5 py-3.5 text-sm font-semibold text-[#991b1b] sm:flex-nowrap dark:border-[#7f1d1d] dark:border-l-[#e10600] dark:bg-[#2a1215] dark:text-[#fca5a5]"
          >
            <span>{error}</span>
            <button
              type="button"
              onClick={handleRetry}
              disabled={isRetrying}
              className="cursor-pointer whitespace-nowrap rounded-md bg-[#e10600] px-4 py-2 text-[13px] font-bold text-white transition-colors duration-200 hover:bg-[#b80500] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e10600] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isRetrying ? 'Retrying...' : 'Retry'}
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
      </main>
    </>
  );
}

export default App;
