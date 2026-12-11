import { calculatePartnerships } from "../utils/partnerships";

// 1 -> "1st", 2 -> "2nd", 3 -> "3rd", 4 -> "4th", 11 -> "11th"
function ordinal(n) {
  const lastTwo = n % 100;
  if (lastTwo >= 11 && lastTwo <= 13) return `${n}th`;
  const suffix = { 1: "st", 2: "nd", 3: "rd" }[n % 10] ?? "th";
  return `${n}${suffix}`;
}

// What percentage of the whole is this part? (never divides by zero)
function share(part, whole) {
  return whole === 0 ? 0 : (part / whole) * 100;
}

function Partnerships({ balls }) {
  const partnerships = calculatePartnerships(balls);
  if (partnerships.length === 0) return null;

  const highest = Math.max(...partnerships.map((p) => p.runs));

  return (
    <div className="partnerships">
      <h4>Partnerships</h4>

      {partnerships.map((p) => {
        const [a, b] = p.players;
        const isHighest = partnerships.length > 1 && highest > 0 && p.runs === highest;

        return (
          <div key={p.number} className="partnership">
            <div className="partnership-head">
              <span>
                <strong>{ordinal(p.number)} wicket</strong>
                {!p.ended && <span className="tag">Unbroken</span>}
                {isHighest && <span className="tag tag-best">Highest</span>}
              </span>
              <span className="partnership-total">
                {p.runs} <small>({p.balls} {p.balls === 1 ? "ball" : "balls"})</small>
              </span>
            </div>

            <div
              className="partnership-bar"
              role="img"
              aria-label={`${a.name} ${a.runs}, ${b.name} ${b.runs}, extras ${p.extras}`}
            >
              <span className="seg seg-a" style={{ width: `${share(a.runs, p.runs)}%` }} />
              <span className="seg seg-b" style={{ width: `${share(b.runs, p.runs)}%` }} />
              <span className="seg seg-x" style={{ width: `${share(p.extras, p.runs)}%` }} />
            </div>

            <div className="partnership-names">
              <span className="who who-a">
                {a.name} {a.runs} <small>({a.balls})</small>
              </span>
              <span className="who who-b">
                {b.name} {b.runs} <small>({b.balls})</small>
              </span>
              {p.extras > 0 && <span className="who who-x">Extras {p.extras}</span>}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Partnerships;