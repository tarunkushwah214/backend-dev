const express = require("express");
const session = require("express-session");

const logger = require("./middleware/logger");
const sanitize = require("./middleware/sanitization");

const app = express();

app.use(express.json());

// middleware use
app.use(logger);
app.use(sanitize);

// session setup
app.use(session({
  secret: "secret123",
  resave: false,
  saveUninitialized: true
}));

// test route
app.get("/", (req, res) => {
  res.send("Middleware System Running 🚀");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});