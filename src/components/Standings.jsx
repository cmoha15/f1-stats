import { getTeamColor } from '../teamColors';

function Standings({ type, data, isActive, isClinched }) {
  const isDrivers = type === 'drivers';
  const colCount = isDrivers ? 5 : 4;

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
          {data.length === 0 ? (
            <tr>
              <td colSpan={colCount} className="empty-state">
                No standings data available.
              </td>
            </tr>
          ) : (
            data.map((item, index) => {
              const constructorId = isDrivers
                ? item.Constructors[0]?.constructorId
                : item.Constructor.constructorId;
              const teamColor = getTeamColor(constructorId);
              const showWC = isClinched && index === 0;
              const posStyle = {
                borderLeft: `5px solid ${teamColor}`,
                color: showWC ? '#FFD700' : undefined,
                fontWeight: showWC ? 'bold' : undefined,
              };

              return isDrivers ? (
                <tr key={item.Driver.driverId}>
                  <td style={posStyle}>{showWC ? 'WC' : item.position}</td>
                  <td>{`${item.Driver.givenName} ${item.Driver.familyName}`}</td>
                  <td>{item.Constructors[0]?.name}</td>
                  <td>{item.wins}</td>
                  <td>{item.points}</td>
                </tr>
              ) : (
                <tr key={item.Constructor.constructorId}>
                  <td style={posStyle}>{showWC ? 'WC' : item.position}</td>
                  <td>{item.Constructor.name}</td>
                  <td>{item.wins}</td>
                  <td>{item.points}</td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </section>
  );
}

export default Standings;
