import { useState } from "react";
import { Routes, Route, NavLink, Link } from "react-router-dom";
import CreateMatch from "./pages/CreateMatch";
import ScoringScreen from "./pages/ScoringScreen";
import MatchList from "./pages/MatchList";
import MatchDetail from "./pages/MatchDetail";

// A small cricket ball drawn with SVG (a vector image written as code).
function BallIcon({ size = 34 }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true">
      <circle cx="16" cy="16" r="14" fill="#b3202a" />
      <path
        d="M6 8c5 4 5 12 0 16M26 8c-5 4-5 12 0 16"
        fill="none"
        stroke="#f6f7f2"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeDasharray="2.4 2.6"
      />
    </svg>
  );
}

// The top of the home page: an example scoreboard.
function Hero() {
  return (
    <section className="hero">
      {/* Hidden on screen, but read aloud by screen readers */}
      <h1 className="visually-hidden">Score Tracker</h1>

      <div className="scoreboard hero-board" aria-hidden="true">
        <p className="scoreboard-team">Street Strikers batting</p>
        <div className="scoreboard-score">
          <span>87</span>
          <span className="slash">/</span>
          <span>3</span>
        </div>
        <div className="scoreboard-stats">
          <div className="stat">
            <span className="stat-label">Overs</span>
            <span className="stat-value">
              9.2 <small>/ 10</small>
            </span>
          </div>
          <div className="stat">
            <span className="stat-label">Run rate</span>
            <span className="stat-value">9.32</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function App() {
  const [match, setMatch] = useState(null);

  return (
    <div className="site">
      <header className="site-header">
        <div className="header-inner">
          <Link to="/" className="brand">
            <BallIcon />
            <span>Score Tracker</span>
          </Link>

          <nav className="nav" aria-label="Main">
            <NavLink to="/" end>New match</NavLink>
            <NavLink to="/matches">Previous matches</NavLink>
          </nav>
        </div>
      </header>

      <main className="container">
        <Routes>
          <Route
            path="/"
            element={
              match === null ? (
                <>
                  <Hero />
                  <CreateMatch onMatchCreated={setMatch} />
                </>
              ) : (
                <ScoringScreen match={match} onBack={() => setMatch(null)} />
              )
            }
          />
          <Route path="/matches" element={<MatchList />} />
          <Route path="/matches/:id" element={<MatchDetail />} />
        </Routes>
      </main>

      <footer className="site-footer">
        Score Tracker. Ball-by-ball scoring for gully, college and club cricket.
      </footer>
    </div>
  );
}

export default App;