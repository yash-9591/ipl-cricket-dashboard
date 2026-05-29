function Home() {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "30px",
        color: "white",
      }}
    >
      {/* TITLE */}

      <h1
        style={{
          fontSize: "42px",
          marginBottom: "5px",
        }}
      >
        🏏 IPL Cricket Dashboard
      </h1>

      <p
        style={{
          fontSize: "20px",
          color: "#d1d5db",
          marginBottom: "30px",
        }}
      >
        Live Scores • Teams • Standings • Stats • Schedules
      </p>

      {/* HERO IMAGE */}

      <img
        src="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1200"
        alt="Cricket"
        style={{
          width: "85%",
          maxWidth: "850px",
          borderRadius: "20px",
          marginBottom: "40px",
          boxShadow: "0 8px 25px rgba(0,0,0,0.4)",
        }}
      />

      {/* LIVE MATCHES */}

      <h1
        style={{
          fontSize: "38px",
          marginBottom: "25px",
        }}
      >
        🔴 Live Matches
      </h1>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          flexWrap: "wrap",
        }}
      >
        <div className="card live-card-red" style={liveCard}>
          <h2>RCB vs CSK</h2>

          <h1 style={{ fontSize: "55px" }}>182/4</h1>

          <p>Overs: 20.0</p>

          <p>Target: 183</p>

          <p>🟢 LIVE</p>
        </div>

        <div className="card live-card-blue" style={liveCard}>
          <h2>MI vs KKR</h2>

          <h1 style={{ fontSize: "55px" }}>145/2</h1>

          <p>Overs: 15.3</p>

          <p>Projected Score: 195</p>

          <p>🟢 LIVE</p>
        </div>
      </div>

      {/* FEATURE CARDS */}

      <div
        style={{
          marginTop: "50px",
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        <div className="card" style={featureCard}>
          <h2>🏏 Teams</h2>
          <p>Explore IPL teams</p>
        </div>

        <div className="card" style={featureCard}>
          <h2>🏆 Standings</h2>
          <p>View points table</p>
        </div>

        <div className="card" style={featureCard}>
          <h2>📅 Schedule</h2>
          <p>Upcoming matches</p>
        </div>

        <div className="card" style={featureCard}>
          <h2>📊 Stats</h2>
          <p>Player statistics</p>
        </div>
      </div>
    </div>
  );
}

const liveCard = {
  width: "300px",
  padding: "25px",
  borderRadius: "18px",
};

const featureCard = {
  width: "220px",
  padding: "20px",
  borderRadius: "15px",
};

export default Home;