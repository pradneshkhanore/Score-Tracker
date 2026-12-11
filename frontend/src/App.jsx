// Score Tracker
import { useState } from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import CreateMatch from "./pages/CreateMatch";
import ScoringScreen from "./pages/ScoringScreen";
import MatchList from "./pages/MatchList";
import MatchDetail from "./pages/MatchDetail";

function App() {
  const [match, setMatch] = useState(null);

  return (
    <main className="container">
      <h1> Score Tracker</h1>

      <nav className="nav">
        <NavLink to="/" end>New match</NavLink>
        <NavLink to="/matches">Previous matches</NavLink>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            match === null ? (
              <CreateMatch onMatchCreated={setMatch} />
            ) : (
              <ScoringScreen match={match} onBack={() => setMatch(null)} />
            )
          }
        />
        <Route path="/matches" element={<MatchList />} />
        <Route path="/matches/:id" element={<MatchDetail />} />
      </Routes>
    </main>
  );
}

export default App;