import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Teams from "./pages/Teams";
import Standings from "./pages/Standings";
import Stats from "./pages/Stats";
import Schedule from "./pages/Schedule";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div>
        <nav className="navbar">
          <Link to="/">Home</Link>
          <Link to="/teams">Teams</Link>
          <Link to="/standings">Standings</Link>
          <Link to="/stats">Stats</Link>
          <Link to="/schedule">Schedule</Link>
        </nav>

        <div className="page">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/teams" element={<Teams />} />
            <Route path="/standings" element={<Standings />} />
            <Route path="/stats" element={<Stats />} />
            <Route path="/schedule" element={<Schedule />} />
          </Routes>
        </div>

        <footer
          style={{
            marginTop: "40px",
            padding: "20px",
            textAlign: "center",
            backgroundColor: "#1e293b",
            color: "white",
          }}
        >
          © 2026 IPL Cricket Dashboard
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
