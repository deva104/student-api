require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const studentRoutes = require("./routes/students");

const app = express();
const PORT = process.env.PORT || 5000;

// middleware
app.use(cors());
app.use(express.json());

// home route - shows the list of endpoints
app.get("/", function (req, res) {
  res.json({
    message: "Student Records REST API",
    endpoints: {
      "GET /api/students": "get all students",
      "GET /api/students/:id": "get one student",
      "POST /api/students": "add a new student",
      "PUT /api/students/:id": "update a student",
      "DELETE /api/students/:id": "delete a student"
    }
  });
});

app.use("/api/students", studentRoutes);

// unknown route
app.use(function (req, res) {
  res.status(404).json({ success: false, message: "Route not found" });
});

// error handler (also catches wrong JSON in the body)
app.use(function (err, req, res, next) {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ success: false, message: "Invalid JSON in request body" });
  }
  console.log(err);
  res.status(500).json({ success: false, message: "Server error" });
});

// connect to MongoDB first, then start the server
mongoose
  .connect(process.env.MONGO_URI, { dbName: "studentdb" })
  .then(function () {
    console.log("Connected to MongoDB");
    app.listen(PORT, function () {
      console.log("Server running on port " + PORT);
    });
  })
  .catch(function (err) {
    console.log("MongoDB connection failed: " + err.message);
    process.exit(1);
  });
