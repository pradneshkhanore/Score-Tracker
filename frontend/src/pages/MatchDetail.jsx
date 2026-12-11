import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchMatch } from "../api/matches";
import Scorecard from "../components/Scorecard";
import TopPerformers from "../components/TopPerformers";

function MatchDetail() {
  const { id } = useParams(); // the :id from the URL
  const [match, setMatch] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchMatch(id)
      .then(setMatch)
      .catch((err) => setError(err.message));
  }, [id]);

  if (error) return <p className="error">{error}</p>;
  if (match === null) return <p>Loading scorecard...</p>;

  return (
    <div>
      <p>
        <Link to="/matches">← All matches</Link>
      </p>

      <section className="card result-box">
        <h2>
          {match.teamA.name} vs {match.teamB.name}
        </h2>
        <p>{match.overs} overs · {new Date(match.createdAt).toLocaleDateString()}</p>
        <h3>🏆 {match.result}</h3>
        {match.toss && <p>🪙 {match.toss}</p>}
      </section>

      <TopPerformers
        firstBalls={match.firstInningsBalls}
        secondBalls={match.secondInningsBalls}
        teamAName={match.teamA.name}
        teamBName={match.teamB.name}
      />

      <Scorecard
        title={`${match.teamA.name} innings`}
        balls={match.firstInningsBalls}
        lineup={null}
      />
      <Scorecard
        title={`${match.teamB.name} innings`}
        balls={match.secondInningsBalls}
        lineup={null}
      />
    </div>
  );
}

export default MatchDetail;