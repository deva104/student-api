const express = require("express");
const mongoose = require("mongoose");
const Student = require("../models/Student");

const router = express.Router();

// checks that the id in the url is a valid MongoDB id
function checkId(req, res, next) {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ success: false, message: "Invalid student id" });
  }
  next();
}

// sends a proper message for mongoose errors
function handleError(err, res) {
  if (err.name === "ValidationError") {
    let errors = Object.values(err.errors).map(function (e) {
      return e.message;
    });
    return res.status(400).json({ success: false, errors: errors });
  }
  if (err.code === 11000) {
    return res.status(409).json({ success: false, message: "A student with this PRN already exists" });
  }
  console.log(err);
  res.status(500).json({ success: false, message: "Server error" });
}

// CREATE - add a new student
router.post("/", async function (req, res) {
  try {
    const student = await Student.create(req.body);
    res.status(201).json({ success: true, message: "Student added", data: student });
  } catch (err) {
    handleError(err, res);
  }
});

// READ - get all students (optional filter: ?branch=ENTC)
router.get("/", async function (req, res) {
  try {
    let filter = {};
    if (req.query.branch) {
      filter.branch = req.query.branch.toUpperCase();
    }
    const students = await Student.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: students.length, data: students });
  } catch (err) {
    handleError(err, res);
  }
});

// READ - get one student by id
router.get("/:id", checkId, async function (req, res) {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    res.json({ success: true, data: student });
  } catch (err) {
    handleError(err, res);
  }
});

// UPDATE - change details of a student
router.put("/:id", checkId, async function (req, res) {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    res.json({ success: true, message: "Student updated", data: student });
  } catch (err) {
    handleError(err, res);
  }
});

// DELETE - remove a student
router.delete("/:id", checkId, async function (req, res) {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    res.json({ success: true, message: "Student deleted", data: student });
  } catch (err) {
    handleError(err, res);
  }
});

module.exports = router;
