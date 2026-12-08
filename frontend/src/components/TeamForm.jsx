// A reusable form section. We use it twice: once for Team A, once for Team B.

function TeamForm({ title, teamName, playersText, onTeamNameChange, onPlayersChange }) {
  return (
    <section className="card">
      <h2>{title}</h2>

      <label>
        Team name
        <input
          type="text"
          value={teamName}
          onChange={(e) => onTeamNameChange(e.target.value)}
          placeholder="e.g. Gully Gladiators"
        />
      </label>

      <label>
        Players (one per line)
        <textarea
          rows={8}
          value={playersText}
          onChange={(e) => onPlayersChange(e.target.value)}
          placeholder={"Player 1\nPlayer 2\nPlayer 3"}
        />
      </label>
    </section>
  );
}

export default TeamForm;