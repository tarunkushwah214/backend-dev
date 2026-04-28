const express = require("express");
const router = express.Router();
const Student = require("../models/Student");

// ===== CRUD =====

// Add student
router.post("/", async (req, res) => {
  const student = new Student(req.body);
  await student.save();
  res.send(student);
});

// Get all
router.get("/", async (req, res) => {
  const data = await Student.find();
  res.send(data);
});

// Find by email
router.get("/email/:email", async (req, res) => {
  const data = await Student.findOne({ email: req.params.email });
  res.send(data);
});

// Update GPA
router.put("/email/:email", async (req, res) => {
  const data = await Student.findOneAndUpdate(
    { email: req.params.email },
    { gpa: req.body.gpa },
    { new: true }
  );
  res.send(data);
});

// Delete
router.delete("/email/:email", async (req, res) => {
  await Student.findOneAndDelete({ email: req.params.email });
  res.send("Deleted");
});


// ===== ADVANCED =====

// GPA range
router.get("/gpa-range", async (req, res) => {
  const data = await Student.find({
    gpa: { $gte: 3.0, $lte: 3.5 }
  });
  res.send(data);
});

// More than 5 courses
router.get("/more-courses", async (req, res) => {
  const data = await Student.find({
    $expr: { $gt: [{ $size: "$courses" }, 5] }
  });
  res.send(data);
});

// Top 10
router.get("/top", async (req, res) => {
  const data = await Student.find().sort({ gpa: -1 }).limit(10);
  res.send(data);
});

// Count by city
router.get("/count-by-city", async (req, res) => {
  const data = await Student.aggregate([
    { $group: { _id: "$city", count: { $sum: 1 } } }
  ]);
  res.send(data);
});


// ===== AGGREGATION =====

// Avg GPA by dept
router.get("/avg-gpa", async (req, res) => {
  const data = await Student.aggregate([
    { $group: { _id: "$department", avgGPA: { $avg: "$gpa" } } }
  ]);
  res.send(data);
});

// Popular courses
router.get("/popular", async (req, res) => {
  const data = await Student.aggregate([
    { $unwind: "$courses" },
    { $group: { _id: "$courses", count: { $sum: 1 } } },
    { $sort: { count: -1 } }
  ]);
  res.send(data);
});

// Performance
router.get("/performance", async (req, res) => {
  const data = await Student.aggregate([
    {
      $project: {
        name: 1,
        gpa: 1,
        performance: {
          $cond: [{ $gte: ["$gpa", 3.5] }, "Excellent", "Average"]
        }
      }
    }
  ]);
  res.send(data);
});

module.exports = router;