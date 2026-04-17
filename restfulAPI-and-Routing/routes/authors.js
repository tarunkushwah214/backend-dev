const express = require("express");
const router = express.Router();

let authors = [];

// CREATE
router.post("/", (req, res) => {
  authors.push(req.body);
  res.send("Author added");
});

// READ
router.get("/", (req, res) => {
  res.json(authors);
});

// UPDATE
router.put("/:id", (req, res) => {
  authors[req.params.id] = req.body;
  res.send("Updated");
});

// DELETE
router.delete("/:id", (req, res) => {
  authors.splice(req.params.id, 1);
  res.send("Deleted");
});

module.exports = router;