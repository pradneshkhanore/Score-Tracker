// Target = first innings runs + 1

export function calculateTarget(firstInningsRuns) {
  return firstInningsRuns + 1;
}

// Required run rate for the chase.
export function calculateRequiredRate(runsNeeded, ballsLeft) {
  if (ballsLeft <= 0) return 0;
  return (runsNeeded / ballsLeft) * 6;
}

// Works out the result once both innings are done.
// first and second are results from calculateInnings().
export function getMatchResult({ teamA, teamB, first, second, secondPlayerCount }) {
  // Team A batted first, Team B chased.
  if (second.runs > first.runs) {
    const wicketsLeft = secondPlayerCount - 1 - second.wickets;
    return `${teamB} won by ${wicketsLeft} wicket${wicketsLeft === 1 ? "" : "s"}`;
  }
  if (second.runs < first.runs) {
    const margin = first.runs - second.runs;
    return `${teamA} won by ${margin} run${margin === 1 ? "" : "s"}`;
  }
  return "Match tied";
}