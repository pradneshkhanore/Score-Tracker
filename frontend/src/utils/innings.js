import { BALL_TYPES } from "../constants/ballTypes";

// Turns a number of legal balls into cricket notation.
// 0 -> "0.0", 4 -> "0.4", 6 -> "1.0", 14 -> "2.2"

export function formatOvers(legalBalls) {
  const completedOvers = Math.floor(legalBalls / 6);
  const ballsInOver = legalBalls % 6;
  return `${completedOvers}.${ballsInOver}`;
}

// Looks at the whole list of balls and works out the score.
export function calculateInnings(balls) {
  let runs = 0;
  let wickets = 0;
  let legalBalls = 0;
  const extras = { wides: 0, noBalls: 0, byes: 0, legByes: 0 };

  for (const ball of balls) {
    switch (ball.type) {
      case BALL_TYPES.RUN:
        runs += ball.runs;
        legalBalls += 1;
        break;
      case BALL_TYPES.WIDE:
        runs += 1;
        extras.wides += 1;
        break; // wide is NOT a legal ball
      case BALL_TYPES.NO_BALL:
        runs += 1;
        extras.noBalls += 1;
        break; // no ball is NOT a legal ball
      case BALL_TYPES.BYE:
        runs += 1;
        extras.byes += 1;
        legalBalls += 1;
        break;
      case BALL_TYPES.LEG_BYE:
        runs += 1;
        extras.legByes += 1;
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
    extras,
    totalExtras,
  };
}

// The short label shown for each ball in the "This over" strip.
export function ballLabel(ball) {
  switch (ball.type) {
    case BALL_TYPES.RUN:
      return ball.runs === 0 ? "•" : String(ball.runs);
    case BALL_TYPES.WIDE:
      return "Wd";
    case BALL_TYPES.NO_BALL:
      return "Nb";
    case BALL_TYPES.BYE:
      return "B";
    case BALL_TYPES.LEG_BYE:
      return "Lb";
    case BALL_TYPES.WICKET:
      return "W";
    default:
      return "?";
  }
}