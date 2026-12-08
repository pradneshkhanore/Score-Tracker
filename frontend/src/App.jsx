import { useState } from "react";
import CreateMatch from "./pages/CreateMatch";

function App() {
  const [match, setMatch] = useState(null);

  return (
    <main className="container">
      <h1>🏏 GullyScore</h1>

      {match === null ? (
        <CreateMatch onMatchCreated={setMatch} />
      ) : (
        <section className="card">
          <h2>Match created!</h2>
          <p>
            {match.teamA.name} vs {match.teamB.name} · {match.overs} overs
          </p>
          <pre>{JSON.stringify(match, null, 2)}</pre>
          <button onClick={() => setMatch(null)}>Start over</button>
        </section>
      )}
    </main>
  );
}

export default App;