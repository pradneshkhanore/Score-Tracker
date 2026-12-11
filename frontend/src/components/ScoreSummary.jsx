function ScoreSummary({ teamName, innings, overs, isOver, chase }) {
  const { wides, noBalls, byes, legByes } = innings.extras;

  return (
    <section className="scoreboard" aria-label="Live score">
      <p className="scoreboard-team">{teamName} batting</p>

      <div className="scoreboard-score">
        <span>{innings.runs}</span>
        <span className="slash">/</span>
        <span>{innings.wickets}</span>
      </div>

      <div className="scoreboard-stats">
        <div className="stat">
          <span className="stat-label">Overs</span>
          <span className="stat-value">
            {innings.overs} <small>/ {overs}</small>
          </span>
        </div>
        <div className="stat">
          <span className="stat-label">Run rate</span>
          <span className="stat-value">{innings.runRate.toFixed(2)}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Extras</span>
          <span className="stat-value">{innings.totalExtras}</span>
        </div>
      </div>

      {chase && (
        <div className="scoreboard-chase">
          <div className="stat">
            <span className="stat-label">Target</span>
            <span className="stat-value">{chase.target}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Runs needed</span>
            <span className="stat-value">{Math.max(chase.runsNeeded, 0)}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Balls left</span>
            <span className="stat-value">{chase.ballsLeft}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Required rate</span>
            <span className="stat-value">{chase.requiredRate.toFixed(2)}</span>
          </div>
        </div>
      )}

      <p className="scoreboard-note">
        Extras: {wides} wides, {noBalls} no balls, {byes} byes, {legByes} leg byes
      </p>

      {isOver && <p className="notice">Innings complete</p>}
    </section>
  );
}

export default ScoreSummary;