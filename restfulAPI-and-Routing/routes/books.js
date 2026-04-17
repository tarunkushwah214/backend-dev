const express = require("express");
const router = express.Router();

let books = [
  { title: "Node Basics", author: "Rishav", year: 2023 },
  { title: "JS Advanced", author: "Rahul", year: 2022 }
];

// 1️⃣ FILTER + PAGINATION + SEARCH
router.get("/", (req, res) => {
  let result = [...books];

  const { author, year, page = 1, limit = 10, search } = req.query;

  if (author) {
    result = result.filter(b => b.author.toLowerCase() === author.toLowerCase());
  }

  if (year) {
    result = result.filter(b => b.year == year);
  }

  if (search) {
    result = result.filter(b => b.title.toLowerCase().includes(search.toLowerCase()));
  }

  // pagination
  const start = (page - 1) * limit;
  const end = start + parseInt(limit);

  res.json(result.slice(start, end));
});

module.exports = router;