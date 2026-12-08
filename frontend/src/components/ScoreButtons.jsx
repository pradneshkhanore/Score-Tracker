import { useState } from "react";
import { BALL_TYPES } from "../constants/ballTypes";

function ScoreButtons({ onBall, onUndo, disabled, canUndo }) {
  const runOptions = [0, 1, 2, 3, 4, 6];

  // How many runs go with the next extra (default: 1 total run)
  const [extraRuns, setExtraRuns] = useState(1);

  function addExtra(type) {
    onBall({ type, runs: Number(extraRuns) });
    setExtraRuns(1); // reset for the next extra
  }

  return (
    <section className="card">
      <h3>Runs</h3>
      <div className="button-grid">
        {runOptions.map((r) => (
          <button
            key={r}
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

      <div className="button-grid">
        <button disabled={disabled} onClick={() => addExtra(BALL_TYPES.WIDE)}>
          Wide
        </button>
        <button disabled={disabled} onClick={() => addExtra(BALL_TYPES.NO_BALL)}>
          No Ball
        </button>
        <button disabled={disabled} onClick={() => addExtra(BALL_TYPES.BYE)}>
          Bye
        </button>
        <button disabled={disabled} onClick={() => addExtra(BALL_TYPES.LEG_BYE)}>
          Leg Bye
        </button>
      </div>

      <h3>Wicket</h3>
      <div className="button-grid">
        <button
          className="danger"
          disabled={disabled}
          onClick={() => onBall({ type: BALL_TYPES.WICKET })}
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