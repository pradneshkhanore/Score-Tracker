import { useState } from "react";
import ScoreSummary from "../components/ScoreSummary";
import ScoreButtons from "../components/ScoreButtons";
import { calculateInnings, isInningsComplete, ballLabel } from "../utils/innings";
import { calculateTarget, calculateRequiredRate, getMatchResult } from "../utils/matchResult";

function ScoringScreen({ match, onBack }) {
  // Two lists of balls, one per innings.
  const [firstBalls, setFirstBalls] = useState([]);
  const [secondBalls, setSecondBalls] = useState([]);

  // Which innings are we in? 1 or 2. (Team A bats first, Team B second.)
  const [currentInnings, setCurrentInnings] = useState(1);

  // ---- Derived data (calculated, never stored) ----
  const first = calculateInnings(firstBalls);
  const second = calculateInnings(secondBalls);

  const target = calculateTarget(first.runs);

  const firstDone = isInningsComplete(first, match.overs, match.teamA.players.length);
  const secondDone = isInningsComplete(second, match.overs, match.teamB.players.length, target);

  const matchFinished = currentInnings === 2 && secondDone;

  // Which team is batting right now, and which list are we adding to?
  const isFirst = currentInnings === 1;
  const battingTeam = isFirst ? match.teamA : match.teamB;
  const balls = isFirst ? firstBalls : secondBalls;
  const setBalls = isFirst ? setFirstBalls : setSecondBalls;
  const innings = isFirst ? first : second;
  const inningsOver = isFirst ? firstDone : secondDone;

  // Chase info (only in the 2nd innings)
  const maxBalls = match.overs * 6;
  const chase = isFirst
    ? null
    : {
        target,
        runsNeeded: target - second.runs,
        ballsLeft: maxBalls - second.legalBalls,
        requiredRate: calculateRequiredRate(target - second.runs, maxBalls - second.legalBalls),
      };

  const result = matchFinished
    ? getMatchResult({
        teamA: match.teamA.name,
        teamB: match.teamB.name,
        first,
        second,
        secondPlayerCount: match.teamB.players.length,
      })
    : null;

  // ---- Actions ----
  function addBall(ball) {
    if (inningsOver) return;
    setBalls([...balls, ball]);
  }

  function undoLastBall() {
    setBalls(balls.slice(0, -1));
  }

  function startSecondInnings() {
    setCurrentInnings(2);
  }

  const recentBalls = balls.slice(-6);

  return (
    <div>
      <p>
        <strong>{match.teamA.name}</strong> vs <strong>{match.teamB.name}</strong> ·{" "}
        {match.overs} overs · Innings {currentInnings}
      </p>

      {/* Show the first innings score as a small card during the chase */}
      {!isFirst && (
        <section className="card">
          <p className="muted">
            {match.teamA.name} scored {first.runs}/{first.wickets} ({first.overs} overs)
          </p>
        </section>
      )}

      <ScoreSummary
        teamName={battingTeam.name}
        innings={innings}
        overs={match.overs}
        isOver={inningsOver}
        chase={chase}
      />

      {result && (
        <section className="card result-box">
          <h2>🏆 {result}</h2>
        </section>
      )}

      {/* Button to move from innings 1 to innings 2 */}
      {isFirst && firstDone && (
        <button className="primary" onClick={startSecondInnings}>
          Start 2nd innings →
        </button>
      )}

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
        disabled={inningsOver}
        canUndo={balls.length > 0 && !matchFinished}
      />

      <button onClick={onBack}>← Back to Create Match</button>
    </div>
  );
}

export default ScoringScreen;