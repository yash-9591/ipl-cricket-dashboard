const players = [
  { name: "Virat Kohli", team: "RCB", runs: 0, strikeRate: 154 },
  { name: "Faf du Plessis", team: "RCB", runs: 620, strikeRate: 149 },
  { name: "Glenn Maxwell", team: "RCB", runs: 450, strikeRate: 170 },
  { name: "Mohammed Siraj", team: "RCB", wickets: 20, economy: 7.1 },
  { name: "Dinesh Karthik", team: "RCB", runs: 320, strikeRate: 181 },

  { name: "MS Dhoni", team: "CSK", runs: 350, strikeRate: 148 },
  { name: "Ruturaj Gaikwad", team: "CSK", runs: 670, strikeRate: 152 },
  { name: "Ravindra Jadeja", team: "CSK", wickets: 18, economy: 7.0 },
  { name: "Deepak Chahar", team: "CSK", wickets: 15, economy: 7.4 },
  { name: "Shivam Dube", team: "CSK", runs: 510, strikeRate: 160 },

  { name: "Rohit Sharma", team: "MI", runs: 620, strikeRate: 145 },
  { name: "Suryakumar Yadav", team: "MI", runs: 610, strikeRate: 172 },
  { name: "Jasprit Bumrah", team: "MI", wickets: 24, economy: 6.2 },
  { name: "Hardik Pandya", team: "MI", runs: 390, strikeRate: 150 },
  { name: "Ishan Kishan", team: "MI", runs: 420, strikeRate: 144 },
{ name: "Shreyas Iyer", team: "KKR", runs: 490, strikeRate: 141 },
  { name: "Andre Russell", team: "KKR", runs: 410, strikeRate: 185 },
  { name: "Sunil Narine", team: "KKR", wickets: 17, economy: 6.7 },
  { name: "Rinku Singh", team: "KKR", runs: 430, strikeRate: 158 },
  { name: "Varun Chakravarthy", team: "KKR", wickets: 19, economy: 7.2 },

  { name: "Pat Cummins", team: "SRH", wickets: 16, economy: 7.5 },
  { name: "Travis Head", team: "SRH", runs: 590, strikeRate: 176 },
  { name: "Abhishek Sharma", team: "SRH", runs: 470, strikeRate: 162 },
  { name: "Heinrich Klaasen", team: "SRH", runs: 530, strikeRate: 180 },
  { name: "Bhuvneshwar Kumar", team: "SRH", wickets: 14, economy: 7.8 },

  { name: "Sanju Samson", team: "RR", runs: 560, strikeRate: 151 },
  { name: "Yashasvi Jaiswal", team: "RR", runs: 610, strikeRate: 158 },
  { name: "Jos Buttler", team: "RR", runs: 590, strikeRate: 161 },
  { name: "Trent Boult", team: "RR", wickets: 18, economy: 7.3 },
  { name: "Yuzvendra Chahal", team: "RR", wickets: 22, economy: 7.0 },

  { name: "Rishabh Pant", team: "DC", runs: 520, strikeRate: 149 },
  { name: "David Warner", team: "DC", runs: 470, strikeRate: 138 },
  { name: "Axar Patel", team: "DC", wickets: 15, economy: 7.1 },
  { name: "Kuldeep Yadav", team: "DC", wickets: 19, economy: 6.8 },
  { name: "Prithvi Shaw", team: "DC", runs: 340, strikeRate: 146 },
  { name: "Arshdeep Singh", team: "PBKS", wickets: 17, economy: 7.4 },
  { name: "Liam Livingstone", team: "PBKS", runs: 410, strikeRate: 171 },
  { name: "Sam Curran", team: "PBKS", wickets: 13, economy: 8.0 },
  { name: "Jonny Bairstow", team: "PBKS", runs: 390, strikeRate: 152 },

  { name: "Shubman Gill", team: "GT", runs: 690, strikeRate: 151 },
  { name: "Rashid Khan", team: "GT", wickets: 22, economy: 6.5 },
  { name: "Sai Sudharsan", team: "GT", runs: 480, strikeRate: 144 },
  { name: "Mohit Sharma", team: "GT", wickets: 16, economy: 7.2 },
  { name: "David Miller", team: "GT", runs: 370, strikeRate: 157 },

  { name: "KL Rahul", team: "LSG", runs: 580, strikeRate: 140 },
  { name: "Nicholas Pooran", team: "LSG", runs: 450, strikeRate: 175 },
  { name: "Marcus Stoinis", team: "LSG", runs: 390, strikeRate: 159 },
  { name: "Ravi Bishnoi", team: "LSG", wickets: 18, economy: 7.0 },
  { name: "Quinton de Kock", team: "LSG", runs: 420, strikeRate: 147 },
];

function Stats() {
  return (
    <div>
      <h1>📊 IPL Player Statistics</h1>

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
            <th style={styles.th}>Player</th>
            <th style={styles.th}>Team</th>
            <th style={styles.th}>Runs</th>
            <th style={styles.th}>Strike Rate</th>
            <th style={styles.th}>Wickets</th>
            <th style={styles.th}>Economy</th>
          </tr>
        </thead>

        <tbody>
          {players.map((player, index) => (
            <tr key={index}>
              <td style={styles.td}>{player.name}</td>
              <td style={styles.td}>{player.team}</td>
              <td style={styles.td}>{player.runs || "-"}</td>
              <td style={styles.td}>
                {player.strikeRate || "-"}
              </td>
              <td style={styles.td}>{player.wickets || "-"}</td>
              <td style={styles.td}>{player.economy || "-"}</td>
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

export default Stats;