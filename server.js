const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    name: "ULTRON",
    status: "online",
    message: "ULTRON Backend is ready!"
  });
});

app.post("/chat", (req, res) => {
  res.json({
    success: true,
    reply: "Hello! I am ULTRON. Your assistant is ready."
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`ULTRON running on port ${PORT}`);
});
