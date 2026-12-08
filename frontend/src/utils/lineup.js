import { BALL_TYPES } from "../constants/ballTypes";

// Wides and no balls are not legal deliveries.
export function isLegalBall(ball) {
  return ball.type !== BALL_TYPES.WIDE && ball.type !== BALL_TYPES.NO_BALL;
}

// How many runs did the batters actually run on this ball?
function runsRunByBatters(ball) {
  const total = ball.runs ?? 1;
  switch (ball.type) {
    case BALL_TYPES.RUN:
    case BALL_TYPES.BYE:
    case BALL_TYPES.LEG_BYE:
      return total;
    case BALL_TYPES.WIDE:
    case BALL_TYPES.NO_BALL:
      return total - 1; // remove the 1 penalty run
    default:
      return 0; // wicket
  }
}

// Given the lineup BEFORE a ball, return the lineup AFTER it.
// A null means "we need to pick someone".
export function nextLineup(lineup, ball, legalBallsAfter) {
  let { striker, nonStriker, bowler } = lineup;

  // 1. An odd number of runs swaps the batters.
  if (runsRunByBatters(ball) % 2 === 1) {
    [striker, nonStriker] = [nonStriker, striker];
  }

  // 2. A wicket: the striker is out, so we need a new batter.
  if (ball.type === BALL_TYPES.WICKET) {
    striker = null;
  }

  // 3. End of an over: batters swap ends and a new bowler is needed.
  if (isLegalBall(ball) && legalBallsAfter % 6 === 0) {
    [striker, nonStriker] = [nonStriker, striker];
    bowler = null;
  }

  return { striker, nonStriker, bowler };
}