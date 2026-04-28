const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// MongoDB connect
mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// routes
const studentRoutes = require("./routes/studentRoutes");
app.use("/students", studentRoutes);

// server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});