const standings = [
  { team: "GT", matches: 14, wins: 10, losses: 4, points: 20 },
  { team: "CSK", matches: 14, wins: 9, losses: 5, points: 18 },
  { team: "RR", matches: 14, wins: 8, losses: 6, points: 16 },
  { team: "RCB", matches: 14, wins: 8, losses: 6, points: 16 },
  { team: "MI", matches: 14, wins: 7, losses: 7, points: 14 },
  { team: "LSG", matches: 14, wins: 7, losses: 7, points: 14 },
  { team: "KKR", matches: 14, wins: 6, losses: 8, points: 12 },
  { team: "SRH", matches: 14, wins: 5, losses: 9, points: 10 },
  { team: "PBKS", matches: 14, wins: 5, losses: 9, points: 10 },
  { team: "DC", matches: 14, wins: 4, losses: 10, points: 8 },
];

function Standings() {
  return (
    <div>
      <h1>🏆 IPL Points Table</h1>

      <table
        style={{
          width: "100%",
          marginTop: "20px",
          borderCollapse: "collapse",
          backgroundColor: "#1e293b",
          color: "white",
        }}
      >
        <thead>
          <tr>
            <th style={styles.th}>Team</th>
            <th style={styles.th}>Matches</th>
            <th style={styles.th}>Wins</th>
            <th style={styles.th}>Losses</th>
            <th style={styles.th}>Points</th>
          </tr>
        </thead>

        <tbody>
          {standings.map((team, index) => (
            <tr key={index}>
              <td style={styles.td}>{team.team}</td>
              <td style={styles.td}>{team.matches}</td>
              <td style={styles.td}>{team.wins}</td>
              <td style={styles.td}>{team.losses}</td>
              <td style={styles.td}>{team.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  th: {
    border: "1px solid white",
    padding: "12px",
    backgroundColor: "#0f172a",
  },

  td: {
    border: "1px solid white",
    padding: "12px",
    textAlign: "center",
  },
};

export default Standings;