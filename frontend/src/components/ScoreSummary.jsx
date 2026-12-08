function ScoreSummary({ teamName, innings, overs, isOver }) {
  return (
    <section className="card score-summary">
      <p className="muted">{teamName} batting</p>
      <h2 className="big-score">
        {innings.runs}/{innings.wickets}
      </h2>
      <p>
        Overs: {innings.overs} / {overs}
      </p>
      <p className="muted">
        Extras: {innings.totalExtras} (Wd {innings.extras.wides}, Nb {innings.extras.noBalls}, B{" "}
        {innings.extras.byes}, Lb {innings.extras.legByes})
      </p>
      {isOver && <p className="error">Innings complete</p>}
    </section>
  );
}

export default ScoreSummary;