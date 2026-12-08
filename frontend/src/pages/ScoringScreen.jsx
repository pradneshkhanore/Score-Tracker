import { useState } from "react";
import ScoreSummary from "../components/ScoreSummary";
import ScoreButtons from "../components/ScoreButtons";
import { calculateInnings, ballLabel } from "../utils/innings";

function ScoringScreen({ match, onBack }) {
  // The ONLY score-related state is the list of balls.
  const [balls, setBalls] = useState([]);

  // Everything else is calculated from `balls` on every render.
  const innings = calculateInnings(balls);

  const maxBalls = match.overs * 6;
  const maxWickets = match.teamA.players.length - 1; // last player has no partner
  const isOver = innings.legalBalls >= maxBalls || innings.wickets >= maxWickets;

  function addBall(ball) {
    if (isOver) return;
    setBalls([...balls, ball]); // make a NEW list with the ball added at the end
  }

  function undoLastBall() {
    setBalls(balls.slice(0, -1)); // make a NEW list without the last ball
  }

  const recentBalls = balls.slice(-6);

  return (
    <div>
      <p>
        <strong>{match.teamA.name}</strong> vs <strong>{match.teamB.name}</strong> ·{" "}
        {match.overs} overs
      </p>

      <ScoreSummary
        teamName={match.teamA.name}
        innings={innings}
        overs={match.overs}
        isOver={isOver}
      />

      <section className="card">
        <h3>Last 6 deliveries</h3>
        <div className="ball-strip">
          {recentBalls.length === 0 && <span className="muted">No balls yet</span>}
          {recentBalls.map((ball, index) => (
            <span key={index} className="ball-chip">
              {ballLabel(ball)}
            </span>
          ))}
        </div>
      </section>

      <ScoreButtons
        onBall={addBall}
        onUndo={undoLastBall}
        disabled={isOver}
        canUndo={balls.length > 0}
      />

      <button onClick={onBack}>← Back to Create Match</button>
    </div>
  );
}

export default ScoringScreen;