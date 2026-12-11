import { useState } from "react";
import { Link } from "react-router-dom";
import ScoreSummary from "../components/ScoreSummary";
import ScoreButtons from "../components/ScoreButtons";
import PlayerPicker from "../components/PlayerPicker";
import Scorecard from "../components/Scorecard";
import OverByOver from "../components/OverByOver";
import { BALL_TYPES } from "../constants/ballTypes";
import { calculateInnings, isInningsComplete } from "../utils/innings";
import { calculateTarget, calculateRequiredRate, getMatchResult } from "../utils/matchResult";
import { nextLineup } from "../utils/lineup";
import { saveMatch } from "../api/matches";
import TopPerformers from "../components/TopPerformers";

const EMPTY_LINEUP = { striker: null, nonStriker: null, bowler: null };

function ScoringScreen({ match, onBack }) {
  const [firstBalls, setFirstBalls] = useState([]);
  const [secondBalls, setSecondBalls] = useState([]);
  const [currentInnings, setCurrentInnings] = useState(1);
  const [lineup, setLineup] = useState(EMPTY_LINEUP);

  // Saving status: "idle" | "saving" | "saved" | "error"
  const [saveStatus, setSaveStatus] = useState("idle");
  const [savedId, setSavedId] = useState(null);
  const [saveError, setSaveError] = useState("");

  // ---- Derived data ----
  const first = calculateInnings(firstBalls);
  const second = calculateInnings(secondBalls);
  const target = calculateTarget(first.runs);

  const firstDone = isInningsComplete(first, match.overs, match.teamA.players.length);
  const secondDone = isInningsComplete(second, match.overs, match.teamB.players.length, target);
  const matchFinished = currentInnings === 2 && secondDone;

  const isFirst = currentInnings === 1;
  const battingTeam = isFirst ? match.teamA : match.teamB;
  const bowlingTeam = isFirst ? match.teamB : match.teamA;
  const balls = isFirst ? firstBalls : secondBalls;
  const setBalls = isFirst ? setFirstBalls : setSecondBalls;
  const innings = isFirst ? first : second;
  const inningsOver = isFirst ? firstDone : secondDone;

  const lineupReady = lineup.striker && lineup.nonStriker && lineup.bowler;

  const outPlayers = balls
    .filter((b) => b.type === BALL_TYPES.WICKET)
    .map((b) => b.outBatter);
  const batterOptions = battingTeam.players.filter(
    (p) => !outPlayers.includes(p) && p !== lineup.striker && p !== lineup.nonStriker
  );

  const lastBowler = balls.length > 0 ? balls[balls.length - 1].bowler : null;
  const bowlerOptions = bowlingTeam.players.filter((p) => p !== lastBowler);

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
  async function handleSave() {
    setSaveStatus("saving");
    setSaveError("");
    try {
      const saved = await saveMatch({
        format: match.format,
        overs: match.overs,
        toss: match.toss,
        teamA: match.teamA,
        teamB: match.teamB,
        firstInningsBalls: firstBalls,
        secondInningsBalls: secondBalls,
        result,
      });
      setSavedId(saved.id);
      setSaveStatus("saved");
    } catch (err) {
      setSaveError(err.message);
      setSaveStatus("error");
    }
  }

  function pickPlayer(slot, name) {
    if (name === "") return;
    setLineup({ ...lineup, [slot]: name });
  }

  function addBall(ball) {
    if (inningsOver || !lineupReady) return;

    const fullBall = {
      ...ball,
      striker: lineup.striker,
      nonStriker: lineup.nonStriker,
      bowler: lineup.bowler,
    };
    if (ball.type === BALL_TYPES.WICKET) {
      fullBall.outBatter = lineup.striker;
    }

    const newBalls = [...balls, fullBall];
    setBalls(newBalls);
    setLineup(nextLineup(lineup, fullBall, calculateInnings(newBalls).legalBalls));
  }

  function undoLastBall() {
    const last = balls[balls.length - 1];
    setBalls(balls.slice(0, -1));
    setLineup({ striker: last.striker, nonStriker: last.nonStriker, bowler: last.bowler });
  }

  function startSecondInnings() {
    setCurrentInnings(2);
    setLineup(EMPTY_LINEUP);
  }

  return (
    <div>
      <p>
        <strong>{match.teamA.name}</strong> vs <strong>{match.teamB.name}</strong> ·{" "}
        {match.overs} overs · Innings {currentInnings}
      </p>
      {match.toss && <p className="muted">🪙 {match.toss}</p>}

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

      {matchFinished && (
        <TopPerformers
          firstBalls={firstBalls}
          secondBalls={secondBalls}
          teamAName={match.teamA.name}
          teamBName={match.teamB.name}
        />
      )}

      {matchFinished && (
        <section className="card">
          {saveStatus === "saved" ? (
            <p>
              ✅ Match saved. <Link to={`/matches/${savedId}`}>View scorecard</Link>
            </p>
          ) : (
            <button
              className="primary"
              onClick={handleSave}
              disabled={saveStatus === "saving"}
            >
              {saveStatus === "saving" ? "Saving..." : "💾 Save match"}
            </button>
          )}
          {saveStatus === "error" && <p className="error">Could not save: {saveError}</p>}
        </section>
      )}

      {isFirst && firstDone && (
        <button className="primary" onClick={startSecondInnings}>
          Start 2nd innings →
        </button>
      )}

      {!inningsOver && !lineupReady && (
        <PlayerPicker
          lineup={lineup}
          batterOptions={batterOptions}
          bowlerOptions={bowlerOptions}
          onPick={pickPlayer}
        />
      )}

      <ScoreButtons
        onBall={addBall}
        onUndo={undoLastBall}
        disabled={inningsOver || !lineupReady}
        canUndo={balls.length > 0 && !matchFinished}
      />

      {/* One row per over, newest at the bottom */}
      <OverByOver balls={balls} />

      {firstBalls.length > 0 && (
        <Scorecard
          title={`${match.teamA.name} innings`}
          balls={firstBalls}
          lineup={isFirst ? lineup : null}
        />
      )}
      {secondBalls.length > 0 && (
        <Scorecard
          title={`${match.teamB.name} innings`}
          balls={secondBalls}
          lineup={isFirst ? null : lineup}
        />
      )}

      <button onClick={onBack}>← Back to Create Match</button>
    </div>
  );
}

export default ScoringScreen;