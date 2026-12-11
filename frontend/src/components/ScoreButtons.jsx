import { useState } from "react";
import { BALL_TYPES, DISMISSALS } from "../constants/ballTypes";

function ScoreButtons({ onBall, onUndo, disabled, canUndo }) {
  const runOptions = [0, 1, 2, 3, 4, 6];

  const [extraRuns, setExtraRuns] = useState(1);
  const [dismissal, setDismissal] = useState(DISMISSALS[0]);

  function addExtra(type) {
    onBall({ type, runs: Number(extraRuns) });
    setExtraRuns(1);
  }

  // Fours and sixes get their own colour so boundaries stand out.
  function runClass(r) {
    if (r === 4) return "run-btn four";
    if (r === 6) return "run-btn six";
    return "run-btn";
  }

  return (
    <section className="card">
      <h3>Runs off the bat</h3>
      <div className="run-pad">
        {runOptions.map((r) => (
          <button
            key={r}
            className={runClass(r)}
            disabled={disabled}
            onClick={() => onBall({ type: BALL_TYPES.RUN, runs: r })}
          >
            {r}
          </button>
        ))}
      </div>

      <h3>Extras</h3>
      <label>
        Total runs for this extra (includes the 1 penalty run for Wide / No Ball)
        <select value={extraRuns} onChange={(e) => setExtraRuns(e.target.value)}>
          {[1, 2, 3, 4, 5, 6, 7].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </label>

      <div className="extra-pad">
        <button disabled={disabled} onClick={() => addExtra(BALL_TYPES.WIDE)}>
          Wide
        </button>
        <button disabled={disabled} onClick={() => addExtra(BALL_TYPES.NO_BALL)}>
          No ball
        </button>
        <button disabled={disabled} onClick={() => addExtra(BALL_TYPES.BYE)}>
          Bye
        </button>
        <button disabled={disabled} onClick={() => addExtra(BALL_TYPES.LEG_BYE)}>
          Leg bye
        </button>
      </div>

      <h3>Wicket</h3>
      <label>
        How was the striker out?
        <select value={dismissal} onChange={(e) => setDismissal(e.target.value)}>
          {DISMISSALS.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </label>

      <div className="action-row">
        <button
          className="danger"
          disabled={disabled}
          onClick={() => onBall({ type: BALL_TYPES.WICKET, dismissal })}
        >
          Wicket
        </button>
        <button disabled={!canUndo} onClick={onUndo}>
          Undo last ball
        </button>
      </div>
    </section>
  );
}

export default ScoreButtons;