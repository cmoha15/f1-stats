export const TEAM_COLORS = {
  mercedes: "#27F4D2",
  red_bull: "#3671C6",
  ferrari: "#E8002D",
  mclaren: "#FF8000",
  aston_martin: "#229971",
  alpine: "#FF87BC",
  williams: "#64C4FF",
  rb: "#6692FF",
  haas: "#B6BABD",
  audi: "#FF2D00",
  sauber: "#52E252",
  cadillac: "#C0C0C0",
};

export function getTeamColor(constructorId) {
  return TEAM_COLORS[constructorId] || "#888888";
}