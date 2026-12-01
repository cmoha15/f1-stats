const NAV_ITEMS = [
  { id: 'drivers', href: '#drivers', label: 'Driver Standings' },
  { id: 'constructors', href: '#constructors', label: 'Constructor Standings' },
  { id: 'next-race', href: '#next-race', label: 'Next Race' },
  { id: 'schedule', href: '#schedule', label: 'Schedule' },
];

function Navbar({ activeTab, setActiveTab }) {
  const handleClick = (e, tab) => {
    e.preventDefault();
    setActiveTab(tab);
  };

  return (
    <header>
      <h1>STATISTIQUES F1</h1>
      <nav aria-label="Primary navigation">
        {NAV_ITEMS.map((item) => {
          const isCurrent = activeTab === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              id={`nav-${item.id}`}
              className={isCurrent ? 'active' : undefined}
              aria-current={isCurrent ? 'page' : undefined}
              onClick={(e) => handleClick(e, item.id)}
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
