import { BALL_TYPES } from "../constants/ballTypes";
import { isLegalBall } from "./lineup";

// Runs this ball added to the team total.
function ballTotal(ball) {
  if (ball.type === BALL_TYPES.WICKET) return 0;
  return ball.runs ?? 1;
}

// Runs credited to the striker's own score on this ball.
function batterRuns(ball) {
  switch (ball.type) {
    case BALL_TYPES.RUN:
      return ball.runs;
    case BALL_TYPES.NO_BALL:
      return (ball.runs ?? 1) - 1; // remove the 1 penalty run
    default:
      return 0; // wides, byes, leg byes and wickets give the batter nothing
  }
}

// Splits an innings into partnerships.
// Returns: [{ number, players: [a, b], runs, balls, extras, ended }, ...]
export function calculatePartnerships(balls) {
  const partnerships = [];
  let current = null;

  for (const ball of balls) {
    // Sorting the two names means a strike swap does not look like a new pair.
    const key = [ball.striker, ball.nonStriker].sort().join("|");

    // A different pair at the crease means a new partnership has started.
    if (current === null || current.key !== key) {
      current = {
        key,
        number: partnerships.length + 1,
        players: [
          { name: ball.striker, runs: 0, balls: 0 },
          { name: ball.nonStriker, runs: 0, balls: 0 },
        ],
        runs: 0,
        balls: 0,
        ended: false,
      };
      partnerships.push(current);
    }

    const striker = current.players.find((p) => p.name === ball.striker);

    current.runs += ballTotal(ball);
    striker.runs += batterRuns(ball);
    if (ball.type !== BALL_TYPES.WIDE) striker.balls += 1; // a wide is not faced
    if (isLegalBall(ball)) current.balls += 1;
    if (ball.type === BALL_TYPES.WICKET) current.ended = true;
  }

  // Extras = everything the pair scored that did not come off a bat.
  return partnerships.map((p) => ({
    ...p,
    extras: p.runs - p.players[0].runs - p.players[1].runs,
  }));
}