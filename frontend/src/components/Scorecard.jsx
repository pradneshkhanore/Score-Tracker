import { calculateBatting, calculateBowling } from "../utils/scorecard";
import { calculateInnings } from "../utils/innings";
import Partnerships from "./Partnerships";

function Scorecard({ title, balls, lineup }) {
  const batting = calculateBatting(balls, lineup);
  const bowling = calculateBowling(balls);
  const innings = calculateInnings(balls);

  return (
    <section className="card">
      <h3>{title}</h3>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Batter</th>
              <th>R</th>
              <th>B</th>
              <th>4s</th>
              <th>6s</th>
              <th>SR</th>
            </tr>
          </thead>
          <tbody>
            {batting.map((b) => (
              <tr key={b.name}>
                <td>
                  {b.name}
                  {lineup && b.name === lineup.striker && " *"}
                  <br />
                  <small className="muted">{b.out ? b.dismissal : "not out"}</small>
                </td>
                <td>
                  <strong>{b.runs}</strong>
                </td>
                <td>{b.balls}</td>
                <td>{b.fours}</td>
                <td>{b.sixes}</td>
                <td>{b.balls > 0 ? ((b.runs / b.balls) * 100).toFixed(1) : "0.0"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p>
        Extras: {innings.totalExtras} · <strong>Total: {innings.runs}/{innings.wickets}</strong>{" "}
        ({innings.overs} overs)
      </p>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Bowler</th>
              <th>O</th>
              <th>R</th>
              <th>W</th>
              <th>Econ</th>
            </tr>
          </thead>
          <tbody>
            {bowling.map((b) => (
              <tr key={b.name}>
                <td>{b.name}</td>
                <td>{b.overs}</td>
                <td>{b.runs}</td>
                <td>{b.wickets}</td>
                <td>{b.economy.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Partnerships balls={balls} />
    </section>
  );
}

export default Scorecard;