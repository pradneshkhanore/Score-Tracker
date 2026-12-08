import { BALL_TYPES } from "../constants/ballTypes";

// 0 -> "0.0", 4 -> "0.4", 6 -> "1.0", 14 -> "2.2"
export function formatOvers(legalBalls) {
  const completedOvers = Math.floor(legalBalls / 6);
  const ballsInOver = legalBalls % 6;
  return `${completedOvers}.${ballsInOver}`;
}

// Runs per over. Returns 0 if no balls are bowled (avoids dividing by zero).
export function calculateRunRate(runs, legalBalls) {
  if (legalBalls === 0) return 0;
  return (runs / legalBalls) * 6;
}

// Looks at a list of balls and works out the score.
export function calculateInnings(balls) {
  let runs = 0;
  let wickets = 0;
  let legalBalls = 0;
  const extras = { wides: 0, noBalls: 0, byes: 0, legByes: 0 };

  for (const ball of balls) {
    // For extras, `runs` is optional. If it is missing, we use a default.
    const extraRuns = ball.runs ?? 1;

    switch (ball.type) {
      case BALL_TYPES.RUN:
        runs += ball.runs;
        legalBalls += 1;
        break;
      case BALL_TYPES.WIDE:
        runs += extraRuns;        // wide + any runs that were run
        extras.wides += extraRuns;
        break;                    // not a legal ball
      case BALL_TYPES.NO_BALL:
        runs += extraRuns;        // 1 penalty + any runs off the bat
        extras.noBalls += 1;      // only the 1 penalty run is an "extra"
        break;                    // not a legal ball
      case BALL_TYPES.BYE:
        runs += extraRuns;
        extras.byes += extraRuns;
        legalBalls += 1;
        break;
      case BALL_TYPES.LEG_BYE:
        runs += extraRuns;
        extras.legByes += extraRuns;
        legalBalls += 1;
        break;
      case BALL_TYPES.WICKET:
        wickets += 1;
        legalBalls += 1;
        break;
    }
  }

  const totalExtras = extras.wides + extras.noBalls + extras.byes + extras.legByes;

  return {
    runs,
    wickets,
    legalBalls,
    overs: formatOvers(legalBalls),
    runRate: calculateRunRate(runs, legalBalls),
    extras,
    totalExtras,
  };
}

// Is this innings finished? (overs used up, all out, or target reached)
export function isInningsComplete(innings, maxOvers, playerCount, target = null) {
  const maxBalls = maxOvers * 6;
  const maxWickets = playerCount - 1;
  const allOut = innings.wickets >= maxWickets;
  const oversDone = innings.legalBalls >= maxBalls;
  const targetReached = target !== null && innings.runs >= target;
  return allOut || oversDone || targetReached;
}

// Short label for each ball in the "Last 6 deliveries" strip.
export function ballLabel(ball) {
  const extra = ball.runs ?? 1;
  switch (ball.type) {
    case BALL_TYPES.RUN:
      return ball.runs === 0 ? "•" : String(ball.runs);
    case BALL_TYPES.WIDE:
      return extra === 1 ? "Wd" : `Wd+${extra - 1}`;
    case BALL_TYPES.NO_BALL:
      return extra === 1 ? "Nb" : `Nb+${extra - 1}`;
    case BALL_TYPES.BYE:
      return `B${extra}`;
    case BALL_TYPES.LEG_BYE:
      return `Lb${extra}`;
    case BALL_TYPES.WICKET:
      return "W";
    default:
      return "?";
  }
}