const matches = [
  { team1: "RCB", team2: "CSK", date: "May 30, 2026", stadium: "Chinnaswamy Stadium", time: "7:30 PM" },
  { team1: "MI", team2: "KKR", date: "June 1, 2026", stadium: "Wankhede Stadium", time: "7:30 PM" },
  { team1: "SRH", team2: "RR", date: "June 3, 2026", stadium: "Rajiv Gandhi Stadium", time: "3:30 PM" },
  { team1: "GT", team2: "LSG", date: "June 5, 2026", stadium: "Narendra Modi Stadium", time: "7:30 PM" },
  { team1: "DC", team2: "PBKS", date: "June 7, 2026", stadium: "Arun Jaitley Stadium", time: "3:30 PM" },
  { team1: "CSK", team2: "MI", date: "June 10, 2026", stadium: "Chepauk Stadium", time: "7:30 PM" },
  { team1: "RCB", team2: "GT", date: "June 12, 2026", stadium: "Chinnaswamy Stadium", time: "7:30 PM" },
  { team1: "LSG", team2: "SRH", date: "June 14, 2026", stadium: "Ekana Stadium", time: "3:30 PM" },
  { team1: "KKR", team2: "PBKS", date: "June 16, 2026", stadium: "Eden Gardens", time: "7:30 PM" },
  { team1: "RR", team2: "DC", date: "June 18, 2026", stadium: "Jaipur Stadium", time: "7:30 PM" },
  { team1: "MI", team2: "SRH", date: "June 20, 2026", stadium: "Wankhede Stadium", time: "3:30 PM" },
  { team1: "CSK", team2: "KKR", date: "June 22, 2026", stadium: "Chepauk Stadium", time: "7:30 PM" },
  { team1: "GT", team2: "PBKS", date: "June 24, 2026", stadium: "Narendra Modi Stadium", time: "7:30 PM" },
  { team1: "LSG", team2: "RR", date: "June 26, 2026", stadium: "Ekana Stadium", time: "3:30 PM" },
  { team1: "RCB", team2: "MI", date: "June 28, 2026", stadium: "Chinnaswamy Stadium", time: "7:30 PM" },
  { team1: "DC", team2: "CSK", date: "June 30, 2026", stadium: "Arun Jaitley Stadium", time: "7:30 PM" },
  { team1: "SRH", team2: "GT", date: "July 2, 2026", stadium: "Rajiv Gandhi Stadium", time: "3:30 PM" },
  { team1: "PBKS", team2: "RCB", date: "July 4, 2026", stadium: "Mohali Stadium", time: "7:30 PM" },
  { team1: "KKR", team2: "LSG", date: "July 6, 2026", stadium: "Eden Gardens", time: "7:30 PM" },
  { team1: "RR", team2: "MI", date: "July 8, 2026", stadium: "Jaipur Stadium", time: "3:30 PM" },
];

function Schedule() {
  return (
    <div>
      <h1>📅 IPL Match Schedule</h1>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          marginTop: "20px",
          justifyContent: "center",
        }}
      >
        {matches.map((match, index) => (
          <div
            key={index}
            style={{
              background: "#1e293b",
              color: "white",
              padding: "20px",
              width: "260px",
              borderRadius: "12px",
            }}
          >
            <h2>
              {match.team1} vs {match.team2}
            </h2>

            <p>📅 {match.date}</p>
            <p>⏰ {match.time}</p>
            <p>🏟️ {match.stadium}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Schedule;