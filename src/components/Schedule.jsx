const TH_CLASS =
  'bg-[#15151e] px-1 py-2.5 text-left text-[11px] font-bold tracking-normal text-white uppercase sm:px-5 sm:py-4 sm:text-sm sm:tracking-[1px] dark:bg-[#0d0d13]';

const TD_CLASS =
  'border-b border-[#eeeeee] px-1 py-2.5 text-[12px] transition-colors duration-300 ease-in-out sm:px-5 sm:py-4 sm:text-[15px] dark:border-[#252532]';

const STATUS_STYLES = {
  done: 'text-[#4b5563] bg-[rgba(156,163,175,0.16)] dark:text-[#d1d5db] dark:bg-[rgba(156,163,175,0.2)]',
  next: 'text-[#b45309] bg-[rgba(255,215,0,0.2)] border border-[rgba(217,119,6,0.45)] dark:text-[#fde047] dark:border-[rgba(250,204,21,0.45)]',
  upcoming: 'text-[#1d4ed8] bg-[rgba(96,165,250,0.16)] dark:text-[#93c5fd] dark:bg-[rgba(96,165,250,0.2)]',
};

function Schedule({ races = [], completedRound = 0, isActive }) {
  const completed = Number(completedRound) || 0;

  return (
    <section
      id="schedule"
      className={`mx-auto my-10 w-[95%] max-w-[800px] ${isActive ? 'block' : 'hidden'}`}
    >
      <div className="overflow-x-auto rounded-[10px] shadow-[0_5px_15px_rgba(0,0,0,0.1)] dark:shadow-[0_8px_24px_rgba(0,0,0,0.45)] dark:ring-1 dark:ring-[#2a2a35]">
        <table className="w-full min-w-full border-collapse bg-white transition-colors duration-250 sm:min-w-[600px] dark:bg-[#15151e] dark:text-[#e5e7eb]">
          <thead>
            <tr>
              <th className={TH_CLASS}>Round</th>
              <th className={TH_CLASS}>Grand Prix</th>
              <th className={TH_CLASS}>Circuit</th>
              <th className={TH_CLASS}>Date</th>
              <th className={TH_CLASS}>Status</th>
            </tr>
          </thead>
          <tbody>
            {races.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="border-b border-[#eeeeee] px-5 py-7 text-center text-[12px] font-normal text-[#6b7280] sm:text-[15px] dark:border-[#252532] dark:text-[#9ca3af]"
                >
                  No schedule data available.
                </td>
              </tr>
            ) : (
              races.map((race) => {
                const roundNum = Number(race.round);
                const isCompleted = roundNum <= completed;
                const isNext = roundNum === completed + 1;
                const statusKey = isCompleted ? 'done' : isNext ? 'next' : 'upcoming';
                const statusLabel = isCompleted ? 'Done' : isNext ? 'Next' : 'Upcoming';
                const hasSprint = Boolean(race.Sprint || race.SprintQualifying);
                const circuitParts = [
                  race.Circuit?.circuitName,
                  race.Circuit?.Location?.country,
                ].filter(Boolean);

                return (
                  <tr
                    key={race.round}
                    className={`even:bg-[#f9f9f9] hover:bg-[#f1f1f1] dark:even:bg-[#1a1a25] dark:hover:bg-[#232332] ${
                      isCompleted
                        ? 'opacity-55 transition-opacity duration-200 hover:opacity-90'
                        : 'transition-colors duration-300 ease-in-out'
                    }`}
                  >
                    <td
                      className={`${TD_CLASS} ${
                        isNext
                          ? 'border-l-[5px] border-l-[#FFD700] font-bold text-[#b45309] dark:text-[#FFD700]'
                          : ''
                      }`}
                    >
                      {race.round}
                    </td>
                    <td className={TD_CLASS}>
                      <div className="flex flex-wrap items-center justify-between gap-2.5">
                        <span>{race.raceName}</span>
                        {hasSprint && (
                          <span
                            translate="no"
                            className="inline-block whitespace-nowrap rounded border border-[rgba(255,128,0,0.55)] bg-[rgba(255,128,0,0.14)] px-[7px] py-0.5 text-[0.7rem] font-bold tracking-[0.6px] text-[#c2410c] dark:bg-[rgba(255,128,0,0.18)] dark:text-[#fb923c]"
                          >
                            SPRINT
                          </span>
                        )}
                      </div>
                    </td>
                    <td className={TD_CLASS}>
                      {circuitParts.length > 0 ? circuitParts.join(', ') : '—'}
                    </td>
                    <td className={`${TD_CLASS} whitespace-nowrap`}>
                      {race.date || 'TBA'}
                    </td>
                    <td className={TD_CLASS}>
                      <span
                        className={`inline-block whitespace-nowrap rounded-full px-2.5 py-[3px] text-[0.75rem] font-semibold ${STATUS_STYLES[statusKey]}`}
                      >
                        {statusLabel}
                      </span>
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

export default Schedule;
