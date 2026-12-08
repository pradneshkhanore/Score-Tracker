function ScoreSummary({ teamName, innings, overs, isOver, chase }) {
  return (
    <section className="card score-summary">
      <p className="muted">{teamName} batting</p>
      <h2 className="big-score">
        {innings.runs}/{innings.wickets}
      </h2>
      <p>
        Overs: {innings.overs} / {overs} · Run rate: {innings.runRate.toFixed(2)}
      </p>

      {chase && (
        <div className="chase-box">
          <p>
            <strong>Target: {chase.target}</strong>
          </p>
          <p>
            Need {Math.max(chase.runsNeeded, 0)} runs from {chase.ballsLeft} balls · Required
            rate: {chase.requiredRate.toFixed(2)}
          </p>
        </div>
      )}

      <p className="muted">
        Extras: {innings.totalExtras} (Wd {innings.extras.wides}, Nb {innings.extras.noBalls}, B{" "}
        {innings.extras.byes}, Lb {innings.extras.legByes})
      </p>
      {isOver && <p className="error">Innings complete</p>}
    </section>
  );
}

export default ScoreSummary;