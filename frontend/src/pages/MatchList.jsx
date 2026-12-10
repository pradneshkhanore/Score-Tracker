import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchMatches, deleteAllMatches } from "../api/matches";
import { calculateInnings } from "../utils/innings";

function MatchList() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchMatches()
      .then(setMatches)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

    async function handleClearAll() {
    const sure = window.confirm(
      `Delete all ${matches.length} saved matches? This cannot be undone.`
    );
    if (!sure) return;

    // Ask for the admin key. Cancel or an empty answer stops here.
    const adminKey = window.prompt("Enter the admin key to delete all matches:");
    if (!adminKey) return;

    setDeleting(true);
    setDeleteError("");
    try {
      await deleteAllMatches(adminKey);
      setMatches([]);
    } catch (err) {
      setDeleteError(err.message);
    } finally {
      setDeleting(false);
    }
  }

  if (loading) return <p>Loading matches...</p>;
  if (error) return <p className="error">{error}</p>;
  if (matches.length === 0) return <p className="muted">No saved matches yet.</p>;

  return (
    <div>
      <div className="list-header">
        <h2>Previous matches ({matches.length})</h2>
        <button className="danger-btn" onClick={handleClearAll} disabled={deleting}>
          {deleting ? "Deleting..." : "🗑 Clear all matches"}
        </button>
      </div>

      {deleteError && <p className="error">{deleteError}</p>}

      {matches.map((m) => {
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