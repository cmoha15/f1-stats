const NAV_ITEMS = [
  { id: 'drivers', href: '#drivers', label: 'Driver Standings' },
  { id: 'constructors', href: '#constructors', label: 'Constructor Standings' },
  { id: 'next-race', href: '#next-race', label: 'Next Race' },
  { id: 'schedule', href: '#schedule', label: 'Schedule' },
];

function Navbar({ activeTab, setActiveTab, theme, onToggleTheme }) {
  const isDark = theme === 'dark';

  const handleClick = (e, tab) => {
    e.preventDefault();
    setActiveTab(tab);
  };

  return (
    <header className="relative block w-full bg-[#1a1a1a] py-[30px] text-center text-white transition-colors duration-250 dark:border-b dark:border-[#2a2a35] dark:bg-[#0f0f15]">
      <div className="mb-2 flex justify-end px-4 sm:mb-0 sm:px-0">
        <button
          type="button"
          onClick={onToggleTheme}
          aria-pressed={isDark}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#3a3a46] bg-[#222228] px-3.5 py-2 text-xs font-semibold text-white transition-[background-color,border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[#e10600] hover:bg-[#2a2a35] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e10600] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1a1a1a] sm:absolute sm:top-5 sm:right-5 dark:border-[#34344a] dark:bg-[#1c1c26] dark:focus-visible:ring-offset-[#0f0f15]"
        >
          {isDark ? (
            <svg
              aria-hidden="true"
              className="h-4 w-4 text-[#FFD700]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              className="h-4 w-4 text-[#e5e7eb]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
          <span>{isDark ? 'Light' : 'Dark'}</span>
        </button>
      </div>

      <h1 className="mt-2.5 mb-[25px] text-[22px] font-bold tracking-[2px] text-white uppercase sm:text-[28px]">
        STATISTIQUES F1
      </h1>
      <nav
        aria-label="Primary navigation"
        className="flex flex-col items-center gap-2.5 px-4 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4"
      >
        {NAV_ITEMS.map((item) => {
          const isCurrent = activeTab === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              id={`nav-${item.id}`}
              aria-current={isCurrent ? 'page' : undefined}
              onClick={(e) => handleClick(e, item.id)}
              className={`block w-4/5 rounded-md px-6 py-3 text-center font-[Arial,sans-serif] text-sm font-bold text-white no-underline uppercase transition-[background-color,transform] duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-[#e10600] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e10600] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1a1a1a] sm:inline-block sm:w-auto dark:focus-visible:ring-offset-[#0f0f15] ${
                isCurrent
                  ? '-translate-y-0.5 bg-[#e10600]'
                  : 'bg-[#222228] dark:bg-[#1c1c26]'
              }`}
            >
              {item.label}
            </a>
          );
        })}
      </nav>
    </header>
  );
}

export default Navbar;
