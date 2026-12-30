export function isChampionshipClinched(standings, races, completedRound, type) {
  if (!standings?.length || !races?.length) return false;

  const remainingRaces = races.filter(
    (race) => Number(race.round) > Number(completedRound)
  );

  if (remainingRaces.length === 0) return true;
  if (standings.length < 2) return false;

  const remainingSprints = remainingRaces.filter((race) =>
    Boolean(race.Sprint || race.SprintQualifying)
  ).length;

  const isDrivers = type === 'drivers';
  const maxRemainingPoints = isDrivers
    ? remainingRaces.length * 25 + remainingSprints * 8
    : remainingRaces.length * 43 + remainingSprints * 15;

  const gap = Number(standings[0].points) - Number(standings[1].points);

  return gap > maxRemainingPoints;
}