function Standings({ type, data, isActive }) {
  const isDrivers = type === 'drivers';

  return (
    <section id={type} className={isActive ? 'active' : ''}>
      <table>
        <thead>
          <tr>
            <th>Pos</th>
            {isDrivers ? (
              <>
                <th>Driver</th>
                <th>Constructor</th>
              </>
            ) : (
              <th>Constructor</th>
            )}
            <th>Wins</th>
            <th>Points</th>
          </tr>
        </thead>
        <tbody id={isDrivers ? 'driver-standings' : 'constructor-standings'}>
          {data.map((item) =>
            isDrivers ? (
              <tr key={item.Driver.driverId}>
                <td>{item.position}</td>
                <td>{`${item.Driver.givenName} ${item.Driver.familyName}`}</td>
                <td>{item.Constructors[0]?.name}</td>
                <td>{item.wins}</td>
                <td>{item.points}</td>
              </tr>
            ) : (
              <tr key={item.Constructor.constructorId}>
                <td>{item.position}</td>
                <td>{item.Constructor.name}</td>
                <td>{item.wins}</td>
                <td>{item.points}</td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </section>
  );
}

export default Standings;