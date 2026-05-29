import rcb from "../assets/images/rcb.png";
import csk from "../assets/images/csk.png";
import mi from "../assets/images/mi.png";
import kkr from "../assets/images/kkr.png";
import srh from "../assets/images/srh.png";
import rr from "../assets/images/rr.png";
import dc from "../assets/images/dc.png";
import pbks from "../assets/images/pbks.png";
import gt from "../assets/images/gt.png";
import lsg from "../assets/images/lsg.png";

const teams = [
  { name: "RCB", logo: rcb },
  { name: "CSK", logo: csk },
  { name: "MI", logo: mi },
  { name: "KKR", logo: kkr },
  { name: "SRH", logo: srh },
  { name: "RR", logo: rr },
  { name: "DC", logo: dc },
  { name: "PBKS", logo: pbks },
  { name: "GT", logo: gt },
  { name: "LSG", logo: lsg },
];

function Teams() {
  return (
    <div>
      <h1>🏏 IPL Teams</h1>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          marginTop: "20px",
          justifyContent: "center",
        }}
      >
        {teams.map((team, index) => (
          <div
            key={index}
            style={{
              background: "#1e293b",
              color: "white",
              padding: "20px",
              width: "220px",
              borderRadius: "12px",
              textAlign: "center",
              transition: "0.3s",
            }}
          >
            <img
              src={team.logo}
              alt={team.name}
              style={{
                width: "120px",
                height: "120px",
                objectFit: "contain",
              }}
            />

            <h2>{team.name}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Teams;