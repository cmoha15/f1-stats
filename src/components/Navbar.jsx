function Navbar({ setActiveTab }) {
  const handleClick = (e, tab) => {
    e.preventDefault();
    setActiveTab(tab);
  };

  return (
    <header>
      <h1>STATISTIQUES F1</h1>
      <a href="#drivers" id="nav-drivers" onClick={(e) => handleClick(e, 'drivers')}>
        Driver Standings
      </a>
      <a href="#constructors" id="nav-constructors" onClick={(e) => handleClick(e, 'constructors')}>
        Constructor Standings
      </a>
      <a href="#next-race" id="nav-next-race" onClick={(e) => handleClick(e, 'next-race')}>
        Next Race
      </a>
    </header>
  );
}

export default Navbar;