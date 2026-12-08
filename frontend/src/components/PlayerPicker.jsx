// One dropdown. Choosing a name sends it to the parent straight away.
function PickRow({ label, options, onSelect }) {
  return (
    <label>
      {label}
      <select value="" onChange={(e) => onSelect(e.target.value)}>
        <option value="">-- select --</option>
        {options.map((name) => (
          <option key={name} value={name}>
            {name}
          </option>
        ))}
      </select>
    </label>
  );
}

function PlayerPicker({ lineup, batterOptions, bowlerOptions, onPick }) {
  return (
    <section className="card picker">
      <h3>Choose players to continue</h3>

      {lineup.striker === null && (
        <PickRow
          label="Striker (facing the next ball)"
          options={batterOptions}
          onSelect={(name) => onPick("striker", name)}
        />
      )}

      {lineup.nonStriker === null && (
        <PickRow
          label="Non-striker"
          options={batterOptions}
          onSelect={(name) => onPick("nonStriker", name)}
        />
      )}

      {lineup.bowler === null && (
        <PickRow
          label="Bowler"
          options={bowlerOptions}
          onSelect={(name) => onPick("bowler", name)}
        />
      )}
    </section>
  );
}

export default PlayerPicker;