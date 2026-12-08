import { BALL_TYPES, RUN_OUT } from "../constants/ballTypes";
import { formatOvers, calculateRunRate } from "./innings";

export function calculateBatting(balls, lineup = null) {
  const stats = {};
  const order = []; // batting order = order of first appearance

  function getBatter(name) {
    if (!name) return null;
    if (!stats[name]) {
      stats[name] = { name, runs: 0, balls: 0, fours: 0, sixes: 0, out: false, dismissal: "" };
      order.push(name);
    }
    return stats[name];
  }

  for (const ball of balls) {
    const batter = getBatter(ball.striker);
    getBatter(ball.nonStriker);

    switch (ball.type) {
      case BALL_TYPES.RUN:
        batter.runs += ball.runs;
        batter.balls += 1;
        if (ball.runs === 4) batter.fours += 1;
        if (ball.runs === 6) batter.sixes += 1;
        break;
      case BALL_TYPES.NO_BALL: {
        const offBat = (ball.runs ?? 1) - 1; // assume runs besides the penalty came off the bat
        batter.runs += offBat;
        batter.balls += 1;
        if (offBat === 4) batter.fours += 1;
        if (offBat === 6) batter.sixes += 1;
        break;
      }
      case BALL_TYPES.BYE:
      case BALL_TYPES.LEG_BYE:
        batter.balls += 1;
        break;
      case BALL_TYPES.WICKET:
        batter.balls += 1;
        batter.out = true;
        batter.dismissal =
          ball.dismissal === RUN_OUT
            ? "run out"
            : `${ball.dismissal.toLowerCase()} b ${ball.bowler}`;
        break;
      // A wide is not faced by the batter, so nothing to do.
    }
  }

  // Include batters who are at the crease but haven't faced a ball yet.
  if (lineup) {
    getBatter(lineup.striker);
    getBatter(lineup.nonStriker);
  }

  return order.map((name) => stats[name]);
}

export function calculateBowling(balls) {
  const stats = {};
  const order = [];

  for (const ball of balls) {
    if (!stats[ball.bowler]) {
      stats[ball.bowler] = { name: ball.bowler, legalBalls: 0, runs: 0, wickets: 0 };
      order.push(ball.bowler);
    }
    const bowler = stats[ball.bowler];
    const total = ball.runs ?? 1;

    switch (ball.type) {
      case BALL_TYPES.RUN:
        bowler.runs += ball.runs;
        bowler.legalBalls += 1;
        break;
      case BALL_TYPES.WIDE:
      case BALL_TYPES.NO_BALL:
        bowler.runs += total; // bowler is charged for wides and no balls
        break;
      case BALL_TYPES.BYE:
      case BALL_TYPES.LEG_BYE:
        bowler.legalBalls += 1; // byes are NOT charged to the bowler
        break;
      case BALL_TYPES.WICKET:
        bowler.legalBalls += 1;
        if (ball.dismissal !== RUN_OUT) bowler.wickets += 1;
        break;
    }
  }

  return order.map((name) => {
    const b = stats[name];
    return {
      ...b,
      overs: formatOvers(b.legalBalls),
      economy: calculateRunRate(b.runs, b.legalBalls),
    };
  });
}