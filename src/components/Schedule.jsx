function Schedule({ races, completedRound, isActive }) {
  return (
    <section id="schedule" className={isActive ? 'active' : ''}>
      <table className="schedule-table">
        <thead>
          <tr>
            <th>Round</th>
            <th>Grand Prix</th>
            <th>Circuit</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {races.length === 0 ? (
            <tr>
              <td colSpan={5} className="empty-state">
                No schedule data available.
              </td>
            </tr>
          ) : (
            races.map((race) => {
              const roundNum = Number(race.round);
              const isCompleted = roundNum <= completedRound;
              const isNext = roundNum === completedRound + 1;
              const status = isCompleted ? 'Done' : isNext ? 'Next' : 'Upcoming';
              const statusClass = isCompleted
                ? 'status-done'
                : isNext
                  ? 'status-next'
                  : 'status-upcoming';
              const rowClass = isCompleted
                ? 'race-completed'
                : isNext
                  ? 'race-next'
                  : undefined;
              const hasSprint = Boolean(race.Sprint || race.SprintQualifying);

              return (
                <tr key={race.round} className={rowClass}>
                  <td>{race.round}</td>
                  <td>
                    <div className="race-name-cell">
                      <span>{race.raceName}</span>
                      {hasSprint && (
                        <span className="sprint-badge" translate="no">
                          SPRINT
                        </span>
                      )}
                    </div>
                  </td>
                  <td>{`${race.Circuit.circuitName}, ${race.Circuit.Location.country}`}</td>
                  <td className="race-date">{race.date}</td>
                  <td>
                    <span className={`status-badge ${statusClass}`}>{status}</span>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </section>
  );
}

export default Schedule;
