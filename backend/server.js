const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

const teams = [
  { name: "RCB", trophies: 1 },
  { name: "CSK", trophies: 5 },
  { name: "MI", trophies: 5 },
  { name: "KKR", trophies: 2 },
  { name: "SRH", trophies: 1 },
  { name: "RR", trophies: 1 },
  { name: "DC", trophies: 0 },
  { name: "PBKS", trophies: 0 },
  { name: "GT", trophies: 1 },
  { name: "LSG", trophies: 0 },
];

app.get("/", (req, res) => {
  res.send("Cricket Backend Running");
});

app.get("/teams", (req, res) => {
  res.json(teams);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});