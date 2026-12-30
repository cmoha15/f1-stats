import { getTeamColor } from '../teamColors';

const TH_CLASS =
  'bg-[#15151e] px-1 py-2.5 text-left text-[11px] font-bold tracking-normal text-white uppercase sm:px-5 sm:py-4 sm:text-sm sm:tracking-[1px] dark:bg-[#0d0d13]';

const TD_CLASS =
  'border-b border-[#eeeeee] px-1 py-2.5 text-[12px] transition-colors duration-300 ease-in-out sm:px-5 sm:py-4 sm:text-[15px] dark:border-[#252532]';

function Standings({ type, data = [], isActive, isClinched }) {
  const isDrivers = type === 'drivers';
  const colCount = isDrivers ? 5 : 4;

  return (
    <section
      id={type}
      className={`mx-auto my-10 w-[95%] max-w-[800px] ${isActive ? 'block' : 'hidden'}`}
    >
      <div className="overflow-x-auto rounded-[10px] shadow-[0_5px_15px_rgba(0,0,0,0.1)] dark:shadow-[0_8px_24px_rgba(0,0,0,0.45)] dark:ring-1 dark:ring-[#2a2a35]">
        <table className="w-full min-w-full border-collapse bg-white transition-colors duration-250 sm:min-w-[600px] dark:bg-[#15151e] dark:text-[#e5e7eb]">
          <thead>
            <tr>
              <th className={TH_CLASS}>Pos</th>
              {isDrivers ? (
                <>
                  <th className={TH_CLASS}>Driver</th>
                  <th className={TH_CLASS}>Constructor</th>
                </>
              ) : (
                <th className={TH_CLASS}>Constructor</th>
              )}
              <th className={TH_CLASS}>Wins</th>
              <th className={TH_CLASS}>Points</th>
            </tr>
          </thead>
          <tbody id={isDrivers ? 'driver-standings' : 'constructor-standings'}>
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={colCount}
                  className="border-b border-[#eeeeee] px-5 py-7 text-center text-[12px] font-normal text-[#6b7280] sm:text-[15px] dark:border-[#252532] dark:text-[#9ca3af]"
                >
                  No standings data available.
                </td>
              </tr>
            ) : (
              data.map((item, index) => {
                const constructorInfo = isDrivers
                  ? item.Constructors?.[0]
                  : item.Constructor;
                const teamColor = getTeamColor(constructorInfo?.constructorId);
                const showWC = isClinched && index === 0;
                const posClass = `${TD_CLASS} border-l-[5px] ${
                  showWC ? 'font-bold text-[#FFD700]' : ''
                }`;
                const rowKey = isDrivers
                  ? item.Driver?.driverId ?? `driver-${index}`
                  : item.Constructor?.constructorId ?? `constructor-${index}`;

                return (
                  <tr
                    key={rowKey}
                    className="transition-colors duration-300 ease-in-out even:bg-[#f9f9f9] hover:bg-[#f1f1f1] dark:even:bg-[#1a1a25] dark:hover:bg-[#232332]"
                  >
                    <td className={posClass} style={{ borderLeftColor: teamColor }}>
                      {showWC ? 'C' : item.position}
                    </td>
                    {isDrivers ? (
                      <>
                        <td className={TD_CLASS}>
                          {`${item.Driver?.givenName ?? ''} ${item.Driver?.familyName ?? ''}`.trim() || '—'}
                        </td>
                        <td className={TD_CLASS}>{constructorInfo?.name || '—'}</td>
                      </>
                    ) : (
                      <td className={TD_CLASS}>{constructorInfo?.name || '—'}</td>
                    )}
                    <td className={TD_CLASS}>{item.wins}</td>
                    <td className={`${TD_CLASS} font-bold text-[#e10600] dark:text-[#ff3b30]`}>
                      {item.points}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default Standings;
