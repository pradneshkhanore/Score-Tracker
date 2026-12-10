import { useState } from "react";
import TeamForm from "../components/TeamForm";
import { MATCH_FORMATS } from "../constants/matchFormats";
import { parsePlayers } from "../utils/parsePlayers";

function CreateMatch({ onMatchCreated }) {
  const [formatId, setFormatId] = useState("GULLY");
  const [customOvers, setCustomOvers] = useState(5);
  const [teamAName, setTeamAName] = useState("");
  const [teamAPlayers, setTeamAPlayers] = useState("");
  const [teamBName, setTeamBName] = useState("");
  const [teamBPlayers, setTeamBPlayers] = useState("");

  // Toss: who won ("A" or "B") and what they chose ("BAT" or "BOWL")
  const [tossWinner, setTossWinner] = useState("A");
  const [tossDecision, setTossDecision] = useState("BAT");

  const [error, setError] = useState("");

  const selectedFormat = MATCH_FORMATS.find((f) => f.id === formatId);
  const overs = selectedFormat.id === "CUSTOM" ? Number(customOvers) : selectedFormat.overs;

  function handleSubmit(event) {
    event.preventDefault();

    const playersA = parsePlayers(teamAPlayers);
    const playersB = parsePlayers(teamBPlayers);

    if (!teamAName.trim() || !teamBName.trim()) {
      return setError("Both teams need a name.");
    }
    if (teamAName.trim().toLowerCase() === teamBName.trim().toLowerCase()) {
      return setError("Team names must be different.");
    }
    if (playersA.length < 2 || playersB.length < 2) {
      return setError("Each team needs at least 2 players.");
    }
    if (new Set(playersA).size !== playersA.length || new Set(playersB).size !== playersB.length) {
      return setError("Player names must be unique in a team. Add an initial, e.g. Rahul K and Rahul S.");
    }
    if (playersA.length > 15 || playersB.length > 15) {
      return setError("A team can have at most 15 players.");
    }
    if (teamAName.trim().length > 50 || teamBName.trim().length > 50) {
      return setError("Team names can be at most 50 characters.");
    }
    if (!Number.isInteger(overs) || overs < 1 || overs > 50) {
      return setError("Overs must be a whole number between 1 and 50.");
    }

    setError("");

    const formTeamA = { name: teamAName.trim(), players: playersA };
    const formTeamB = { name: teamBName.trim(), players: playersB };

    // Work out who won the toss and who bats first
    const winner = tossWinner === "A" ? formTeamA : formTeamB;
    const loser = tossWinner === "A" ? formTeamB : formTeamA;
    const winnerBats = tossDecision === "BAT";

    const batsFirst = winnerBats ? winner : loser;
    const batsSecond = winnerBats ? loser : winner;

    // From here on, teamA = bats first, teamB = bats second.
    const match = {
      format: formatId,
      overs,
      toss: `${winner.name} won the toss and chose to ${winnerBats ? "bat" : "bowl"}`,
      teamA: batsFirst,
      teamB: batsSecond,
    };

    onMatchCreated(match);
  }

  return (
    <form onSubmit={handleSubmit}>
      <section className="card">
        <h2>Match Settings</h2>

        <label>
          Format
          <select value={formatId} onChange={(e) => setFormatId(e.target.value)}>
            {MATCH_FORMATS.map((f) => (
              <option key={f.id} value={f.id}>
                {f.label}
              </option>
            ))}
          </select>
        </label>

        {formatId === "CUSTOM" && (
          <label>
            Number of overs
            <input
              type="number"
              min="1"
              max="50"
              value={customOvers}
              onChange={(e) => setCustomOvers(e.target.value)}
            />
          </label>
        )}
      </section>

      <div className="teams-grid">
        <TeamForm
          title="Team A"
          teamName={teamAName}
          playersText={teamAPlayers}
          onTeamNameChange={setTeamAName}
          onPlayersChange={setTeamAPlayers}
        />
        <TeamForm
          title="Team B"
          teamName={teamBName}
          playersText={teamBPlayers}
          onTeamNameChange={setTeamBName}
          onPlayersChange={setTeamBPlayers}
        />
      </div>

      <section className="card">
        <h2>Toss</h2>

        <label>
          Toss won by
          <select value={tossWinner} onChange={(e) => setTossWinner(e.target.value)}>
            <option value="A">{teamAName.trim() || "Team A"}</option>
            <option value="B">{teamBName.trim() || "Team B"}</option>
          </select>
        </label>

        <label>
          Chose to
          <select value={tossDecision} onChange={(e) => setTossDecision(e.target.value)}>
            <option value="BAT">Bat first</option>
            <option value="BOWL">Bowl first</option>
          </select>
        </label>
      </section>

      {error && <p className="error">{error}</p>}

      <button type="submit" className="primary">Create Match</button>
    </form>
  );
}

export default CreateMatch;