import { calculatePerformers, POINTS_PER_RUN, POINTS_PER_WICKET } from "../utils/performers";

// "54 runs off 31 balls and 2 wickets for 18"
function describe(p) {
  const parts = [];
  if (p.balls > 0) {
    parts.push(`${p.runs} ${p.runs === 1 ? "run" : "runs"} off ${p.balls} ${p.balls === 1 ? "ball" : "balls"}`);
  }
  if (p.legalBalls > 0) {
    parts.push(`${p.wickets} ${p.wickets === 1 ? "wicket" : "wickets"} for ${p.conceded}`);
  }
  return parts.join(" and ");
}

function TopPerformers({ firstBalls, secondBalls, teamAName, teamBName }) {
  const { topBatters, topBowlers, playerOfMatch } = calculatePerformers({
    firstBalls,
    secondBalls,
    teamAName,
    teamBName,
  });

  if (topBatters.length === 0 && topBowlers.length === 0) return null;

  return (
    <section className="card">
      <h3>Top performers</h3>

      {playerOfMatch && (
        <div className="potm">
          <span className="potm-label">Player of the match</span>
          <strong className="potm-name">{playerOfMatch.name}</strong>
          <span className="potm-team">{playerOfMatch.team}</span>
          <p>{describe(playerOfMatch)}</p>
        </div>
      )}

      <div className="performer-grid">
        <div>
          <h4>Top batters</h4>
          <ol className="performer-list">
            {topBatters.map((b) => (
              <li key={`${b.team}-${b.name}`}>
                <div className="performer-row">
                  <span className="performer-name">
                    {b.name}
                    <small>{b.team}</small>
                  </span>
                  <span className="performer-stat">
                    {b.runs} <small>({b.balls})</small>
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <h4>Top bowlers</h4>
          <ol className="performer-list">
            {topBowlers.map((b) => (
              <li key={`${b.team}-${b.name}`}>
                <div className="performer-row">
                  <span className="performer-name">
                    {b.name}
                    <small>{b.team}</small>
                  </span>
                  <span className="performer-stat">
                    {b.wickets}/{b.runs} <small>({b.overs} ov)</small>
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <p className="performer-note">
        Player of the match is chosen by points: {POINTS_PER_RUN} per run and{" "}
        {POINTS_PER_WICKET} per wicket.
      </p>
    </section>
  );
}

export default TopPerformers;