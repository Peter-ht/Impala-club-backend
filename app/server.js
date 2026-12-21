require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 8000;

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:8000",
  "https://impala-app.vercel.app",
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Impala CasaVera API is running");
});

app.get("/api/members", (req, res) => {
  res.json([{ id: 1, name: "Test Member" }]);
});app.get("/api/scores", (req, res) => {
  res.json([]);
});

app.get("/api/tournaments", (req, res) => {
  res.json([]);
});

app.get("/api/events", (req, res) => {
  res.json([]);
});

app.get("/api/scholarships", (req, res) => {
  res.json([]);
});

app.get("/api/scholarships/candidates", (req, res) => {
  res.json([]);
});


app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});