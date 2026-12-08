import { useState } from "react";
import CreateMatch from "./pages/CreateMatch";
import ScoringScreen from "./pages/ScoringScreen";

function App() {
  const [match, setMatch] = useState(null);

  return (
    <main className="container">
      <h1>🏏 GullyScore</h1>

      {match === null ? (
        <CreateMatch onMatchCreated={setMatch} />
      ) : (
        <ScoringScreen match={match} onBack={() => setMatch(null)} />
      )}
    </main>
  );
}

export default App;