import { isLegalBall } from "./lineup";

// Splits a flat list of balls into overs.
// An over ends after 6 LEGAL balls. Wides and no balls stay inside the same over.
// Returns: [{ number: 1, bowler: "Bumrah", balls: [...] }, { number: 2, ... }]
export function groupBallsIntoOvers(balls) {
  const overs = [];
  let current = null;
  let legalInCurrent = 0;

  for (const ball of balls) {
    // No over open? Start a new one.
    if (current === null) {
      current = { number: overs.length + 1, bowler: ball.bowler, balls: [] };
      overs.push(current);
      legalInCurrent = 0;
    }

    current.balls.push(ball);
    if (isLegalBall(ball)) legalInCurrent += 1;

    // 6 legal balls done: close this over
    if (legalInCurrent === 6) current = null;
  }

  return overs;
}