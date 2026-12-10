import { groupBallsIntoOvers } from "../utils/overs";
import { calculateInnings, ballLabel } from "../utils/innings";
import { BALL_TYPES } from "../constants/ballTypes";

function OverByOver({ balls }) {
  const overs = groupBallsIntoOvers(balls);

  return (
    <section className="card">
      <h3>Over by over</h3>

      {overs.length === 0 && <p className="muted">No balls yet</p>}

      {overs.map((over) => {
        // Reuse our scoring function on just this over's balls
        const summary = calculateInnings(over.balls);

        return (
          <div key={over.number} className="over-row">
            <div className="over-header">
              <strong>Over {over.number}</strong>
              <span className="muted">
                {over.bowler} · {summary.runs} runs
                {summary.wickets > 0 && ` · ${summary.wickets} wkt`}
              </span>
            </div>

            <div className="ball-strip">
              {over.balls.map((ball, index) => (
                <span
                  key={index}
                  className={ball.type === BALL_TYPES.WICKET ? "ball-chip wicket" : "ball-chip"}
                >
                  {ballLabel(ball)}
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}

export default OverByOver;