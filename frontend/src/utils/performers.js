import { calculateBatting, calculateBowling } from "./scorecard";

// How the "Player of the match" is chosen. Change these numbers to suit your games.
export const POINTS_PER_RUN = 1;
export const POINTS_PER_WICKET = 20;

export function calculatePerformers({ firstBalls, secondBalls, teamAName, teamBName }) {
  // Team A bats in innings 1 and bowls in innings 2. Team B is the opposite.
  const batters = [
    ...calculateBatting(firstBalls).map((b) => ({ ...b, team: teamAName })),
    ...calculateBatting(secondBalls).map((b) => ({ ...b, team: teamBName })),
  ].filter((b) => b.balls > 0); // ignore people who never faced a ball

  const bowlers = [
    ...calculateBowling(firstBalls).map((b) => ({ ...b, team: teamBName })),
    ...calculateBowling(secondBalls).map((b) => ({ ...b, team: teamAName })),
  ].filter((b) => b.legalBalls > 0); // ignore anyone who bowled no legal balls

  // Most runs first. If equal, the one who used fewer balls ranks higher.
  const topBatters = [...batters]
    .sort((a, b) => b.runs - a.runs || a.balls - b.balls)
    .slice(0, 3);

  // Most wickets first. If equal, the one who conceded fewer runs ranks higher.
  const topBowlers = [...bowlers]
    .sort((a, b) => b.wickets - a.wickets || a.runs - b.runs)
    .slice(0, 3);

  // Join each player's batting and bowling into one record.
  // The key includes the team, because two teams can both have a "Rahul".
  const players = new Map();

  function getPlayer(team, name) {
    const key = `${team}|${name}`;
    if (!players.has(key)) {
      players.set(key, { team, name, runs: 0, balls: 0, wickets: 0, conceded: 0, legalBalls: 0 });
    }
    return players.get(key);
  }

  for (const b of batters) {
    const p = getPlayer(b.team, b.name);
    p.runs += b.runs;
    p.balls += b.balls;
  }
  for (const b of bowlers) {
    const p = getPlayer(b.team, b.name);
    p.wickets += b.wickets;
    p.conceded += b.runs;
    p.legalBalls += b.legalBalls;
  }

  const ranked = [...players.values()]
    .map((p) => ({
      ...p,
      points: p.runs * POINTS_PER_RUN + p.wickets * POINTS_PER_WICKET,
    }))
    .sort((a, b) => b.points - a.points || b.wickets - a.wickets);

  const playerOfMatch = ranked.length > 0 && ranked[0].points > 0 ? ranked[0] : null;

  return { topBatters, topBowlers, playerOfMatch };
}