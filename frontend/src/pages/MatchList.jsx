import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchMatches } from "../api/matches";
import { calculateInnings } from "../utils/innings";

function MatchList() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Runs once, when this page appears.
  useEffect(() => {
    fetchMatches()
      .then(setMatches)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading matches...</p>;
  if (error) return <p className="error">{error}</p>;
  if (matches.length === 0) return <p className="muted">No saved matches yet.</p>;

  return (
    <div>
      <h2>Previous matches</h2>
      {matches.map((m) => {
        // Scores are calculated from the saved balls, same as in live scoring
        const first = calculateInnings(m.firstInningsBalls);
        const second = calculateInnings(m.secondInningsBalls);

        return (
          <Link key={m.id} to={`/matches/${m.id}`} className="card match-link">
            <p className="muted">
              {new Date(m.createdAt).toLocaleDateString()} · {m.overs} overs
            </p>
            <p>
              <strong>{m.teamA.name}</strong> {first.runs}/{first.wickets} ({first.overs})
            </p>
            <p>
              <strong>{m.teamB.name}</strong> {second.runs}/{second.wickets} ({second.overs})
            </p>
            <p className="result-text">{m.result}</p>
          </Link>
        );
      })}
    </div>
  );
}

export default MatchList;